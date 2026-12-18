
import React, { useEffect, useRef, useState } from "react";

const bootText = `> Booting Developer Profile...

[✓] Checking coffee levels............ OK
[✓] Loading creativity............... OK
[✓] Importing React.................. DONE
[✓] Mounting Node.js................. DONE
[✓] Connecting to MongoDB............ DONE
[✓] Compiling problem-solving........ COMPLETE
[✓] Enabling GSAP animations......... ACTIVE
[✓] Starting portfolio............... READY

---------------------------------------------`;

const skillsText = `System Status: READY
Launching Portfolio...

C:\\Users\\Saanvi> skills
Loading skillset...

[Frontend]
├── HTML5
├── CSS3
├── JavaScript (ES6+)
├── React.js
├── Tailwind CSS
├── GSAP
└── Responsive Design

[Backend]
├── Node.js
├── Express.js
├── MongoDB
└── REST APIs

[Programming]
├── C
└── Data Structures & Algorithms

[Tools]
├── Git & GitHub
├── VS Code
├── Figma
├── Postman
└── Vite

[Currently Learning]
└── Next.js

Status: ████████████████████ 100%
C:\\Users\\Saanvi> _`;

const Desktop4 = () => {
  const [phase, setPhase] = useState("idle");
  const [bootDisplay, setBootDisplay] = useState("");
  const [skillsDisplay, setSkillsDisplay] = useState("");

  const sectionRef = useRef(null);
  const terminalRef = useRef(null);
  const hasBootedRef = useRef(false);

  // Start boot sequence when section enters view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasBootedRef.current) {
          hasBootedRef.current = true;
          setPhase("booting");
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  // Type boot text
  useEffect(() => {
    if (phase !== "booting") return;

    let i = 0;

    const interval = setInterval(() => {
      setBootDisplay(bootText.slice(0, i + 1));
      i++;

      if (i >= bootText.length) {
        clearInterval(interval);
        setTimeout(() => setPhase("prompt"), 1200);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [phase]);

  // Automatically continue to skills after the prompt
  useEffect(() => {
    if (phase !== "prompt") return;

    const timeout = setTimeout(() => {
      setPhase("skills");
    }, 1800);

    return () => clearTimeout(timeout);
  }, [phase]);

  // Type skills text
  useEffect(() => {
    if (phase !== "skills") return;

    let i = 0;

    const interval = setInterval(() => {
      setSkillsDisplay(skillsText.slice(0, i + 1));
      i++;

      if (i >= skillsText.length) {
        clearInterval(interval);
        setTimeout(() => setPhase("done"), 600);
      }
    }, 12);

    return () => clearInterval(interval);
  }, [phase]);

  // Keep terminal content at the bottom
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop =
        terminalRef.current.scrollHeight;
    }
  }, [skillsDisplay, bootDisplay]);

  return (
    <section
      ref={sectionRef}
      className="relative w-screen min-h-screen bg-[rgb(174,50,50)] flex items-center justify-center overflow-hidden font-mono"
    >
      <div
        className="w-[800px] h-[550px] max-w-[95vw] max-h-[85vh] border border-white/60 rounded-[14px] flex flex-col overflow-hidden bg-[#a63939]"
        style={{ transform: "scale(0.85)" }}
      >
        {/* Header */}
        <div className="w-full h-[45px] shrink-0 border-b border-white/60 bg-black/20 backdrop-blur-md flex items-center justify-between px-5">
          <div className="flex gap-2">
            <div className="w-3.5 h-3.5 rounded-full bg-[#ff5f56]" />
            <div className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e]" />
            <div className="w-3.5 h-3.5 rounded-full bg-[#27c93f]" />
          </div>

          <div className="text-white text-base">
            skillset.exe v2.6.0
          </div>

          <div className="w-14" />
        </div>

        {/* Terminal body */}
        <div
          ref={terminalRef}
          className="flex-1 min-h-0 bg-black/10 p-6 sm:p-10 text-white overflow-y-auto relative scrollbar-hide"
        >
          {phase === "booting" && (
            <pre className="whitespace-pre-wrap leading-9 text-[17px] font-medium">
              {bootDisplay}
              <span className="animate-pulse">▋</span>
            </pre>
          )}

          {phase === "prompt" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <p className="text-white/80 text-lg tracking-wide">
                Scroll to continue
              </p>
              <span className="text-2xl animate-bounce">↓</span>
            </div>
          )}

          {(phase === "skills" || phase === "done") && (
            <pre className="whitespace-pre-wrap leading-8 text-[15px] font-medium">
              {skillsDisplay}
              {phase !== "done" && (
                <span className="animate-pulse">▋</span>
              )}
            </pre>
          )}
        </div>
      </div>
    </section>
  );
};

export default Desktop4;
