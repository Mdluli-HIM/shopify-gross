"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type FavouritesState = {
  productIds: string[];
  addFavourite: (
    productId: string,
  ) => void;
  removeFavourite: (
    productId: string,
  ) => void;
  toggleFavourite: (
    productId: string,
  ) => void;
  clearFavourites: () => void;
};

const demoFavouriteProductIds = [
  "sweet-oranges",
  "pink-lady-apples",
  "full-cream-milk",
  "white-bread",
];

export const useFavouritesStore =
  create<FavouritesState>()(
    persist(
      (set) => ({
        productIds:
          demoFavouriteProductIds,

        addFavourite: (
          productId,
        ) => {
          set((state) => {
            if (
              state.productIds.includes(
                productId,
              )
            ) {
              return state;
            }

            return {
              productIds: [
                ...state.productIds,
                productId,
              ],
            };
          });
        },

        removeFavourite: (
          productId,
        ) => {
          set((state) => ({
            productIds:
              state.productIds.filter(
                (savedProductId) =>
                  savedProductId !==
                  productId,
              ),
          }));
        },

        toggleFavourite: (
          productId,
        ) => {
          set((state) => {
            const isSaved =
              state.productIds.includes(
                productId,
              );

            return {
              productIds: isSaved
                ? state.productIds.filter(
                    (
                      savedProductId,
                    ) =>
                      savedProductId !==
                      productId,
                  )
                : [
                    ...state.productIds,
                    productId,
                  ],
            };
          });
        },

        clearFavourites: () => {
          set({
            productIds: [],
          });
        },
      }),
      {
        name:
          "freshdash-favourites-v1",
      },
    ),
  );
