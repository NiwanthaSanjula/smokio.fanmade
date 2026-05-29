"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/* ─── CSS keyframes injected once ─────────────────────── */
const KEYFRAMES = `
@keyframes grain {
  0%, 100% { transform: translate(0, 0); }
  10%       { transform: translate(-2%, -3%); }
  20%       { transform: translate(3%, 2%); }
  30%       { transform: translate(-1%, 4%); }
  40%       { transform: translate(4%, -1%); }
  50%       { transform: translate(-3%, 3%); }
  60%       { transform: translate(2%, -4%); }
  70%       { transform: translate(-4%, 1%); }
  80%       { transform: translate(1%, -2%); }
  90%       { transform: translate(3%, 4%); }
}
@keyframes marqueeUp {
  from { transform: translateY(0); }
  to   { transform: translateY(-50%); }
}
@keyframes marqueeDown {
  from { transform: translateY(-50%); }
  to   { transform: translateY(0); }
}
@keyframes rgbSplit {
  0%   { text-shadow: -3px 0 #ff0040, 3px 0 #00eaff; }
  25%  { text-shadow:  3px 0 #ff0040, -3px 0 #00eaff; }
  50%  { text-shadow: -3px 0 #ff0040, 3px 0 #00eaff; }
  75%  { text-shadow:  2px 0 #ff0040, -2px 0 #00eaff; }
  100% { text-shadow: -3px 0 #ff0040, 3px 0 #00eaff; }
}
@keyframes vhsLine {
  0%        { top: -5%; opacity: 1; }
  85%, 100% { top: 105%; opacity: 0; }
}
@keyframes blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
}
@keyframes scanH {
  0%   { background-position: 0 0; }
  100% { background-position: 0 100%; }
}
@keyframes pulseRing {
  0%   { transform: scale(1);   opacity: 0.7; }
  100% { transform: scale(2.2); opacity: 0; }
}
`;

/* ─── data ─────────────────────────────────────────────── */
const SOCIALS = [
  { label: "Spotify", img: "/spotify.png", accent: "#1DB954", href: "https://open.spotify.com" },
  { label: "YouTube", img: "/youtube.png", accent: "#FF0000", href: "https://youtube.com" },
  { label: "Apple Music", img: "/apple-music.png", accent: "#FC3C44", href: "https://music.apple.com" },
];

const MARQUEE_WORDS = [
  "SMOKIO", "PEOPLES RAPPER", "COLOMBO", "HIP-HOP",
  "LIVE", "BARS", "HEAT", "UNDERGROUND", "SRI LANKA",
];

/* ─── letter-stagger variant ────────────────────────────── */
const letterVariant = {
  hidden: { y: "110%", opacity: 0 },
  visible: (i: number) => ({
    y: "0%",
    opacity: 1,
    transition: { duration: 0.7, delay: 0.3 + i * 0.06, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

/* ─── soundwave bar heights — stable random seeds ────────── */
const BAR_SEEDS = Array.from({ length: 28 }, (_, i) => ({
  min: 12 + (i % 4) * 8,
  max: 55 + (i % 3) * 30,
  dur: 0.55 + (i * 0.037) % 0.6,
  delay: (i * 0.041) % 0.5,
}));

/* ─── vertical marquee column ───────────────────────────── */
function MarqueeColumn({ direction = "up", offset = 0 }: { direction?: "up" | "down"; offset?: number }) {
  const words = [...MARQUEE_WORDS, ...MARQUEE_WORDS];
  return (
    <div className="flex flex-col overflow-hidden h-full" style={{ gap: "2rem" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "2rem",
          animation: `${direction === "up" ? "marqueeUp" : "marqueeDown"} ${22 + offset}s linear infinite`,
          willChange: "transform",
        }}
      >
        {[...words, ...words].map((w, i) => (
          <span
            key={i}
            className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-800 select-none whitespace-nowrap"
            style={{ writingMode: "vertical-rl" }}
          >
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}

/* --- main ---  */
export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  /* parallax on scroll */
  const { scrollY } = useScroll();
  const portraitY = useTransform(scrollY, [0, 600], [0, -80]);
  const titleY = useTransform(scrollY, [0, 600], [0, 60]);
  const overlayOp = useTransform(scrollY, [0, 400], [0, 0.6]);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-black"
    >
      <style>{KEYFRAMES}</style>

      {/* HERO BG IMAGE */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/hero-bg-2.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* GRAIN OVERLAY */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.18]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
          backgroundSize: "200px 200px",
          animation: "grain 0.4s steps(1) infinite",
        }}
      />

      {/* ══ SCANLINES ══ */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.04]"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.15) 2px, rgba(255,255,255,0.15) 4px)",
          backgroundSize: "100% 4px",
          animation: "scanH 10s linear infinite",
        }}
      />

      {/* ══ VHS HORIZONTAL GLITCH LINE ══ */}
      <div
        className="pointer-events-none absolute left-0 right-0 z-20 h-[2px] bg-red-500/60"
        style={{ animation: "vhsLine 7s ease-in-out infinite", top: "0%" }}
      />

      {/* ══ SCROLL FADE TO BLACK ══ */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-30 bg-black"
        style={{ opacity: overlayOp }}
      />

      {/* ══ BOTTOM GRADIENT ══ */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 h-48 bg-linear-to-t from-black via-black/60 to-transparent" />

      {/* ══ CONTENT ══ */}
      <div className="relative z-20 mx-auto flex h-screen w-full max-w-7xl items-end px-4 pb-0 md:px-8">

        {/* ── LEFT MARQUEE COLUMN ── */}
        <div className="absolute left-0 top-0 bottom-0 flex w-10 items-center justify-center overflow-hidden opacity-100">
          <MarqueeColumn direction="up" offset={0} />
        </div>

        {/* ── RIGHT MARQUEE COLUMN ── */}
        <div className="absolute right-0 top-0 bottom-0 flex w-10 items-center justify-center overflow-hidden">
          <MarqueeColumn direction="down" offset={4} />
        </div>

        {/* ── SOCIAL SIDEBAR ── */}
        <div className="absolute left-12 md:left-14 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-30">
          {SOCIALS.map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 + i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.12, x: 4 }}
              whileTap={{ scale: 0.92 }}
              className="group relative w-12 h-12 rounded-xl flex items-center justify-center border border-zinc-800 bg-zinc-950/80 backdrop-blur-sm shadow-xl shadow-black/50"
              style={{ "--accent": s.accent } as React.CSSProperties}
            >
              {/* accent glow on hover */}
              <span
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ boxShadow: `0 0 16px ${s.accent}40`, border: `1px solid ${s.accent}40` }}
              />
              <Image src={s.img} alt={s.label} width={26} height={26} className="object-contain opacity-70 group-hover:opacity-100 transition-opacity" />
            </motion.a>
          ))}

          {/* vertical line below socials */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 1.6, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-1 h-14 w-px origin-top bg-linear-to-b from-zinc-700 to-transparent"
          />
        </div>

        {/* ── BIG TITLE — behind portrait ── */}
        <motion.h1
          style={{ y: titleY }}
          className="absolute inset-x-0 top-[8%] z-10 text-center select-none pointer-events-none leading-none"
          aria-label="SMOKIO"
        >
          {/* RGB-split ghost layers */}
          <span
            aria-hidden
            className="absolute inset-0 text-center font-black uppercase text-red-600/20"
            style={{
              fontFamily: "'Anton SC', sans-serif",
              fontSize: "clamp(5rem, 20vw, 19rem)",
              letterSpacing: "-0.02em",
              transform: "translate(-6px, 0)",
              filter: "blur(0px)",
            }}
          >
            SMOKIO
          </span>
          <span
            aria-hidden
            className="absolute inset-0 text-center font-black uppercase text-cyan-400/10"
            style={{
              fontFamily: "'Anton SC', sans-serif",
              fontSize: "clamp(5rem, 20vw, 19rem)",
              letterSpacing: "-0.02em",
              transform: "translate(6px, 0)",
            }}
          >
            SMOKIO
          </span>

          {/* real letters — staggered reveal */}
          <span
            className="relative inline-flex overflow-hidden font-black uppercase text-red-500"
            style={{
              fontFamily: "'Anton SC', sans-serif",
              fontSize: "clamp(5rem, 20vw, 19rem)",
              letterSpacing: "-0.02em",
              WebkitTextStroke: "1px rgba(255,255,255,0.1)",
            }}
          >
            {"SMOKIO".split("").map((ch, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariant}
                initial="hidden"
                animate="visible"
                className="inline-block"
              >
                {ch}
              </motion.span>
            ))}
          </span>
        </motion.h1>

        {/* ── PORTRAIT ── */}
        <motion.div
          style={{ y: portraitY }}
          className="relative z-20 mx-auto flex h-[82vh] w-full max-w-2xl items-end justify-center pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full w-full"
          >
            <Image
              src="/smokio-hero.png"
              alt="Smokio"
              fill
              priority
              className="object-contain object-bottom drop-shadow-2xl"
              sizes="(max-width: 768px) 100vw, 700px"
            />
          </motion.div>
        </motion.div>

        {/* ── BOTTOM HUD BAR ── */}
        <div className="absolute bottom-0 left-0 right-0 z-30 flex items-end justify-between px-12 md:px-16 pb-6 gap-4">

          {/* LEFT — soundwave visualizer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
            className="flex items-end gap-[2.5px] h-10"
          >
            {BAR_SEEDS.map((seed, i) => (
              <motion.div
                key={i}
                className="w-[2.5px] rounded-full"
                style={{ backgroundColor: i % 5 === 0 ? "#ef4444" : "rgba(255,255,255,0.25)" }}
                animate={{ height: [`${seed.min}%`, `${seed.max}%`, `${seed.min}%`] }}
                transition={{
                  duration: seed.dur,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: seed.delay,
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.div>

          {/* CENTER — tag badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.9, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-1.5 pb-2"
          >
            {/* LIVE pill */}
            <div className="relative flex items-center gap-2 rounded-full border border-red-600/40 bg-red-600/10 px-3 py-1 backdrop-blur-sm">
              {/* pulse rings */}
              <span className="relative flex h-2 w-2">
                <span
                  className="absolute inline-flex h-full w-full rounded-full bg-red-500"
                  style={{ animation: "pulseRing 1.4s ease-out infinite" }}
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-600" />
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-red-400">
                Live & Booking
              </span>
            </div>

            <span
              className="font-black uppercase text-white/80 tracking-[0.15em]"
              style={{ fontFamily: "'Anton SC', sans-serif", fontSize: "clamp(0.6rem, 2vw, 0.85rem)" }}
            >
              The Peoples Rapper
            </span>
          </motion.div>

          {/* RIGHT — scroll indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="flex flex-col items-center gap-2 pb-1"
          >
            <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-zinc-600">Scroll</span>
            {/* animated mouse */}
            <div className="relative h-8 w-5 rounded-full border border-zinc-700 flex justify-center pt-1.5">
              <motion.div
                className="h-1.5 w-1 rounded-full bg-zinc-500"
                animate={{ y: [0, 10, 0], opacity: [1, 0, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>

        </div>

        {/* ── YEAR / CORNER STAMP ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="absolute top-6 right-12 md:right-14 z-30 flex flex-col items-end gap-0.5"
        >
          <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-zinc-700">Est.</span>
          <span
            className="font-black text-zinc-800 leading-none"
            style={{ fontFamily: "'Anton SC', sans-serif", fontSize: "2rem" }}
          >
            2019
          </span>
        </motion.div>

        {/* ── TOP LEFT — genre stamp ── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="absolute top-6 left-12 md:left-14 z-30 flex items-center gap-2"
        >
          <div className="h-px w-6 bg-red-600" />
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-600">
            Hip-Hop / Rap
          </span>
        </motion.div>

      </div>
    </div>
  );
}