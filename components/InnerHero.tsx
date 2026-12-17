"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

interface Breadcrumb {
  label: string;
  href: string;
}

interface InnerHeroProps {
  label: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
  bgImage?: string;
  /** SEO: render the keyword label as the page's <h1> and the slogan as a styled <p>. Visual output is identical. */
  labelAsH1?: boolean;
}

// Hero text paints on first render (opacity stays 1) and only slides in — fading in from opacity 0
// made Google measure LCP after hydration (5.7s on mobile, Oct 2026 audit).
export default function InnerHero({ label, title, subtitle, breadcrumbs, bgImage, labelAsH1 = false }: InnerHeroProps) {
  const LabelTag = labelAsH1 ? motion.h1 : motion.p;
  const TitleTag = labelAsH1 ? motion.p : motion.h1;
  return (
    <section
      className={bgImage ? "pt-32 pb-28" : "pt-32 pb-20"}
      style={{
        backgroundColor: "#07503c",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Background photo layer (only when bgImage is provided) ── */}
      {bgImage && (
        <>
          <Image
            src={bgImage}
            alt=""
            fill
            priority
            quality={85}
            aria-hidden
            style={{
              objectFit: "cover",
              objectPosition: "center 40%",
            }}
          />
          {/* Left-heavy overlay: deep dark on text side, fades out to let image breathe on the right */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(108deg, rgba(6,31,23,0.96) 0%, rgba(7,80,60,0.88) 34%, rgba(7,80,60,0.66) 56%, rgba(7,80,60,0.38) 100%)",
              pointerEvents: "none",
            }}
          />
          {/* Top vignette: blends into fixed navbar */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, rgba(6,31,23,0.60) 0%, transparent 38%, rgba(6,31,23,0.14) 100%)",
              pointerEvents: "none",
            }}
          />
          {/* Subtle lime radial glow anchored behind the text */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              top: "15%",
              left: "-8%",
              width: "640px",
              height: "440px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(50,205,50,0.07) 0%, transparent 64%)",
              pointerEvents: "none",
            }}
          />
        </>
      )}

      <div className="max-w-7xl mx-auto px-6 lg:px-10" style={{ position: "relative", zIndex: 1 }}>
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <motion.div
            className="flex items-center gap-2 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/"
              className="text-xs font-medium transition-colors duration-200"
              style={{ color: "rgba(255,255,255,0.62)", fontFamily: "var(--font-montserrat)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.8)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.62)")}
            >
              Home
            </Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.href} className="flex items-center gap-2">
                <span style={{ color: "rgba(255,255,255,0.55)", fontSize: "11.5px" }}>›</span>
                <Link
                  href={crumb.href}
                  className="text-xs font-medium transition-colors duration-200"
                  style={{ color: "rgba(255,255,255,0.62)", fontFamily: "var(--font-montserrat)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.8)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.62)")}
                >
                  {crumb.label}
                </Link>
              </span>
            ))}
          </motion.div>
        )}

        <LabelTag
          className="text-xs font-bold tracking-[0.28em] mb-5"
          style={{ color: "#32cd32", fontFamily: "var(--font-montserrat)", lineHeight: 1.6 }}
          initial={{ y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {label}
        </LabelTag>

        <TitleTag
          className="font-display max-w-3xl"
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "clamp(44px, 7vw, 88px)",
            lineHeight: 1,
            color: "#ffffff",
          }}
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </TitleTag>

        {subtitle && (
          <motion.p
            className="mt-5 max-w-lg text-sm"
            style={{
              color: "rgba(255,255,255,0.6)",
              fontFamily: "var(--font-montserrat)",
              lineHeight: 1.8,
            }}
            initial={{ y: 16 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
