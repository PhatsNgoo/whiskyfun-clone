import { promises as fs } from "fs";
import path from "path";

import slugify from "slugify";

import { formatReviewDate, getUploadedReviews, saveUploadedReview } from "@/lib/uploaded-reviews";
import type { Review } from "@/lib/types";

export async function GET() {
  const reviews = await getUploadedReviews();
  return Response.json({ reviews });
}

export async function POST(request: Request) {
  const formData = await request.formData();

  const username = String(formData.get("username") || "").trim();
  const password = String(formData.get("password") || "");
  const title = String(formData.get("title") || "").trim();
  const distillery = String(formData.get("distillery") || "").trim();
  const category = String(formData.get("category") || "").trim();
  const reviewDate = String(formData.get("reviewDate") || "").trim();
  const excerpt = String(formData.get("excerpt") || "").trim();
  const notes = String(formData.get("notes") || "").trim();
  const age = String(formData.get("age") || "").trim();
  const abv = String(formData.get("abv") || "").trim();
  const score = String(formData.get("score") || "").trim();
  const images = formData.getAll("images").filter((item): item is File => item instanceof File && item.size > 0);

  if (username !== "admin" || password !== "admin123") {
    return Response.json({ error: "Invalid username or password." }, { status: 401 });
  }

  if (!title || !distillery || !category || !reviewDate || !excerpt || images.length === 0) {
    return Response.json({ error: "Missing required fields." }, { status: 400 });
  }

  const slug = slugify(title, { lower: true, strict: true, trim: true });
  const uploadDir = path.join(process.cwd(), "public/uploads");
  const timestamp = Date.now();

  await fs.mkdir(uploadDir, { recursive: true });
  const imageUrls = await Promise.all(
    images.map(async (image, index) => {
      const extension = image.name.split(".").pop()?.toLowerCase() || "jpg";
      const safeExtension = ["jpg", "jpeg", "png", "webp"].includes(extension) ? extension : "jpg";
      const fileName = `${slug}-${timestamp}-${index + 1}.${safeExtension}`;
      const imagePath = path.join(uploadDir, fileName);
      const bytes = Buffer.from(await image.arrayBuffer());

      await fs.writeFile(imagePath, bytes);
      return `/uploads/${fileName}`;
    }),
  );

  const review: Review = {
    id: `local-${slug}-${timestamp}`,
    slug,
    title,
    link: `/reviews/${slug}`,
    imageUrl: imageUrls[0],
    imageUrls,
    excerpt,
    description: notes,
    date: new Date(reviewDate).toISOString(),
    displayDate: formatReviewDate(reviewDate),
    category,
    distillery,
    age,
    abv,
    score,
    notes,
    origin: "local",
  };

  await saveUploadedReview(review);

  return Response.json({ ok: true, review, slug });
}
