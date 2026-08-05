"use client";

import { useSyncExternalStore } from "react";

const SERVER_VIEWPORT_HEIGHT = 844;

function subscribe(
  onStoreChange: () => void,
) {
  window.addEventListener(
    "resize",
    onStoreChange,
  );

  window.addEventListener(
    "orientationchange",
    onStoreChange,
  );

  window.visualViewport?.addEventListener(
    "resize",
    onStoreChange,
  );

  return () => {
    window.removeEventListener(
      "resize",
      onStoreChange,
    );

    window.removeEventListener(
      "orientationchange",
      onStoreChange,
    );

    window.visualViewport?.removeEventListener(
      "resize",
      onStoreChange,
    );
  };
}

function getViewportHeight() {
  return Math.round(
    window.visualViewport?.height ??
      window.innerHeight,
  );
}

function getServerViewportHeight() {
  return SERVER_VIEWPORT_HEIGHT;
}

export function useMobileViewportHeight() {
  return useSyncExternalStore(
    subscribe,
    getViewportHeight,
    getServerViewportHeight,
  );
}
