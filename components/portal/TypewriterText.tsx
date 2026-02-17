"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type TypewriterTextProps = {
  text: string;
  reducedMotion: boolean;
};

export function TypewriterText({ text, reducedMotion }: TypewriterTextProps) {
  const [display, setDisplay] = useState("");

  useEffect(() => {
    if (reducedMotion) return;

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setDisplay(text.slice(0, index));
      if (index >= text.length) {
        window.clearInterval(timer);
      }
    }, 56);

    return () => window.clearInterval(timer);
  }, [text, reducedMotion]);

  return (
    <p className="text-sm leading-7 text-zinc-300 sm:text-base">
      {reducedMotion ? text : display}
      <motion.span
        aria-hidden
        className="ml-0.5 inline-block h-5 w-[2px] bg-fuchsia-300 align-middle"
        animate={reducedMotion ? { opacity: 1 } : { opacity: [1, 0, 1] }}
        transition={reducedMotion ? { duration: 0 } : { duration: 1, repeat: Number.POSITIVE_INFINITY }}
      />
    </p>
  );
}
