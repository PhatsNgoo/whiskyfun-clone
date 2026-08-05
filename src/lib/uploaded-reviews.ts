import { promises as fs } from "fs";
import path from "path";

import { format } from "date-fns";

import sampleReviewsData from "@/data/sample-reviews.json";

import type { Review } from "@/lib/types";

const dataFile = path.join(process.cwd(), "src/data/uploaded-reviews.json");

async function ensureDataFile() {
  try {
    await fs.access(dataFile);
  } catch {
    await fs.mkdir(path.dirname(dataFile), { recursive: true });
    await fs.writeFile(dataFile, "[]\n", "utf8");
  }
}

export async function getUploadedReviews(): Promise<Review[]> {
  await ensureDataFile();
  const raw = await fs.readFile(dataFile, "utf8");
  const parsed = JSON.parse(raw) as Review[];

  return parsed.sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

export function getSampleReviews(): Review[] {
  return [...(sampleReviewsData as Review[])].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

export async function getAllLocalReviews(): Promise<Review[]> {
  const uploaded = await getUploadedReviews();
  const merged = [...uploaded, ...getSampleReviews()];

  return merged
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .filter((review, index, array) => array.findIndex((item) => item.slug === review.slug) === index);
}

export async function saveUploadedReview(review: Review) {
  const reviews = await getUploadedReviews();
  const nextReviews = [review, ...reviews.filter((item) => item.id !== review.id)];
  await fs.writeFile(dataFile, `${JSON.stringify(nextReviews, null, 2)}\n`, "utf8");
}

export function formatReviewDate(dateInput: string) {
  return format(new Date(dateInput), "d MMMM yyyy");
}
