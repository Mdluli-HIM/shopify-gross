"use client";

import { useState } from "react";
import Image from "next/image";

import { getProductImageSetting } from "@/features/home/data/product-image-settings";
import type { Product } from "@/features/home/types";

type ProductArtworkProps = {
  product: Product;
};

const fallbackImage = "/images/products/product-placeholder.svg";

export function ProductArtwork({ product }: ProductArtworkProps) {
  const [source, setSource] = useState(product.image);
  const imageSetting = getProductImageSetting(product.id);

  return (
    <div
      className="absolute inset-0"
      style={{ padding: `${imageSetting.padding}px` }}
    >
      <div className="relative h-full w-full">
        <Image
          src={source}
          alt={product.title}
          fill
          quality={95}
          sizes="(max-width: 479px) 46vw, (max-width: 767px) 205px, (max-width: 1023px) 30vw, 210px"
          onError={() => {
            if (source !== fallbackImage) {
              setSource(fallbackImage);
            }
          }}
          className="product-artwork-image"
          style={{
            objectFit: "contain",
            objectPosition: imageSetting.objectPosition ?? "center",
            transform: `scale(${imageSetting.scale})`,
          }}
        />
      </div>
    </div>
  );
}
