"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";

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
@keyframes pulseRing {
  0%{transform:translateX(-50%) translateY(-50%) scale(1);opacity:0.7}
  100%{transform:translateX(-50%) translateY(-50%) scale(2.6);opacity:0}
}
@keyframes waveBar {
  0%,100%{transform:scaleY(0.25)}50%{transform:scaleY(1)}
}
@keyframes scanH {
  0%{background-position:0 0}100%{background-position:0 100%}
}
@keyframes ticker {
  0%{transform:translateX(0)}100%{transform:translateX(-50%)}
}
@keyframes shimmer {
  0%{left:-100%}100%{left:200%}
}
@keyframes rgbBlip {
  0%,88%,100%{text-shadow:none}
  90%{text-shadow:-2px 0 #ff0040,2px 0 #00eaff}
  92%{text-shadow:2px 0 #ff0040,-2px 0 #00eaff}
  94%{text-shadow:none}
}
@keyframes spinVinyl {
  from{transform:rotate(0deg)}to{transform:rotate(360deg)}
}
@keyframes vhsLine {
  0%{top:-5%;opacity:1}85%,100%{top:105%;opacity:0}
}
`;

/* ─── easing ────────────────────────────────────────────── */
const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

/* ─── data ──────────────────────────────────────────────── */
interface Show {
  id: number;
  title: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  imageSrc: string;
  tag: string;
  tagColor: string;
}

const showsData: Show[] = [
  {
    id: 1,
    title: "Angels Grand Tour",
    date: "MAY 22, 2026",
    time: "7:00 PM",
    venue: "TBA",
    city: "Colombo",
    imageSrc: "/angels.jpeg",
    tag: "HEADLINER",
    tagColor: "#ef4444",
  },
  {
    id: 2,
    title: "SAMAJ live in concert",
    date: "JULY 02, 2026",
    time: "6:30 PM",
    venue: "Paradise Beach – Mount Lavinia Hotel",
    city: "COLOMBO",
    imageSrc: "/samaJ.jpg",
    tag: "TOUR",
    tagColor: "#a855f7",
  },
  {
    id: 3,
    title: "ICONOGRAPHY",
    date: "AUGUST 18, 2026",
    time: "8:00 PM",
    venue: "Viharamahadevi Amphitheatre",
    city: "Colombo",
    imageSrc: "/iconography2.png",
    tag: "CYPHER",
    tagColor: "#1DB954",
  },
  {
    id: 4,
    title: "MUDUKKUWEN ELIYATA",
    date: "SEPTEMBER 05, 2026",
    time: "7:00 PM",
    venue: "Weligama Beach Club",
    city: "Weligama",
    imageSrc: "/mudukkuwen-eliyata.jpg",
    tag: "FESTIVAL",
    tagColor: "#f59e0b",
  },
];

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

/* ─── show card ─────────────────────────────────────────── */
function ShowCard({ show }: { show: Show; side: "left" | "right" }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: EASE }}
      className="relative w-full max-w-[360px] overflow-hidden rounded-2xl border border-white/8 bg-zinc-950 cursor-pointer group"
      style={{
        boxShadow: hovered
          ? `0 0 0 1px rgba(220,38,38,0.35), 0 20px 60px rgba(0,0,0,0.6)`
          : "0 8px 32px rgba(0,0,0,0.4)",
        transition: "box-shadow 0.3s ease",
      }}
    >
      {/* image strip */}
      <div className="relative h-[110px] overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{ scale: hovered ? 1.07 : 1 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <Image
            src={show.imageSrc}
            alt={show.title}
            fill
            className="object-cover object-[center_20%]"
            sizes="360px"
          />
        </motion.div>
        {/* gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.2) 40%, rgba(10,10,10,0.95) 100%)",
          }}
        />

        {/* tag badge */}
        <div
          className="absolute top-3 left-3 px-2.5 py-0.5 rounded font-mono text-[8px] font-black uppercase tracking-[0.25em]"
          style={{
            backgroundColor: `${show.tagColor}22`,
            border: `1px solid ${show.tagColor}55`,
            color: show.tagColor,
          }}
        >
          {show.tag}
        </div>

        {/* play button */}
        <motion.div
          className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-red-600"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={hovered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.25, ease: EASE }}
        >
          <svg className="w-3.5 h-3.5 fill-white ml-0.5" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </motion.div>

        {/* index watermark */}
        <span
          className="absolute right-3 bottom-0 font-black leading-none select-none pointer-events-none"
          style={{
            fontFamily: "'Anton SC', sans-serif",
            fontSize: "4.5rem",
            color: "rgba(255,255,255,0.04)",
            lineHeight: 1,
          }}
        >
          {String(show.id).padStart(2, "0")}
        </span>
      </div>

      {/* card body */}
      <div className="p-4 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: show.tagColor, animation: "blink 1.4s step-end infinite" }}
          />
          <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-red-500">
            {show.date}
          </span>
        </div>

        <h4
          className="uppercase text-white leading-tight"
          style={{
            fontFamily: "'Anton SC', sans-serif",
            fontSize: "1.15rem",
            letterSpacing: "0.05em",
          }}
        >
          {show.title}
        </h4>

        <div className="flex items-center gap-1.5">
          <svg
            className="w-3 h-3 shrink-0"
            fill="none"
            stroke="rgba(113,113,122,1)"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0z"
            />
          </svg>
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
            {show.venue} · {show.city}
          </span>
        </div>

        {/* footer */}
        <div className="flex items-center justify-between mt-1 pt-2 border-t border-white/6">
          <div className="flex items-center gap-1.5 rounded-full border border-zinc-800 px-2.5 py-1">
            <span
              className="h-1 w-1 rounded-full bg-red-600"
              style={{ animation: "blink 1.2s step-end infinite" }}
            />
            <span className="font-mono text-[8px] uppercase tracking-wider text-zinc-500">
              {show.time}
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="relative overflow-hidden rounded-lg bg-red-600 px-3.5 py-1.5 font-mono text-[8px] font-black uppercase tracking-[0.2em] text-white cursor-pointer"
          >
            {/* shimmer */}
            <span
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg,transparent,rgba(255,255,255,0.2),transparent)",
                animation: hovered ? "shimmer 0.5s ease forwards" : "none",
              }}
            />
            Get Tickets →
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── timeline row ──────────────────────────────────────── */
function TimelineRow({
  show,
  idx,
  isMobile,
}: {
  show: Show;
  idx: number;
  isMobile: boolean;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const isLeft = idx % 2 === 0;

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "center center"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.85], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.85], [0.94, 1]);
  const xLeft = useTransform(scrollYProgress, [0, 0.85], [-40, 0]);
  const xRight = useTransform(scrollYProgress, [0, 0.85], [40, 0]);

  /* dot */
  const dotScale = useTransform(scrollYProgress, [0.3, 0.75], [0.7, 1.2]);
  const dotBg = useTransform(scrollYProgress, [0.3, 0.75], ["#18181b", "#ffffff"]);
  const dotBorderColor = useTransform(
    scrollYProgress,
    [0.3, 0.75],
    ["#3f3f46", "#dc2626"]
  );
  const dotGlow = useTransform(
    scrollYProgress,
    [0.3, 0.75],
    ["0 0 0 rgba(220,38,38,0)", "0 0 12px rgba(220,38,38,0.85)"]
  );
  const ringOpacity = useTransform(scrollYProgress, [0.5, 0.85], [0, 1]);

  /* connector line width */
  const connectorScaleX = useTransform(scrollYProgress, [0.2, 0.85], [0, 1]);

  return (
    <div
      ref={rowRef}
      className="relative flex flex-col md:flex-row items-center w-full"
      style={{ minHeight: "160px" }}
    >
      {/* ── DOT + PULSE RING ── */}
      <div
        className="absolute md:left-1/2 z-20"
        style={{ left: isMobile ? "28px" : undefined }}
      >
        {/* pulse ring */}
        <motion.div
          style={{ opacity: ringOpacity }}
          className="absolute top-1/2 left-1/2 w-7 h-7 rounded-full border border-red-600/40"
          aria-hidden
        // positioned via pulseRing animation in CSS
        />
        <motion.div
          style={{
            scale: dotScale,
            backgroundColor: dotBg,
            borderColor: dotBorderColor,
            boxShadow: dotGlow,
          }}
          className="relative w-4 h-4 md:w-5 md:h-5 rounded-full border-[3px] md:border-[3px] -translate-x-1/2 cursor-pointer z-10"
        />
      </div>

      {/* ── LEFT COLUMN (desktop odd) ── */}
      <div className="hidden md:flex md:w-1/2 pr-14 justify-end">
        {isLeft && (
          <>
            {/* connector dashes left */}
            <motion.div
              style={{
                scaleX: connectorScaleX,
                transformOrigin: "right center",
                background:
                  "repeating-linear-gradient(90deg,rgba(220,38,38,0.4) 0,rgba(220,38,38,0.4) 4px,transparent 4px,transparent 8px)",
              }}
              className="absolute right-[calc(50%+10px)] top-1/2 -translate-y-1/2 h-px w-[80px]"
            />
            <motion.div style={{ opacity, x: xLeft, scale }} className="w-full flex justify-end">
              <ShowCard show={show} side="left" />
            </motion.div>
          </>
        )}
      </div>

      {/* ── RIGHT COLUMN (desktop even + mobile all) ── */}
      <div
        className="w-full md:w-1/2 flex justify-start"
        style={{ paddingLeft: isMobile ? "52px" : undefined }}
      >
        {!isLeft || isMobile ? (
          <div className="md:pl-14 w-full">
            {/* connector dashes right (desktop) */}
            <motion.div
              style={{
                scaleX: connectorScaleX,
                transformOrigin: "left center",
                background:
                  "repeating-linear-gradient(90deg,rgba(220,38,38,0.4) 0,rgba(220,38,38,0.4) 4px,transparent 4px,transparent 8px)",
              }}
              className="hidden md:block absolute left-[calc(50%+10px)] top-1/2 -translate-y-1/2 h-px w-[80px]"
            />
            <motion.div style={{ opacity, x: xRight, scale }}>
              <ShowCard show={show} side="right" />
            </motion.div>
          </div>
        ) : (
          <div className="hidden md:block h-[160px]" />
        )}
      </div>
    </div>
  );
}

/* ─── main ──────────────────────────────────────────────── */
export default function Shows() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);

    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);

    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timer);
    };
  }, []);

  /* scroll-driven red progress line */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  /* header parallax */
  const { scrollYProgress: sectionScroll } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const headerY = useTransform(sectionScroll, [0, 1], [0, -30]);

  const tickerText =
    "SMOKIO • PEOPLES RAPPER • COLOMBO • HIP-HOP • LIVE • UPCOMING SHOWS • SRI LANKA • BARS • 2026 TOUR • ";

  return (
    <section
      id="shows"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-black py-24"
    >
      <style>{KEYFRAMES}</style>

      {/* ── GRAIN ── */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.13]"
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
        style={{ animation: "vhsLine 9s ease-in-out infinite" }}
      />

      {/* ── BG IMAGE ── */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.12]"
        style={{
          backgroundImage: "url('/smokio-live.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* ── GRADIENTS ── */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-linear-to-b from-black via-transparent to-black" />
      <div className="pointer-events-none absolute -left-52 bottom-1/4 h-[600px] w-[600px] rounded-full bg-red-600/6 blur-[140px] z-0" />
      <div className="pointer-events-none absolute -right-52 top-1/4 h-[500px] w-[500px] rounded-full bg-purple-700/4 blur-[140px] z-0" />

      {/* ── WATERMARK ── */}
      <div
        className="pointer-events-none absolute bottom-0 right-0 select-none overflow-hidden z-0"
        aria-hidden
      >
        <span
          className="block font-black uppercase leading-none text-white/2"
          style={{
            fontFamily: "'Anton SC', sans-serif",
            fontSize: "22vw",
            letterSpacing: "-0.03em",
          }}
        >
          LIVE
        </span>
      </div>

      {/* ── DIAGONAL ACCENT ── */}
      <div
        className="pointer-events-none absolute top-0 left-0 h-full w-px bg-linear-to-b from-transparent via-red-600/20 to-transparent z-0"
        style={{ left: "11%" }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-10">

        {/* ══ HEADER ══ */}
        <motion.div
          style={{ y: headerY }}
          className="flex flex-col gap-3"
        >
          {/* overline */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE }}
            className="flex items-center gap-3"
          >
            <span className="h-px w-8 bg-red-600" />
            <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-red-500">
              Tour Dates / Events
            </span>
          </motion.div>

          {/* headline */}
          <div className="flex items-end justify-between flex-wrap gap-4">
            <motion.h2
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
              className="font-black uppercase leading-none text-white"
              style={{
                fontFamily: "'Anton SC', sans-serif",
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                letterSpacing: "-0.01em",
                animation: "rgbBlip 7s ease-in-out infinite",
              }}
            >
              Upcoming{" "}
              <span className="text-red-600" style={{ WebkitTextStroke: "1px #dc2626" }}>
                Shows
              </span>
            </motion.h2>

            {/* live soundbars + badge */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-4 mb-2"
            >
              <SoundBars active={mounted} />
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-600">
                On Tour
              </span>
              <div className="flex items-center gap-1.5 rounded-full border border-red-600/30 bg-red-600/8 px-3 py-1">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-red-600"
                  style={{ animation: "blink 1.2s step-end infinite" }}
                />
                <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-red-400">
                  4 Shows Live
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* ── TICKER ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="overflow-hidden border-y border-zinc-900 py-2"
        >
          <div
            className="flex whitespace-nowrap"
            style={{ animation: "ticker 22s linear infinite" }}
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

        {/* ══ TIMELINE ══ */}
        <div
          ref={containerRef}
          className="relative w-full max-w-5xl mx-auto py-8"
        >
          {/* grey track */}
          <div
            className="absolute top-0 bottom-0 w-px bg-zinc-800 rounded-full pointer-events-none"
            style={{ left: isMobile ? "28px" : "50%" }}
          />

          {/* red progress line */}
          <motion.div
            style={{
              scaleY: lineScaleY,
              originY: 0,
              left: isMobile ? "28px" : "50%",
            }}
            className="absolute top-0 bottom-0 w-[5px] bg-red-600 rounded-full pointer-events-none"
            aria-hidden
          />

          {/* rows */}
          <div className="flex flex-col gap-20 md:gap-28">
            {showsData.map((show, idx) => (
              <TimelineRow
                key={show.id}
                show={show}
                idx={idx}
                isMobile={isMobile}
              />
            ))}
          </div>

          {/* bottom dot cap */}
          <div
            className="absolute bottom-0 w-3 h-3 rounded-full border-2 border-zinc-700 bg-black -translate-x-1/2"
            style={{ left: isMobile ? "28px" : "50%" }}
          />
        </div>

        {/* ── BOTTOM CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: EASE }}
          className="flex justify-center pb-4"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="relative overflow-hidden flex items-center gap-3 rounded-full border border-red-600/35 bg-red-600/8 px-8 py-3.5 cursor-pointer"
          >
            <span
              className="h-2 w-2 rounded-full bg-red-600"
              style={{ animation: "blink 1.2s step-end infinite" }}
            />
            <span
              className="font-black uppercase tracking-[0.15em] text-white"
              style={{
                fontFamily: "'Anton SC', sans-serif",
                fontSize: "0.85rem",
              }}
            >
              Book Smokio For Your Event
            </span>
            {/* shimmer on hover */}
            <motion.span
              initial={{ x: "-100%", opacity: 0 }}
              whileHover={{ x: "200%", opacity: 0.15 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 bg-linear-to-r from-transparent via-white to-transparent skew-x-12"
            />
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
}