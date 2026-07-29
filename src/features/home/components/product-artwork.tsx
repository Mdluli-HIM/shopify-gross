"use client";

import { useState } from "react";
import Image from "next/image";

import { getProductImagePresentation } from "@/features/home/data/product-image-settings";
import type { Product } from "@/features/home/types";

type ProductArtworkProps = {
  product: Product;
};

const fallbackImage =
  "/images/products/product-placeholder.svg";

export function ProductArtwork({
  product,
}: ProductArtworkProps) {
  const requestedSource =
    product.image || fallbackImage;

  const [failedSource, setFailedSource] = useState<
    string | null
  >(null);

  const imageSource =
    failedSource === requestedSource
      ? fallbackImage
      : requestedSource;

  const presentation =
    getProductImagePresentation(product);

  const isRemoteImage =
    imageSource.startsWith("http://") ||
    imageSource.startsWith("https://");

  function handleImageError() {
    if (
      requestedSource !== fallbackImage &&
      failedSource !== requestedSource
    ) {
      setFailedSource(requestedSource);
    }
  }

  if (presentation.mode === "cover") {
    return (
      <div className="absolute inset-0 overflow-hidden bg-[#F5F7F6]">
        <Image
          src={imageSource}
          alt={product.title}
          fill
          quality={95}
          unoptimized={isRemoteImage}
          sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 270px"
          onError={handleImageError}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          style={{
            objectPosition:
              presentation.objectPosition,
            transform: `scale(${presentation.scale})`,
          }}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/[0.035] via-transparent to-white/[0.025]" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 isolate overflow-hidden bg-gradient-to-b from-white to-[#F5F7F6]">
      <Image
        src={imageSource}
        alt=""
        aria-hidden="true"
        fill
        quality={75}
        unoptimized={isRemoteImage}
        sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 270px"
        onError={handleImageError}
        className="object-cover"
        style={{
          objectPosition:
            presentation.objectPosition,
          transform: "scale(1.3)",
          filter: "blur(28px) saturate(0.8)",
          opacity: 0.08,
        }}
      />

      <div className="absolute inset-0 bg-white/72" />

      <div
        className="absolute"
        style={{
          inset: presentation.padding,
        }}
      >
        <Image
          src={imageSource}
          alt={product.title}
          fill
          quality={95}
          unoptimized={isRemoteImage}
          sizes="(max-width: 640px) 42vw, (max-width: 1024px) 28vw, 235px"
          onError={handleImageError}
          className="object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.03]"
          style={{
            objectPosition:
              presentation.objectPosition,
            transform: `scale(${presentation.scale})`,
            filter:
              "drop-shadow(0 12px 12px rgba(15,23,42,0.09))",
          }}
        />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#F5F7F6]/80 to-transparent" />
    </div>
  );
}
