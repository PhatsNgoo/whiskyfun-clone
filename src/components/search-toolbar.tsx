"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export function SearchToolbar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams?.get("q") ?? "";
  const [isOpen, setIsOpen] = useState(Boolean(query));
  const [inputValue, setInputValue] = useState(query);
  const searchRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    setInputValue(query);
    setIsOpen(Boolean(query));
  }, [query]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!searchRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <form
      ref={searchRef}
      className="toolbar-search"
      action="/whisky-reviews"
      method="get"
      role="search"
      onSubmit={(event) => {
        const nextQuery = inputValue.trim();

        if (!nextQuery) {
          event.preventDefault();
          setInputValue("");
          setIsOpen(false);
          router.replace("/");
        }
      }}
    >
      {isOpen ? (
        <div className="toolbar-search__panel">
          <label className="screen-reader-text" htmlFor="toolbar-search-input">
            Search by bottle name
          </label>
          <input
            ref={inputRef}
            id="toolbar-search-input"
            name="q"
            type="search"
            value={inputValue}
            placeholder="Bottle name"
            autoComplete="off"
            onChange={(event) => setInputValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setIsOpen(false);
              }
            }}
          />
          <button type="submit" aria-label="Search by bottle name" title="Search by bottle name">
            <i className="fa fa-search" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          className="toolbar-search__trigger"
          aria-label="Open bottle search"
          title="Search by bottle name"
          onClick={() => setIsOpen(true)}
        >
          <i className="fa fa-search" aria-hidden="true" />
        </button>
      )}
    </form>
  );
}
