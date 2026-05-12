"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Products } from "@/components/Products";
import { MarketOverview } from "@/components/MarketOverview";
import { Plans } from "@/components/Plans";
import { HowItWorks } from "@/components/HowItWorks";
import { Trust } from "@/components/Trust";
import { Footer } from "@/components/Footer";
import {
  fadeUp,
  fadeIn,
  fadeLeft,
  fadeRight,
  scaleUp,
  staggerContainer,
  heroEntrance,
  viewportOnce,
} from "@/lib/animations";

// ---------------------------------------------------------------------------
// ScrollReveal — generic wrapper that animates any section into view
// ---------------------------------------------------------------------------
function ScrollReveal({
  children,
  variant = fadeUp,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  variant?: object;
  delay?: number;
  className?: string;
}) {
  const delayed = {
    ...variant,
    visible: {
      // @ts-ignore
      ...variant.visible,
      transition: {
        // @ts-ignore
        ...variant.visible?.transition,
        delay,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={delayed}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// ParallaxSection — subtle vertical parallax on scroll
// ---------------------------------------------------------------------------
function ParallaxSection({
  children,
  speed = 0.08,
  className,
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", `${speed * 100}%`]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white overflow-x-hidden">

      {/* ── Navigation: slides down on load ── */}
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Navigation />
      </motion.div>

      {/* ── Hero: dramatic entrance, staggered children ── */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer(0.15, 0.2)}
      >
        <motion.div variants={heroEntrance}>
          <Hero />
        </motion.div>
      </motion.div>

      {/* ── Features: fade up with stagger ── */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer(0.1, 0)}
      >
        <ScrollReveal variant={fadeUp}>
          <Features />
        </ScrollReveal>
      </motion.div>

      {/* ── Products: scale up from slightly smaller ── */}
      <ScrollReveal variant={scaleUp}>
        <Products />
      </ScrollReveal>

      {/* ── Market Overview: slide in from the left with parallax ── */}
      <ParallaxSection speed={0.05}>
        <ScrollReveal variant={fadeLeft}>
          <MarketOverview />
        </ScrollReveal>
      </ParallaxSection>

      {/* ── Plans: fade up with a slight delay ── */}
      <ScrollReveal variant={fadeUp} delay={0.05}>
        <Plans />
      </ScrollReveal>

      {/* ── How It Works: slide in from the right ── */}
      <ScrollReveal variant={fadeRight}>
        <HowItWorks />
      </ScrollReveal>

      {/* ── Trust: gentle fade in ── */}
      <ScrollReveal variant={fadeIn}>
        <Trust />
      </ScrollReveal>

      {/* ── Footer: fade up on scroll ── */}
      <ScrollReveal variant={fadeUp}>
        <Footer />
      </ScrollReveal>

    </main>
  );
}