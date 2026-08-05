const fs = require("fs/promises");
const path = require("path");
const cheerio = require("cheerio");
const slugify = require("slugify");

const SITE_URL = "https://www.whiskynotes.be";
const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const SNAPSHOT_DIR = path.join(PUBLIC_DIR, "offline-assets");
const DATA_FILE = path.join(ROOT, "src/data/whiskynotes-snapshot.json");

const CSS_URLS = [
  "https://fonts.googleapis.com/css?family=Noto+Serif:400,700,400italic%7CPlayfair+Display:400,700,900,400italic,700italic,900italic&display=swap",
  "https://www.whiskynotes.be/wp-content/cache/min/1/wp-content/themes/hive/assets/css/font-awesome.css?ver=1772093941",
  "https://www.whiskynotes.be/wp-content/cache/min/1/wp-content/themes/hive/style.css?ver=1772093941",
  "https://www.whiskynotes.be/wp-content/cache/min/1/wp-content/themes/whiskynotes/style.css?ver=1772093941",
];
const ARCHIVE_PATHS = ["/", "/page/2/", "/page/3/"];

function cleanText(input) {
  return input.replace(/\s+/g, " ").replace(/&nbsp;/g, " ").trim();
}

function toSlug(input) {
  return slugify(input, { lower: true, strict: true, trim: true });
}

function ensureAbsolute(url, base = SITE_URL) {
  if (!url) return "";
  return new URL(url, base).toString();
}

function localAssetPath(url) {
  const parsed = new URL(url);
  const pathname = parsed.pathname.endsWith("/") ? `${parsed.pathname}index` : parsed.pathname;
  return `/offline-assets/${parsed.host}${pathname}`;
}

function diskAssetPath(url) {
  return path.join(PUBLIC_DIR, localAssetPath(url));
}

async function ensureDir(filePath) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
}

async function writeJson(file, data) {
  await ensureDir(file);
  await fs.writeFile(file, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: {
      "user-agent": "Mozilla/5.0 (compatible; Codex Snapshot)",
    },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }
  return response.text();
}

async function fetchBuffer(url) {
  const response = await fetch(url, {
    headers: {
      "user-agent": "Mozilla/5.0 (compatible; Codex Snapshot)",
    },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch asset ${url}: ${response.status}`);
  }
  return Buffer.from(await response.arrayBuffer());
}

async function downloadAsset(url) {
  const file = diskAssetPath(url);
  await ensureDir(file);
  const bytes = await fetchBuffer(url);
  await fs.writeFile(file, bytes);
  return localAssetPath(url);
}

async function localizeCss(cssUrl) {
  const cssText = await fetchText(cssUrl);
  const urlMatches = [...cssText.matchAll(/url\(([^)]+)\)/g)];
  let localized = cssText;

  for (const match of urlMatches) {
    const raw = match[1].trim().replace(/^['"]|['"]$/g, "");
    if (!raw || raw.startsWith("data:")) continue;
    const absolute = ensureAbsolute(raw, cssUrl);
    const local = await downloadAsset(absolute);
    localized = localized.split(raw).join(local);
  }

  const normalizedCssUrl = cssUrl.includes("fonts.googleapis.com/css")
    ? `${cssUrl}${cssUrl.includes("?") ? "&" : "?"}snapshot=1`
    : cssUrl;
  const targetFile = diskAssetPath(normalizedCssUrl);
  await ensureDir(targetFile);
  await fs.writeFile(targetFile, localized, "utf8");

  return localAssetPath(normalizedCssUrl);
}

function extractImage(article, $, base = SITE_URL) {
  const noscriptImage = article.find("noscript img").first().attr("src");
  const lazyImage = article.find("img").first().attr("data-lazy-src");
  const directImage = article.find("img").first().attr("src");
  const source = noscriptImage || lazyImage || directImage;
  return source ? ensureAbsolute(source, base) : "";
}

function parseHomeReview(article, $, featured = false) {
  const title = cleanText(article.find(".entry-title").first().text());
  const sourceUrl = ensureAbsolute(article.find(".entry-permalink").first().attr("href"));
  const timeNode = article.find("time").first();
  const displayDate = cleanText(featured ? article.find(".whiskyoftheday").first().text() : timeNode.text());
  const date = timeNode.attr("datetime") || `${displayDate}T00:00:00Z`;
  const category = cleanText(article.find(".cat-links a").first().text()) || "* World";
  const excerpt = featured
    ? cleanText(article.find(".reference").clone().find(".readmore").remove().end().text())
    : cleanText(article.find(".entry-content").text());

  return {
    id: `remote-${toSlug(title)}`,
    slug: toSlug(title),
    title,
    sourceUrl,
    imageUrl: extractImage(article, $),
    excerpt,
    date,
    displayDate,
    category,
    distillery: category.startsWith("*") ? title.split(/[(/:-]/)[0].trim() : category,
    origin: "remote",
  };
}

function sanitizeContentHtml($content) {
  const copy = cheerio.load(`<div class="root">${$content.html() || ""}</div>`);
  copy("script, style, picture, source, img, noscript, .heateorSssClear, .heateor_sss_sharing_container").remove();
  copy("a").each((_, element) => {
    const node = copy(element);
    node.replaceWith(node.text());
  });
  return copy(".root").html() || "";
}

async function parseReviewDetail(review) {
  const html = await fetchText(review.sourceUrl);
  const $ = cheerio.load(html);
  const content = $(".entry-content").first().clone();
  content.find("script, style").remove();

  const score = cleanText($(".entry-score").first().text());
  const metaTitle = cleanText($(".product-main__name").first().text());
  const paragraphs = content
    .find("p")
    .toArray()
    .map((item) => cleanText($(item).text()))
    .filter(Boolean);

  const localImage = review.imageUrl ? await downloadAsset(review.imageUrl) : "";

  return {
    ...review,
    imageUrl: localImage,
    contentHtml: sanitizeContentHtml(content),
    notes: paragraphs.join("\n\n"),
    description: metaTitle,
    score,
  };
}

function parseWidgets($) {
  return $(".home-widget")
    .toArray()
    .map((element) => {
      const widget = $(element);
      const title = cleanText(widget.find(".home-widget-title").first().text());
      const items = widget
        .find("li, p")
        .toArray()
        .map((item) => {
          const node = $(item);
          const anchor = node.find("a").first();
          const label = cleanText(anchor.text() || node.text());
          if (!label) return null;
          return {
            label,
            href: "",
          };
        })
        .filter(Boolean);
      return { title, items };
    })
    .filter((item) => item.title);
}

async function run() {
  await fs.mkdir(SNAPSHOT_DIR, { recursive: true });

  const [homeHtml, distilleryHtml, ...archivePages] = await Promise.all([
    fetchText(SITE_URL),
    fetchText(`${SITE_URL}/whisky-reviews-by-distillery/`),
    ...ARCHIVE_PATHS.slice(1).map((item) => fetchText(`${SITE_URL}${item}`)),
  ]);

  const $home = cheerio.load(homeHtml);
  const $distillery = cheerio.load(distilleryHtml);

  const featuredArticle = $home("article")
    .filter((_, element) => $home(element).find(".innerfeatured").length > 0)
    .first();

  const featured = parseHomeReview(featuredArticle, $home, true);
  const reviews = [
    ...$home("#posts article")
      .toArray()
      .map((element) => parseHomeReview($home(element), $home))
      .filter(Boolean),
    ...archivePages.flatMap((html) => {
      const $archive = cheerio.load(html);
      return $archive("#posts article")
        .toArray()
        .map((element) => parseHomeReview($archive(element), $archive))
        .filter(Boolean);
    }),
  ];

  const allReviewSeeds = [featured, ...reviews].filter(
    (item, index, list) => list.findIndex((entry) => entry.slug === item.slug) === index,
  );

  const reviewDetails = [];
  for (const review of allReviewSeeds) {
    reviewDetails.push(await parseReviewDetail(review));
  }

  const distilleryContent = $distillery(".entry-content").first().clone();
  const distilleryItems = distilleryContent
    .find("li.cat-item")
    .toArray()
    .map((element) => {
      const node = $distillery(element);
      const anchor = node.find("a").first();
      const rawText = cleanText(node.text());
      const countMatch = rawText.match(/\((\d+)\)\s*$/);
      const name = cleanText(anchor.text());

      return {
        name,
        slug: toSlug(name.replace(/^\*\s*/, "")),
        count: countMatch ? countMatch[1] : "",
      };
    })
    .filter((item) => item.name);

  const logoUrl = `${SITE_URL}/wp-content/uploads/2020/04/whiskynotes-2020-logo.jpg`;

  const localizedCss = [];
  for (const cssUrl of CSS_URLS) {
    localizedCss.push(await localizeCss(cssUrl));
  }

  const logoLocal = await downloadAsset(logoUrl);
  const statsText = cleanText($home(".home-widget .textwidget").last().text());
  const articleCount = statsText.match(/contains\s+(\d+)\s+articles/i)?.[1] || "";
  const reviewCount = statsText.match(/around\s+(\d+)\s+reviews/i)?.[1] || "";

  await writeJson(DATA_FILE, {
    generatedAt: new Date().toISOString(),
    site: {
      title: "WhiskyNotes",
      description: "Sincere whisky reviews since 2008",
      logoUrl: logoLocal,
      stylesheets: localizedCss,
    },
    homepage: {
      featuredSlug: featured.slug,
      widgets: parseWidgets($home),
      stats: {
        articleCount,
        reviewCount,
        importedReviewCount: reviewDetails.length,
      },
    },
    distilleryPage: {
      contentHtml: sanitizeContentHtml(distilleryContent),
      items: distilleryItems,
    },
    reviews: reviewDetails,
  });

  console.log(`Snapshot written to ${DATA_FILE}`);
  console.log(`Reviews: ${reviewDetails.length}`);
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
