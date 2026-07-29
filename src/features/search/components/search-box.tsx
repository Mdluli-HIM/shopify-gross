"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Mic,
  ScanLine,
  Search,
  X,
} from "lucide-react";

import { cn } from "@/lib/cn";

type SearchBoxVariant =
  | "desktop-header"
  | "mobile-header"
  | "empty-header"
  | "page";

type SearchBoxProps = {
  variant: SearchBoxVariant;
  defaultValue?: string;
  placeholder?: string;
  autoFocus?: boolean;
  inputId?: string;
  className?: string;
  onSearch?: (query: string) => void;
};

export function SearchBox({
  variant,
  defaultValue = "",
  placeholder = "Search products and brands",
  autoFocus = false,
  inputId,
  className,
  onSearch,
}: SearchBoxProps) {
  const router = useRouter();
  const [query, setQuery] = useState(defaultValue);

  const showSearchTools =
    variant === "desktop-header" ||
    variant === "mobile-header" ||
    variant === "empty-header" ||
    variant === "page";

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedQuery = query.trim();

    if (onSearch) {
      onSearch(normalizedQuery);
      return;
    }

    if (!normalizedQuery) {
      router.push("/search");
      return;
    }

    router.push(
      `/search?q=${encodeURIComponent(normalizedQuery)}`,
    );
  }

  return (
    <form
      role="search"
      onSubmit={submitSearch}
      className={cn(
        "flex min-w-0 items-center",
        variant === "desktop-header" &&
          "h-[52px] min-w-0 flex-1 rounded-full bg-white px-5 text-[var(--text-primary)]",
        variant === "mobile-header" &&
          "mx-auto mt-[27px] h-[48px] w-full rounded-full bg-[#F1F5F9] px-[17px] text-[var(--text-primary)]",
        variant === "empty-header" &&
          "mt-7 h-[51px] w-full rounded-full bg-[#F2F5F8] px-4 text-[var(--text-primary)]",
        variant === "page" &&
          "h-[48px] w-full rounded-full border border-[#D6E1E9] bg-white px-4 shadow-[0_3px_12px_rgba(15,23,42,0.05)]",
        className,
      )}
    >
      <button
        type="submit"
        aria-label="Search"
        className="grid size-8 shrink-0 place-items-center text-[#91A4BF]"
      >
        <Search
          aria-hidden="true"
          className={cn(
            "size-[19px]",
            variant === "desktop-header" && "size-4",
            variant === "page" && "size-5",
          )}
          strokeWidth={2.4}
        />
      </button>

      <input
        id={inputId}
        type="search"
        value={query}
        autoFocus={autoFocus}
        enterKeyHint="search"
        autoComplete="off"
        aria-label="Search products and brands"
        placeholder={placeholder}
        onChange={(event) => setQuery(event.target.value)}
        className={cn(
          "ml-1 min-w-0 flex-1 bg-transparent font-medium outline-none",
          "placeholder:text-[#91A4BF]",
          variant === "desktop-header" && "text-[15px]",
          variant === "mobile-header" && "text-[15px]",
          variant === "empty-header" && "text-[14px]",
          variant === "page" && "text-[14px]",
        )}
      />

      {query.length > 0 && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => setQuery("")}
          className="grid size-8 shrink-0 place-items-center rounded-full text-[#91A4BF] transition hover:bg-slate-100"
        >
          <X className="size-4" />
        </button>
      )}

      {showSearchTools && (
        <>
          <button
            type="button"
            aria-label="Scan a product"
            className="grid size-8 shrink-0 place-items-center text-[#91A4BF]"
          >
            <ScanLine className="size-[19px]" />
          </button>

          <button
            type="button"
            aria-label="Search using voice"
            className="grid size-8 shrink-0 place-items-center text-[#91A4BF]"
          >
            <Mic
              className="size-[19px]"
              strokeWidth={2.4}
            />
          </button>
        </>
      )}
    </form>
  );
}
