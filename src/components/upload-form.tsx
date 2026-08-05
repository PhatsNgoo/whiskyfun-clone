"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import QRCode from "qrcode";

import type { Review } from "@/lib/types";

const initialState = {
  title: "",
  distillery: "",
  category: "",
  abv: "",
  age: "",
  score: "",
  reviewDate: "",
  excerpt: "",
  notes: "",
};

const initialLoginState = {
  username: "",
  password: "",
};

export function UploadForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginValues, setLoginValues] = useState(initialLoginState);
  const [loginStatus, setLoginStatus] = useState("");
  const [status, setStatus] = useState<string>("");
  const [values, setValues] = useState(initialState);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [uploadedReviews, setUploadedReviews] = useState<Review[]>([]);
  const [isWritingReview, setIsWritingReview] = useState(false);

  useEffect(() => {
    return () => {
      imagePreviews.forEach((previewUrl) => URL.revokeObjectURL(previewUrl));
    };
  }, [imagePreviews]);

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    let isMounted = true;

    fetch("/api/reviews")
      .then((response) => response.json())
      .then((payload: { reviews?: Review[] }) => {
        if (isMounted) {
          setUploadedReviews(payload.reviews ?? []);
        }
      })
      .catch(() => {
        if (isMounted) {
          setUploadedReviews([]);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <section className="upload-panel">
        <h1 className="entry-title">Write Review</h1>
        <p className="upload-lead">Sign in to write and publish a whisky review.</p>

        <form
          className="upload-form upload-form--login"
          onSubmit={(event) => {
            event.preventDefault();

            if (loginValues.username === "admin" && loginValues.password === "admin123") {
              setIsAuthenticated(true);
              setIsWritingReview(false);
              setLoginStatus("");
              return;
            }

            setLoginStatus("Invalid username or password.");
          }}
        >
          <label>
            Username
            <input
              name="username"
              autoComplete="username"
              required
              value={loginValues.username}
              onChange={(event) => setLoginValues((current) => ({ ...current, username: event.target.value }))}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              required
              value={loginValues.password}
              onChange={(event) => setLoginValues((current) => ({ ...current, password: event.target.value }))}
            />
          </label>

          <div className="upload-form__actions">
            <button type="submit">Sign in</button>
            {loginStatus ? <p className="upload-status">{loginStatus}</p> : null}
          </div>
        </form>
      </section>
    );
  }

  if (!isWritingReview) {
    return (
      <section className="upload-panel">
        <div className="written-reviews__header">
          <div>
            <h1 className="entry-title">Reviews</h1>
            <p className="upload-lead">Manage your published whisky reviews and share each review with its QR code.</p>
          </div>
          <button type="button" className="upload-cta" onClick={() => setIsWritingReview(true)}>
            Write review
          </button>
        </div>

        <WrittenReviewsList reviews={uploadedReviews} />
      </section>
    );
  }

  return (
    <section className="upload-panel">
      <div className="written-reviews__header">
        <div>
          <h1 className="entry-title">Write Review</h1>
          <p className="upload-lead">
            New reviews are saved locally, pushed to the top of the homepage, and the latest review automatically becomes the featured post.
          </p>
        </div>
        <button type="button" className="upload-cta upload-cta--secondary" onClick={() => setIsWritingReview(false)}>
          Reviews
        </button>
      </div>

      <form
        className="upload-form"
        onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const formData = new FormData(form);

          setStatus("");
          formData.set("username", loginValues.username);
          formData.set("password", loginValues.password);

          startTransition(async () => {
            const response = await fetch("/api/reviews", {
              method: "POST",
              body: formData,
            });

            if (!response.ok) {
              const payload = await response.json().catch(() => null);
              setStatus(payload?.error ?? "Could not publish review.");
              return;
            }

            const payload = (await response.json()) as { review: Review; slug: string };
            setStatus("Review published.");
            setValues(initialState);
            setImagePreviews((current) => {
              current.forEach((previewUrl) => URL.revokeObjectURL(previewUrl));
              return [];
            });
            setUploadedReviews((current) => [payload.review, ...current.filter((review) => review.id !== payload.review.id)]);
            form.reset();
            router.push(`/reviews/${payload.slug}`);
            router.refresh();
          });
        }}
      >
        <label>
          Title
          <input
            name="title"
            required
            value={values.title}
            onChange={(event) => setValues((current) => ({ ...current, title: event.target.value }))}
          />
        </label>

        <label>
          Distillery
          <input
            name="distillery"
            required
            value={values.distillery}
            onChange={(event) => setValues((current) => ({ ...current, distillery: event.target.value }))}
          />
        </label>

        <label>
          Category
          <input
            name="category"
            placeholder="e.g. Islay or * World"
            required
            value={values.category}
            onChange={(event) => setValues((current) => ({ ...current, category: event.target.value }))}
          />
        </label>

        <label>
          Review date
          <input
            type="date"
            name="reviewDate"
            required
            value={values.reviewDate}
            onChange={(event) => setValues((current) => ({ ...current, reviewDate: event.target.value }))}
          />
        </label>

        <label>
          Age
          <input
            name="age"
            placeholder="e.g. 12 years"
            value={values.age}
            onChange={(event) => setValues((current) => ({ ...current, age: event.target.value }))}
          />
        </label>

        <label>
          ABV
          <input
            name="abv"
            placeholder="e.g. 46%"
            value={values.abv}
            onChange={(event) => setValues((current) => ({ ...current, abv: event.target.value }))}
          />
        </label>

        <label>
          Score
          <input
            name="score"
            placeholder="e.g. 89"
            value={values.score}
            onChange={(event) => setValues((current) => ({ ...current, score: event.target.value }))}
          />
        </label>

        <label className="upload-form__wide">
          Short review
          <textarea
            name="excerpt"
            rows={4}
            required
            value={values.excerpt}
            onChange={(event) => setValues((current) => ({ ...current, excerpt: event.target.value }))}
          />
        </label>

        <label className="upload-form__wide">
          Tasting notes
          <textarea
            name="notes"
            rows={6}
            value={values.notes}
            onChange={(event) => setValues((current) => ({ ...current, notes: event.target.value }))}
          />
        </label>

        <label className="upload-form__wide">
          Review images
          <input
            type="file"
            name="images"
            accept="image/png,image/jpeg,image/webp"
            multiple
            required
            onChange={(event) => {
              const files = Array.from(event.target.files ?? []);
              setImagePreviews((current) => {
                current.forEach((previewUrl) => URL.revokeObjectURL(previewUrl));
                return files.map((file) => URL.createObjectURL(file));
              });
            }}
          />
        </label>

        {imagePreviews.length > 0 ? (
          <div className="upload-preview upload-form__wide" aria-label="Selected review image previews">
            {imagePreviews.map((previewUrl, index) => (
              <figure key={previewUrl}>
                <img src={previewUrl} alt={`Selected review image ${index + 1}`} />
              </figure>
            ))}
          </div>
        ) : null}

        <div className="upload-form__actions">
          <button type="submit" disabled={isPending}>
            {isPending ? "Publishing..." : "Publish review"}
          </button>
          {status ? <p className="upload-status">{status}</p> : null}
        </div>
      </form>
    </section>
  );
}

function WrittenReviewsList({ reviews }: { reviews: Review[] }) {
  return (
    <section className="written-reviews" aria-labelledby="written-reviews-title">
      <h2 id="written-reviews-title">Your reviews</h2>
      {reviews.length > 0 ? (
        <div className="written-reviews__list">
          {reviews.map((review) => (
            <article className="written-review" key={review.id}>
              <a className="written-review__thumbnail" href={review.link}>
                <img src={review.imageUrl} alt={review.title} />
              </a>
              <div className="written-review__body">
                <h3>
                  <a href={review.link}>{review.title}</a>
                </h3>
                <p>{review.displayDate}</p>
              </div>
              <ReviewQrCode review={review} />
            </article>
          ))}
        </div>
      ) : (
        <p className="empty-state">No reviews published yet.</p>
      )}
    </section>
  );
}

function ReviewQrCode({ review }: { review: Review }) {
  const [qrCodeUrl, setQrCodeUrl] = useState("");

  useEffect(() => {
    const reviewUrl = new URL(review.link, window.location.origin).toString();

    QRCode.toDataURL(reviewUrl, {
      errorCorrectionLevel: "M",
      margin: 1,
      width: 112,
    }).then(setQrCodeUrl);
  }, [review.link]);

  return (
    <a className="written-review__qr" href={review.link} aria-label={`Open ${review.title}`}>
      {qrCodeUrl ? <img src={qrCodeUrl} alt={`QR code for ${review.title}`} /> : null}
    </a>
  );
}
