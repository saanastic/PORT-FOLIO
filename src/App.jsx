
import { useRef, useEffect, useState, useCallback } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Analytics } from "@vercel/analytics/react";

import useAssetsReady from "./hooks/useAssetsReady";
import Loader from "./components/Loader";

import aboutImg from "./assets/image.png";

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

const heroImg = "/img1.jpeg";
const criticalImages = [heroImg, aboutImg];

function App() {
  const scrollerRef = useRef(null);
  const [heroIntroStarted, setHeroIntroStarted] = useState(false);

  const ready = useAssetsReady(criticalImages, {
    minMs: 500,
    maxMs: 5000,
  });

  useEffect(() => {
    const scroller = scrollerRef.current;

    if (!scroller) return;

    // Keep your custom scroll container as the default scroller.
    ScrollTrigger.defaults({ scroller });
  }, []);

  // This runs only after the loader has completely faded out.
  const handleLoaderHidden = useCallback(() => {
    setHeroIntroStarted(true);
  }, []);

  return (
    <>
      <Loader ready={ready} onHidden={handleLoaderHidden} />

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
