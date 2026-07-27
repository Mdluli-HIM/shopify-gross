"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

export function useCarouselPagination(pageCount = 3) {
  const railRef = useRef<HTMLDivElement>(null);
  const [activePage, setActivePage] = useState(0);
  const [canScroll, setCanScroll] = useState(false);

  const updateCarouselState = useCallback(() => {
    const rail = railRef.current;

    if (!rail) {
      return;
    }

    const maximumScroll = Math.max(
      0,
      rail.scrollWidth - rail.clientWidth,
    );

    const hasOverflow = maximumScroll > 2;

    setCanScroll(hasOverflow);

    if (!hasOverflow || pageCount <= 1) {
      setActivePage(0);
      return;
    }

    const progress = Math.min(
      1,
      Math.max(0, rail.scrollLeft / maximumScroll),
    );

    setActivePage(
      Math.round(progress * (pageCount - 1)),
    );
  }, [pageCount]);

  useEffect(() => {
    const rail = railRef.current;

    if (!rail) {
      return;
    }

    let animationFrame = 0;

    const handleScroll = () => {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(
        updateCarouselState,
      );
    };

    const resizeObserver = new ResizeObserver(
      updateCarouselState,
    );

    rail.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    resizeObserver.observe(rail);

    updateCarouselState();

    return () => {
      cancelAnimationFrame(animationFrame);
      rail.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();
    };
  }, [updateCarouselState]);

  const scrollToPage = useCallback(
    (page: number) => {
      const rail = railRef.current;

      if (!rail) {
        return;
      }

      const safePage = Math.min(
        pageCount - 1,
        Math.max(0, page),
      );

      const maximumScroll = Math.max(
        0,
        rail.scrollWidth - rail.clientWidth,
      );

      const target =
        pageCount <= 1
          ? 0
          : maximumScroll *
            (safePage / (pageCount - 1));

      rail.scrollTo({
        left: target,
        behavior: "smooth",
      });

      setActivePage(safePage);
    },
    [pageCount],
  );

  const scrollByPage = useCallback(
    (direction: "previous" | "next") => {
      const nextPage =
        direction === "next"
          ? Math.min(pageCount - 1, activePage + 1)
          : Math.max(0, activePage - 1);

      scrollToPage(nextPage);
    },
    [activePage, pageCount, scrollToPage],
  );

  return {
    railRef,
    activePage,
    canScroll,
    scrollToPage,
    scrollByPage,
  };
}
