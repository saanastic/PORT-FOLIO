import { useRef, useEffect, useState, useCallback } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Analytics } from "@vercel/analytics/react";

import useAssetsReady, {
  preloadImages,
} from "./hooks/useAssetsReady";

import { INITIAL_IMAGES, ASSET_BATCHES } from "./constants/assets";

import Loader from "./components/Loader";

import Desktop1 from "./pages/Desktop1";
import Desktop2 from "./pages/Desktop2";
import Desktop3 from "./pages/Desktop3";
import Desktop4 from "./pages/Desktop4";
import Desktop5 from "./pages/Desktop5";
import Desktop6 from "./pages/Desktop6";
import Desktop7 from "./pages/Desktop7";
import Desktop8 from "./pages/Desktop8";
import Desktop9 from "./pages/Desktop9";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const scrollerRef = useRef(null);
  const [heroIntroStarted, setHeroIntroStarted] = useState(false);

  const { ready, progress } = useAssetsReady(INITIAL_IMAGES, {
    minMs: 500,
    maxMs: 8000,
  });

  // Keep ScrollTrigger connected to your custom scrolling container.
  useEffect(() => {
    const scroller = scrollerRef.current;

    if (!scroller) return;

    ScrollTrigger.defaults({ scroller });
  }, []);

  const handleLoaderHidden = useCallback(() => {
    setHeroIntroStarted(true);
  }, []);

  // Preload later sections one batch at a time during browser idle time.
  useEffect(() => {
    if (!ready) return;

    let cancelled = false;
    let idleId = null;
    let timeoutId = null;

    const schedule = (callback) => {
      if (cancelled) return;

      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(callback, {
          timeout: 1500,
        });
      } else {
        timeoutId = window.setTimeout(callback, 250);
      }
    };

    const loadNextBatch = async (index) => {
      if (cancelled || index >= ASSET_BATCHES.length) return;

      const batch = ASSET_BATCHES[index];

      await preloadImages(batch.images);

      if (cancelled) return;

      // Recalculate scroll positions after each section's images are ready.
      ScrollTrigger.refresh();

      schedule(() => loadNextBatch(index + 1));
    };

    schedule(() => loadNextBatch(0));

    return () => {
      cancelled = true;

      if (
        idleId !== null &&
        "cancelIdleCallback" in window
      ) {
        window.cancelIdleCallback(idleId);
      }

      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [ready]);

  // Refresh once the initial screen and its fonts are ready.
  useEffect(() => {
    if (!ready) return;

    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, [ready]);

  return (
    <>
      <Loader
        ready={ready}
        progress={progress}
        onHidden={handleLoaderHidden}
      />

      <div
        ref={scrollerRef}
        className="w-full h-screen overflow-y-auto overflow-x-hidden"
        style={{
          WebkitOverflowScrolling: "touch",
          overscrollBehavior: "contain",
          visibility: ready ? "visible" : "hidden",
        }}
      >
        <Desktop1
          scrollerRef={scrollerRef}
          startIntro={heroIntroStarted}
        />

        <Desktop2 scrollerRef={scrollerRef} />
        <Desktop3 scrollerRef={scrollerRef} />
        <Desktop4 scrollerRef={scrollerRef} />
        <Desktop5 scrollerRef={scrollerRef} />
        <Desktop6 scrollerRef={scrollerRef} />
        <Desktop7 scrollerRef={scrollerRef} />
        <Desktop8 scrollerRef={scrollerRef} />
        <Desktop9 scrollerRef={scrollerRef} />

        <Analytics />
      </div>
    </>
  );
}

export default App;