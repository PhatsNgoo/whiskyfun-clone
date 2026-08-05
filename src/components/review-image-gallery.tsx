"use client";

import { useState } from "react";

type ReviewImageGalleryProps = {
  title: string;
  imageUrls: string[];
};

export function ReviewImageGallery({ title, imageUrls }: ReviewImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const hasMultipleImages = imageUrls.length > 1;
  const currentImage = imageUrls[currentIndex] ?? imageUrls[0];

  function moveImage(direction: -1 | 1) {
    setCurrentIndex((current) => {
      return (current + direction + imageUrls.length) % imageUrls.length;
    });
  }

  return (
    <div className="entry-image review-gallery">
      {hasMultipleImages ? (
        <button
          type="button"
          className="review-gallery__button review-gallery__button--previous"
          aria-label="Previous review image"
          onClick={() => moveImage(-1)}
        >
          &lsaquo;
        </button>
      ) : null}

      <img src={currentImage} alt={title} width={400} height={1000} />

      {hasMultipleImages ? (
        <>
          <button
            type="button"
            className="review-gallery__button review-gallery__button--next"
            aria-label="Next review image"
            onClick={() => moveImage(1)}
          >
            &rsaquo;
          </button>
          <p className="review-gallery__counter">
            {currentIndex + 1} / {imageUrls.length}
          </p>
        </>
      ) : null}
    </div>
  );
}
