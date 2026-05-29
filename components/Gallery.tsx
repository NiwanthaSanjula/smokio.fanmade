"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

/* ─── keyframes ─────────────────────────────────────────── */
const KEYFRAMES = `
@keyframes grain {
  0%,100%{transform:translate(0,0)}10%{transform:translate(-2%,-3%)}
  20%{transform:translate(3%,2%)}30%{transform:translate(-1%,4%)}
  40%{transform:translate(4%,-1%)}50%{transform:translate(-3%,3%)}
  60%{transform:translate(2%,-4%)}70%{transform:translate(-4%,1%)}
  80%{transform:translate(1%,-2%)}90%{transform:translate(3%,4%)}
}
@keyframes blink {
  0%,100%{opacity:1}50%{opacity:0}
}
@keyframes scanH {
  0%{background-position:0 0}100%{background-position:0 100%}
}
@keyframes ticker {
  0%{transform:translateX(0)}100%{transform:translateX(-50%)}
}
@keyframes vhsLine {
  0%{top:-5%;opacity:1}85%,100%{top:105%;opacity:0}
}
@keyframes waveBar {
  0%,100%{transform:scaleY(0.25)}50%{transform:scaleY(1)}
}
@keyframes rgbBlip {
  0%,88%,100%{text-shadow:none}
  90%{text-shadow:-2px 0 #ff0040,2px 0 #00eaff}
  92%{text-shadow:2px 0 #ff0040,-2px 0 #00eaff}
  94%{text-shadow:none}
}
@keyframes stampIn {
  0%{transform:rotate(-8deg) scale(1.5);opacity:0}
  60%{transform:rotate(-8deg) scale(0.95);opacity:1}
  100%{transform:rotate(-8deg) scale(1);opacity:1}
}
`;

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

/* ─── stagger variants ──────────────────────────────────── */
const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const cellReveal = {
  hidden: { opacity: 0, scale: 0.94, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

/* ─── soundbars ─────────────────────────────────────────── */
function SoundBars({ active }: { active: boolean }) {
  const seeds = [0.4, 0.7, 0.3, 0.9, 0.5, 0.8, 0.2, 0.6, 0.45, 0.75];
  return (
    <div className="flex items-end gap-[2.5px] h-6">
      {seeds.map((seed, i) => (
        <div
          key={i}
          className="w-[2.5px] rounded-full origin-bottom"
          style={{
            height: "100%",
            backgroundColor: i % 3 === 0 ? "#ef4444" : "rgba(255,255,255,0.2)",
            transform: `scaleY(${active ? 0.3 : 0.15})`,
            animation: active
              ? `waveBar ${0.5 + seed * 0.5}s ease-in-out ${i * 0.06}s infinite`
              : "none",
          }}
        />
      ))}
    </div>
  );
}

/* ─── gallery data ──────────────────────────────────────── */
interface GalleryItem {
  id: number;
  imageSrc: string;
  alt: string;
  colSpan: number;   // 1 or 2
  rowSpan: number;   // 1 or 2
  isGrayscale?: boolean;
  label?: string;
  labelColor?: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    imageSrc: "/smokio-live.jpg",
    alt: "Smokio stage energy performance crowd",
    colSpan: 2,
    rowSpan: 1,
    label: "Live",
    labelColor: "#ef4444",
  },
  {
    id: 2,
    imageSrc: "/smokio7.jpg",
    alt: "Smokio performing in yellow tank top",
    colSpan: 1,
    rowSpan: 2,
    label: "Portrait",
    labelColor: "#a855f7",
  },
  {
    id: 3,
    imageSrc: "/smokio1.jpg",
    alt: "Smokio in grey beanie performing",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: 4,
    imageSrc: "/smokio3.jpg",
    alt: "Smokio stage performance in smoke",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: 5,
    imageSrc: "/smokio-about-main.jpg",
    alt: "Smokio black and white artistic performance",
    colSpan: 1,
    rowSpan: 2,
    isGrayscale: true,
    label: "B&W",
    labelColor: "#71717a",
  },
  {
    id: 6,
    imageSrc: "/smokio5.jpg",
    alt: "Smokio white shirt concert performance",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: 7,
    imageSrc: "/smokio6.jpg",
    alt: "Smokio live stage side profile",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: 8,
    imageSrc: "/smokio2.jpg",
    alt: "Smokio performance under stage spotlights",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: 9,
    imageSrc: "/smokio-pink.jpg",
    alt: "Smokio portrait close-up red bandana",
    colSpan: 1,
    rowSpan: 1,
    label: "Press",
    labelColor: "#f59e0b",
  },
];

/* ─── single cell ───────────────────────────────────────── */
function GalleryCell({ item, index }: { item: GalleryItem; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [stampVisible, setStampVisible] = useState(false);
  const cellRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={cellRef}
      variants={cellReveal}
      onMouseEnter={() => { setHovered(true); setStampVisible(true); }}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-zinc-950 cursor-pointer group"
      style={{
        gridColumn: `span ${item.colSpan}`,
        gridRow: `span ${item.rowSpan}`,
        boxShadow: hovered
          ? "0 0 0 1px rgba(220,38,38,0.3), 0 24px 64px rgba(0,0,0,0.6)"
          : "0 8px 32px rgba(0,0,0,0.35)",
        transition: "box-shadow 0.35s ease",
      }}
    >
      {/* ── image ── */}
      <motion.div
        className="absolute inset-0"
        animate={{ scale: hovered ? 1.07 : 1 }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <Image
          src={item.imageSrc}
          alt={item.alt}
          fill
          className={`object-cover object-center transition-all duration-500 ${item.isGrayscale ? "grayscale group-hover:grayscale-0" : ""
            }`}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 450px"
        />
      </motion.div>

      {/* ── gradient overlay ── */}
      <div
        className="absolute inset-0 transition-opacity duration-400"
        style={{
          background:
            "linear-gradient(160deg,transparent 30%,rgba(0,0,0,0.75) 100%)",
          opacity: hovered ? 0.9 : 0.5,
        }}
      />

      {/* ── red border glow on hover ── */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ boxShadow: "inset 0 0 0 1px rgba(220,38,38,0.3)" }}
      />

      {/* ── corner accent ── */}
      <div className="absolute top-0 left-0 h-10 w-10 pointer-events-none">
        <div className="absolute top-0 left-0 h-full w-full border-t border-l border-white/6 rounded-tl-2xl" />
      </div>

      {/* ── index watermark ── */}
      <span
        className="pointer-events-none absolute right-2 top-0 select-none font-black leading-none"
        style={{
          fontFamily: "'Anton SC', sans-serif",
          fontSize: item.rowSpan === 2 ? "7rem" : "4.5rem",
          color: "rgba(255,255,255,0.035)",
          lineHeight: 1,
        }}
        aria-hidden
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* ── label badge (top-left) ── */}
      {item.label && (
        <div
          className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded font-mono text-[8px] font-black uppercase tracking-[0.25em]"
          style={{
            backgroundColor: `${item.labelColor}22`,
            border: `1px solid ${item.labelColor}55`,
            color: item.labelColor,
          }}
        >
          {item.label}
        </div>
      )}

      {/* ── hover stamp (rotated) ── */}
      {stampVisible && hovered && (
        <div
          className="absolute top-4 right-4 z-10 pointer-events-none"
          style={{ animation: "stampIn 0.35s cubic-bezier(0.34,1.56,0.64,1) both" }}
        >
          <div className="px-2.5 py-0.5 border border-red-600/60 rounded font-mono text-[8px] uppercase tracking-[0.3em] text-red-500/70 rotate-[-8deg]">
            SMOKIO
          </div>
        </div>
      )}

      {/* ── bottom info strip (slides up on hover) ── */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 z-10 p-4"
        initial={{ y: 12, opacity: 0 }}
        animate={hovered ? { y: 0, opacity: 1 } : { y: 12, opacity: 0 }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        {/* thin red line */}
        <div className="h-px w-8 bg-red-600 mb-2" />
        <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-400 leading-relaxed line-clamp-1">
          {item.alt}
        </p>
      </motion.div>

      {/* ── B&W reveal hint ── */}
      {item.isGrayscale && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          animate={{ opacity: hovered ? 0 : 1 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 backdrop-blur-sm px-3 py-1">
            <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-zinc-500">
              Hover to reveal
            </span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

/* ─── main ──────────────────────────────────────────────── */
export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });
  const gridInView = useInView(gridRef, { once: true, margin: "-80px" });

  /* subtle parallax on header */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const headerY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  const tickerText =
    "SMOKIO • STAGE ENERGY • COLOMBO • HIP-HOP • LIVE • CYPHER • SRI LANKA • BARS • PORTRAITS • ";

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-black py-24"
    >
      <style>{KEYFRAMES}</style>

      {/* ── GRAIN ── */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='250' height='250' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "200px 200px",
          animation: "grain 0.4s steps(1) infinite",
        }}
      />

      {/* ── SCANLINES ── */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(255,255,255,0.15) 2px,rgba(255,255,255,0.15) 4px)",
          backgroundSize: "100% 4px",
          animation: "scanH 10s linear infinite",
        }}
      />

      {/* ── VHS LINE ── */}
      <div
        className="pointer-events-none absolute left-0 right-0 z-10 h-[2px] bg-red-500/50"
        style={{ animation: "vhsLine 8s ease-in-out infinite" }}
      />

      {/* ── AMBIENT GLOWS ── */}
      <div className="pointer-events-none absolute -right-52 top-1/4 h-[600px] w-[600px] rounded-full bg-red-600/6 blur-[140px] z-0" />
      <div className="pointer-events-none absolute -left-52 bottom-1/3 h-[500px] w-[500px] rounded-full bg-purple-700/5 blur-[140px] z-0" />

      {/* ── WATERMARK ── */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 select-none overflow-hidden z-0"
        aria-hidden
      >
        <span
          className="block font-black uppercase leading-none text-white/[0.018]"
          style={{
            fontFamily: "'Anton SC', sans-serif",
            fontSize: "22vw",
            letterSpacing: "-0.03em",
          }}
        >
          STAGE
        </span>
      </div>

      {/* ── DIAGONAL ACCENT ── */}
      <div
        className="pointer-events-none absolute top-0 right-0 h-full w-px bg-linear-to-b from-transparent via-red-600/20 to-transparent z-0"
        style={{ right: "11%" }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-10">

        {/* ══ HEADER ══ */}
        <motion.div
          ref={headerRef}
          style={{ y: headerY }}
          className="flex flex-col gap-3"
        >
          {/* overline */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={headerInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, ease: EASE }}
            className="flex items-center gap-3"
          >
            <span className="h-px w-8 bg-red-600" />
            <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-red-500">
              Photos / Stage
            </span>
          </motion.div>

          {/* headline + meta row */}
          <div className="flex items-end justify-between flex-wrap gap-4">
            <motion.h2
              initial={{ opacity: 0, y: 35 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
              className="font-black uppercase leading-none text-white"
              style={{
                fontFamily: "'Anton SC', sans-serif",
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                letterSpacing: "-0.01em",
                animation: "rgbBlip 8s ease-in-out infinite",
              }}
            >
              Stage{" "}
              <span className="text-red-600" style={{ WebkitTextStroke: "1px #dc2626" }}>
                Energy
              </span>
            </motion.h2>

            {/* soundbars + item count */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={headerInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-4 mb-2"
            >
              <SoundBars active={headerInView} />
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-600">
                Gallery
              </span>
              <div className="flex items-center gap-1.5 rounded-full border border-red-600/30 bg-red-600/8 px-3 py-1">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-red-600"
                  style={{ animation: "blink 1.2s step-end infinite" }}
                />
                <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-red-400">
                  {galleryItems.length} Shots
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* ── TICKER ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={headerInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.35 }}
          className="overflow-hidden border-y border-zinc-900 py-2"
        >
          <div
            className="flex whitespace-nowrap"
            style={{ animation: "ticker 24s linear infinite" }}
          >
            {[tickerText, tickerText].map((t, i) => (
              <span
                key={i}
                className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-700"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ══ BENTO GRID ══ */}
        <motion.div
          ref={gridRef}
          variants={staggerContainer}
          initial="hidden"
          animate={gridInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4"
          style={{
            gridAutoRows: "280px",
          }}
        >
          {galleryItems.map((item, index) => (
            <GalleryCell key={item.id} item={item} index={index} />
          ))}
        </motion.div>



      </div>
    </section>
  );
}