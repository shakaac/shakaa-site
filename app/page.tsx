"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DiamondCursor from "./components/DiamondCursor";
import NYCSkyline from "./components/NYCSkyline";

function LandingContent() {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <motion.h1
        animate={{
          y: [0, -18, 0],
          rotateY: [0, 8, 0, -8, 0],
          rotateX: [0, 3, 0, -3, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          fontFamily: "inherit",
          fontSize: "clamp(2.5rem, 8vw, 7rem)",
          color: "#ffffff",
          textShadow:
            "0 0 20px rgba(100,160,255,0.6), 0 0 60px rgba(80,120,255,0.3), 0 4px 20px rgba(0,0,0,0.8)",
          letterSpacing: "0.05em",
          textAlign: "center",
          padding: "0 1rem",
          transformStyle: "preserve-3d",
          perspective: "800px",
          userSelect: "none",
        }}
      >
        SHAKAA CHAIBAN
      </motion.h1>
    </div>
  );
}

function IdeasContent() {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <motion.h1
        animate={{
          y: [0, -18, 0],
          rotateY: [0, 8, 0, -8, 0],
          rotateX: [0, 3, 0, -3, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          fontFamily: "inherit",
          fontSize: "clamp(1.8rem, 5vw, 4.5rem)",
          color: "#ffffff",
          textShadow:
            "0 0 20px rgba(100,160,255,0.6), 0 0 60px rgba(80,120,255,0.3), 0 4px 20px rgba(0,0,0,0.8)",
          letterSpacing: "0.04em",
          textAlign: "center",
          padding: "0 2rem",
          transformStyle: "preserve-3d",
          perspective: "800px",
          userSelect: "none",
        }}
      >
        IDEAS WILL BE HERE SOON.
      </motion.h1>
    </div>
  );
}

const pageVariants = {
  enterFromRight: { opacity: 0, x: "60%", filter: "blur(8px)" },
  enterFromLeft: { opacity: 0, x: "-60%", filter: "blur(8px)" },
  center: { opacity: 1, x: "0%", filter: "blur(0px)" },
  exitToLeft: { opacity: 0, x: "-60%", filter: "blur(8px)" },
  exitToRight: { opacity: 0, x: "60%", filter: "blur(8px)" },
};

export default function Home() {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const touchStart = useRef({ x: 0, y: 0 });

  const goForward = () => {
    setDirection("forward");
    setPage((p) => Math.min(p + 1, 1));
  };

  const goBack = () => {
    setDirection("back");
    setPage((p) => Math.max(p - 1, 0));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goForward();
      if (e.key === "ArrowLeft") goBack();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;

    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
      if (page === 0) goForward();
      else goBack();
    } else if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
      if (dx < 0) goForward();
      else goBack();
    }
  };

  const enterVariant =
    direction === "forward" ? "enterFromRight" : "enterFromLeft";
  const exitVariant = direction === "forward" ? "exitToLeft" : "exitToRight";

  return (
    <main
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        background: "#02020a",
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <NYCSkyline />
      <DiamondCursor />

      {/* Dot navigation indicators */}
      <div
        style={{
          position: "fixed",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 100,
          display: "flex",
          gap: "0.6rem",
        }}
      >
        {[0, 1].map((i) => (
          <div
            key={i}
            style={{
              width: i === page ? "1.5rem" : "0.5rem",
              height: "0.5rem",
              borderRadius: "999px",
              background:
                i === page
                  ? "rgba(255,255,255,0.85)"
                  : "rgba(255,255,255,0.25)",
              transition: "all 0.4s ease",
            }}
          />
        ))}
      </div>

      {/* Navigation hint */}
      <div
        style={{
          position: "fixed",
          bottom: "3.8rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 100,
          color: "rgba(255,255,255,0.28)",
          fontSize: "0.65rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          fontFamily: "system-ui, sans-serif",
          whiteSpace: "nowrap",
        }}
      >
        {page === 0 ? "→ right arrow to continue" : "← left arrow to go back"}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {page === 0 && (
          <motion.div
            key="landing"
            variants={pageVariants}
            initial={enterVariant}
            animate="center"
            exit={exitVariant}
            transition={{ duration: 0.65, ease: [0.43, 0.13, 0.23, 0.96] }}
            style={{ position: "absolute", inset: 0, zIndex: 10 }}
          >
            <LandingContent />
          </motion.div>
        )}

        {page === 1 && (
          <motion.div
            key="ideas"
            variants={pageVariants}
            initial={enterVariant}
            animate="center"
            exit={exitVariant}
            transition={{ duration: 0.65, ease: [0.43, 0.13, 0.23, 0.96] }}
            style={{ position: "absolute", inset: 0, zIndex: 10 }}
          >
            <IdeasContent />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
