import { useEffect, useState } from "react";

const REQUIRED_FONTS = [
  '400 16px "Anton"',
  '400 16px "Splash"',
  '400 16px "Babylonica"',
  '400 16px "Bonheur Royale"',
  '100 16px "Lato"',
  '300 16px "Lato"',
  '400 16px "Lato"',
  '700 16px "Lato"',
  '900 16px "Lato"',
];

function loadImage(url) {
  return new Promise((resolve) => {
    if (!url) {
      resolve();
      return;
    }

    const img = new Image();
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      resolve();
    };

    img.onload = async () => {
      try {
        if (img.decode) await img.decode();
      } catch {
        // The image loaded, even if decode() was unavailable or rejected.
      }

      finish();
    };

    img.onerror = finish;
    img.src = url;

    if (img.complete) {
      if (img.naturalWidth === 0) {
        finish();
      } else if (img.decode) {
        img.decode().then(finish).catch(finish);
      } else {
        finish();
      }
    }
  });
}

// Reusable image preloader for later sections.
export async function preloadImages(urls = [], onProgress) {
  const uniqueUrls = [...new Set(urls.filter(Boolean))];

  if (uniqueUrls.length === 0) return;

  let completed = 0;

  await Promise.allSettled(
    uniqueUrls.map(async (url) => {
      await loadImage(url);

      completed += 1;
      onProgress?.(completed, uniqueUrls.length);
    })
  );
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
  { minMs = 500, maxMs = 8000 } = {}
) {
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let maxTimer;
    let minTimer;

    const startTime = Date.now();
    const uniqueImages = [...new Set(images.filter(Boolean))];

    const totalTasks = uniqueImages.length + 1;
    let completedTasks = 0;

    const updateProgress = () => {
      if (cancelled) return;

      const value = Math.round(
        (completedTasks / totalTasks) * 100
      );

      setProgress(Math.min(value, 99));
    };

    const fontTask = waitForFonts().then(() => {
      completedTasks += 1;
      updateProgress();
    });

    const imageTasks = uniqueImages.map((url) =>
      loadImage(url).then(() => {
        completedTasks += 1;
        updateProgress();
      })
    );

    const assetsPromise = Promise.allSettled([
      fontTask,
      ...imageTasks,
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
        setProgress(100);
        setReady(true);
      }
    }

    checkAssets();

    return () => {
      cancelled = true;
      clearTimeout(maxTimer);
      clearTimeout(minTimer);
    };
  }, [images, minMs, maxMs]);

  return { ready, progress };
}