"use client";

import { useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { articles, heroText, navItems } from "./data";
import { ArticleSection } from "./ArticleSection";
import { HeroSection } from "./HeroSection";
import { NavCell } from "./NavCell";
import { PortalBackground } from "./PortalBackground";

export function PortalHome() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const isDesktop = useIsDesktop();
  const enableHeavyMotion = isDesktop && !prefersReducedMotion;

  const mouseX = useMotionValue(-180);
  const mouseY = useMotionValue(-180);
  const smoothMouseX = useSpring(mouseX, { stiffness: 90, damping: 18, mass: 0.5 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 90, damping: 18, mass: 0.5 });

  const { scrollYProgress } = useScroll();
  const gridScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      if (!enableHeavyMotion) return;
      mouseX.set(event.clientX - 180);
      mouseY.set(event.clientY - 180);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY, enableHeavyMotion]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-zinc-100">
      <PortalBackground
        enableHeavyMotion={enableHeavyMotion}
        gridScale={gridScale}
        mouseX={smoothMouseX}
        mouseY={smoothMouseY}
      />

      <section className="relative z-10 mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        <HeroSection heroText={heroText} reducedMotion={prefersReducedMotion} />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          {navItems.map((item, idx) => (
            <NavCell
              key={item.title}
              item={item}
              index={idx + 1}
              tilt={enableHeavyMotion}
              reducedMotion={prefersReducedMotion}
            />
          ))}

          <ArticleSection
            items={articles}
            index={navItems.length + 1}
            reducedMotion={prefersReducedMotion}
          />
        </div>
      </section>
    </main>
  );
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const syncDesktop = () => setIsDesktop(mediaQuery.matches);
    syncDesktop();
    mediaQuery.addEventListener("change", syncDesktop);
    return () => mediaQuery.removeEventListener("change", syncDesktop);
  }, []);

  return isDesktop;
}
