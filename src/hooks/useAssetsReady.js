
import { useEffect, useState } from "react";

const REQUIRED_FONTS = [
  '400 1em "Anton"',
  '400 1em "Splash"',
  '400 1em "Babylonica"',
  '400 1em "Bonheur Royale"',
  '100 1em "Lato"',
  '300 1em "Lato"',
  '400 1em "Lato"',
  '700 1em "Lato"',
  '900 1em "Lato"',
];

function waitForWindowLoad() {
  if (document.readyState === "complete") {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    window.addEventListener("load", resolve, { once: true });
  });
}

function waitForImage(url) {
  return new Promise((resolve) => {
    if (!url) {
      resolve();
      return;
    }

    const img = new Image();

    const finish = () => resolve();

    img.onload = finish;
    img.onerror = finish;

    img.src = url;

    if (img.complete) {
      finish();
      return;
    }

    if (img.decode) {
      img.decode().then(finish).catch(() => {
        if (img.complete) finish();
      });
    }
  });
}

async function waitForFonts() {
  if (!document.fonts) return;

  try {
    await Promise.allSettled(
      REQUIRED_FONTS.map((font) => document.fonts.load(font))
    );

    await document.fonts.ready;
  } catch (error) {
    console.warn("Some fonts could not be loaded:", error);
  }
}

export default function useAssetsReady(
  images = [],
  { minMs = 500, maxMs = 5000 } = {}
) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let minTimer;
    let maxTimer;

    const startTime = Date.now();

    const assetsPromise = Promise.allSettled([
      waitForFonts(),
      waitForWindowLoad(),
      ...images.map(waitForImage),
    ]);

    const timeoutPromise = new Promise((resolve) => {
      maxTimer = setTimeout(resolve, maxMs);
    });

    async function checkAssets() {
      await Promise.race([assetsPromise, timeoutPromise]);

      clearTimeout(maxTimer);

      const remaining = Math.max(
        0,
        minMs - (Date.now() - startTime)
      );

      if (remaining > 0) {
        await new Promise((resolve) => {
          minTimer = setTimeout(resolve, remaining);
        });
      }

      if (!cancelled) {
        setReady(true);
      }
    }

    checkAssets();

    return () => {
      cancelled = true;
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
    };
  }, [images, minMs, maxMs]);

  return ready;
}
