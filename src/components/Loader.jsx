
import { useEffect, useState } from "react";
import "./Loader.css";

export default function Loader({ ready, onHidden }) {
  const [mounted, setMounted] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (ready) {
      setExiting(true);
    }
  }, [ready]);

  const handleTransitionEnd = (event) => {
    if (
      event.target === event.currentTarget &&
      event.propertyName === "opacity" &&
      exiting
    ) {
      setMounted(false);
      onHidden?.();
    }
  };

  if (!mounted) return null;

  return (
    <div
      className={`portfolio-loader ${exiting ? "loader-exit" : ""}`}
      onTransitionEnd={handleTransitionEnd}
      aria-label="Loading portfolio"
      role="status"
    >
      <div className="loader-content">
        <p className="loader-name">SAANVI ARORA</p>

        <div className="loader-progress">
          <div className="loader-progress-fill" />
        </div>

        <p className="loader-caption">PREPARING YOUR EXPERIENCE</p>
      </div>
    </div>
  );
}
