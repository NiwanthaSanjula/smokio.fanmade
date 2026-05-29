"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

/* ─── keyframes ─────────────────────────────────────────── */
const KEYFRAMES = `
@keyframes spinVinyl {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}
@keyframes spinVinylSlow {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}
@keyframes blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
}
@keyframes waveBar {
  0%, 100% { transform: scaleY(0.3); }
  50%       { transform: scaleY(1); }
}
@keyframes pulse-red {
  0%, 100% { box-shadow: 0 0 0 0 rgba(220,38,38,0.4); }
  50%       { box-shadow: 0 0 0 8px rgba(220,38,38,0); }
}
`;

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

/* ─── stagger container ─────────────────────────────────── */
const staggerContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
};

const cardReveal = {
    hidden: { opacity: 0, y: 35, scale: 0.97 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: EASE } },
};

/* ─── badge ─────────────────────────────────────────────── */
function Badge({ label }: { label: string }) {
    if (label === "MUSIC VIDEO") {
        return (
            <div className="flex items-center gap-1.5 rounded-md border border-white/10 bg-black/60 px-2.5 py-1 backdrop-blur-md">
                <span className="h-3 w-1 rounded-sm bg-red-600" />
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-white">Music Video</span>
            </div>
        );
    }
    const colors: Record<string, string> = {
        LATEST: "bg-emerald-500 text-black",
        ICONIC: "bg-red-600 text-white",
    };
    return (
        <span className={`rounded-md px-2.5 py-1 font-mono text-[9px] font-black uppercase tracking-wider ${colors[label] ?? "bg-zinc-700 text-white"}`}>
            {label}
        </span>
    );
}

/* ─── track card ─────────────────────────────────────────── */
interface TrackCardProps {
    title: string;
    subtitle: string;
    imageSrc: string;
    badge?: string;
    className?: string;
    isTall?: boolean;
    index?: number;
}

function TrackCard({ title, subtitle, imageSrc, badge, className = "", isTall = false, index = 0 }: TrackCardProps) {
    const [hovered, setHovered] = useState(false);

    return (
        <motion.div
            variants={cardReveal}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-white/8 bg-zinc-950
        ${isTall ? "h-full min-h-[390px]" : "h-[200px]"}
        ${className}`}
        >
            {/* image */}
            <motion.div
                className="absolute inset-0"
                animate={{ scale: hovered ? 1.06 : 1 }}
                transition={{ duration: 0.55, ease: EASE }}
            >
                <Image
                    src={imageSrc}
                    alt={title}
                    fill
                    className="object-cover object-center"
                    sizes={isTall ? "(max-width: 1024px) 100vw, 500px" : "(max-width: 768px) 100vw, 350px"}
                />
            </motion.div>

            {/* gradient overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black via-black/30 to-transparent opacity-80" />

            {/* animated border glow on hover */}
            <motion.div
                className="absolute inset-0 rounded-2xl"
                animate={{ opacity: hovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                style={{ boxShadow: "inset 0 0 0 1px rgba(239,68,68,0.35)" }}
            />

            {/* number watermark */}
            <span
                className="pointer-events-none absolute right-3 top-1 select-none font-black leading-none text-white/6"
                style={{ fontFamily: "'Anton SC', sans-serif", fontSize: "4.5rem" }}
                aria-hidden
            >
                {String(index + 1).padStart(2, "0")}
            </span>

            {/* badge */}
            {badge && (
                <div className="absolute left-4 top-4 z-10">
                    <Badge label={badge} />
                </div>
            )}

            {/* play button — slides in on hover */}
            <motion.div
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-red-600"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={hovered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.25, ease: EASE }}
                style={{ animation: hovered ? "pulse-red 1.5s ease-in-out infinite" : "none" }}
            >
                <svg className="w-4 h-4 fill-white ml-0.5" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
            </motion.div>

            {/* bottom info */}
            <motion.div
                className="absolute bottom-0 left-0 right-0 z-10 p-5"
                animate={{ y: hovered ? -4 : 0 }}
                transition={{ duration: 0.3, ease: EASE }}
            >
                <h4
                    className="uppercase leading-none text-white"
                    style={{ fontFamily: "'Anton SC', sans-serif", fontSize: "1.15rem", letterSpacing: "0.05em" }}
                >
                    {title}
                </h4>
                <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-500">{subtitle}</p>

                {/* progress bar — appears on hover */}
                <motion.div
                    className="mt-3 h-px w-full rounded-full bg-zinc-800 overflow-hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hovered ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <motion.div
                        className="h-full bg-red-600 rounded-full"
                        initial={{ width: "0%" }}
                        animate={{ width: hovered ? "42%" : "0%" }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                    />
                </motion.div>
            </motion.div>
        </motion.div>
    );
}

/* ─── mini sound bars ────────────────────────────────────── */
function SoundBars({ active }: { active: boolean }) {
    const seeds = [0.4, 0.7, 0.3, 0.9, 0.5, 0.8, 0.2, 0.6];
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
                        animation: active ? `waveBar ${0.5 + seed * 0.5}s ease-in-out ${i * 0.06}s infinite` : "none",
                    }}
                />
            ))}
        </div>
    );
}

/* ─── streaming platform pill ────────────────────────────── */
function StreamPlatform({ src, label, accent, href }: { src: string; label: string; accent: string; href: string }) {
    return (
        <motion.a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="group relative overflow-hidden flex items-center gap-3 rounded-xl border border-white/8 bg-zinc-900 px-4 py-1.5 transition-colors duration-200"
        >
            <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `radial-gradient(circle at left, ${accent}22 0%, transparent 70%)` }}
            />
            <Image src={src} alt={label} width={22} height={22} className="object-contain opacity-70 group-hover:opacity-100 transition-opacity z-10" />
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500 group-hover:text-zinc-300 transition-colors z-10">{label}</span>
        </motion.a>
    );
}

/* ─── main ──────────────────────────────────────────────── */
export default function Tracks() {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);
    const topRowRef = useRef(null);
    const bottomRowRef = useRef(null);

    const headerInView = useInView(headerRef, { once: true, margin: "-60px" });
    const topRowInView = useInView(topRowRef, { once: true, margin: "-60px" });
    const bottomRowInView = useInView(bottomRowRef, { once: true, margin: "-60px" });

    const [vinylHovered, setVinylHovered] = useState(false);

    return (
        <section
            id="tracks"
            ref={sectionRef}
            className="relative w-full overflow-hidden bg-black py-24"
        >
            <style>{KEYFRAMES}</style>

            {/* ── ambient glows ── */}
            <div className="pointer-events-none absolute -left-52 top-1/4 h-[550px] w-[550px] rounded-full bg-red-600/6 blur-[140px]" />
            <div className="pointer-events-none absolute -right-52 bottom-1/4 h-[550px] w-[550px] rounded-full bg-purple-700/5 blur-[140px]" />

            {/* ── grain ── */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.1]"
                style={{
                    backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")",
                    backgroundSize: "180px 180px",
                }}
            />

            {/* ── watermark ── */}
            <div
                className="pointer-events-none absolute bottom-0 right-0 select-none overflow-hidden"
                aria-hidden
            >
                <span
                    className="block font-black uppercase leading-none text-white/[0.022]"
                    style={{ fontFamily: "'Anton SC', sans-serif", fontSize: "22vw", letterSpacing: "-0.03em" }}
                >
                    TRACKS
                </span>
            </div>

            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 md:px-8 flex flex-col gap-2">

                {/* ══ HEADER ══ */}
                <div ref={headerRef} className="flex flex-col gap-3">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={headerInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="flex items-center gap-3"
                    >
                        <span className="h-px w-8 bg-red-600" />
                        <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-red-500">Discography</span>
                    </motion.div>

                    <div className="flex items-end justify-between flex-wrap gap-4">
                        <motion.h2
                            initial={{ opacity: 0, y: 35 }}
                            animate={headerInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
                            className="font-black uppercase leading-none text-white"
                            style={{
                                fontFamily: "'Anton SC', sans-serif",
                                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                                letterSpacing: "-0.02em",
                            }}
                        >
                            Popular{" "}
                            <span className="text-red-600">Tracks</span>
                        </motion.h2>

                        {/* live sound bar */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={headerInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.4 }}
                            className="flex items-center gap-3 mb-2"
                        >
                            <SoundBars active={headerInView} />
                            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-600">
                                Now Playing
                            </span>
                        </motion.div>
                    </div>
                </div>

                {/* ══ TOP ROW ══ */}
                <motion.div
                    ref={topRowRef}
                    variants={staggerContainer}
                    initial="hidden"
                    animate={topRowInView ? "visible" : "hidden"}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-2"
                >
                    {/* ── KALUNIKA ALBUM CARD ── */}
                    <motion.div
                        variants={cardReveal}
                        onMouseEnter={() => setVinylHovered(true)}
                        onMouseLeave={() => setVinylHovered(false)}
                        className="lg:col-span-5 relative overflow-hidden rounded-2xl border border-white/8 bg-zinc-950 cursor-pointer h-[416px] group"
                    >
                        {/* Green glow */}
                        <motion.div
                            className="absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-[#00FF66]/8 blur-[100px]"
                            animate={{ opacity: vinylHovered ? 1.5 : 1 }}
                            transition={{ duration: 0.5 }}
                        />

                        {/* Left vertical label bar */}
                        <div className="absolute left-4 top-4 bottom-4 z-20 flex w-14 flex-col items-center justify-between rounded-xl border border-white/8 bg-black/60 px-2 py-5 backdrop-blur-md">
                            <span
                                className="font-mono font-black text-[9px] uppercase tracking-[0.25em] text-zinc-500"
                                style={{ writingMode: "vertical-lr", transform: "rotate(180deg)" }}
                            >
                                Latest Album
                            </span>
                            <div style={{ writingMode: "vertical-lr", transform: "rotate(180deg)" }}>
                                <span
                                    className="font-medium uppercase text-white leading-none"
                                    style={{ fontFamily: "'Anton SC', sans-serif", fontSize: "1.5rem", letterSpacing: "0.08em" }}
                                >
                                    Project :{" "}
                                    <span style={{ color: "#00FF66" }}>KALUNIKA</span>
                                </span>
                            </div>
                        </div>

                        {/* Spinning CD — pauses on hover */}
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-[68%] aspect-square">
                            <div
                                className="relative h-full w-full overflow-hidden rounded-full border border-white/5 shadow-2xl shadow-black/80"
                                style={{
                                    animation: `spinVinyl ${vinylHovered ? "10s" : "22s"} linear infinite`,
                                    transition: "animation-duration 0.8s ease",
                                }}
                            >
                                <Image
                                    src="/kalunika-cd.png"
                                    alt="Kalunika CD"
                                    fill
                                    className="object-cover"
                                    sizes="300px"
                                />
                            </div>
                            {/* centre hole */}
                            <div className="absolute inset-[46%] rounded-full bg-zinc-950 border border-white/10 z-10" />
                        </div>

                        {/* "NEW" badge */}
                        <div className="absolute top-4 right-4 z-20">
                            <motion.div
                                animate={{ rotate: [0, 3, -3, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="rounded-full border-2 border-[#00FF66]/60 px-3 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#00FF66]"
                            >
                                New
                            </motion.div>
                        </div>

                        {/* bottom label */}
                        <div className="absolute bottom-0 left-0 right-0 z-20 p-5 bg-linear-to-t from-black/90 to-transparent pt-12">
                            <motion.p
                                animate={{ opacity: vinylHovered ? 1 : 0.5 }}
                                className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#00FF66]"
                            >
                                Full Album · Stream Now
                            </motion.p>
                        </div>
                    </motion.div>

                    {/* ── RIGHT SUBGRID ── */}
                    <div className="lg:col-span-7 flex flex-col gap-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <TrackCard title="Colombo to Mumbai" subtitle="Devin Smokio ft. MC Source" imageSrc="/colombo-to-mumbai.png" badge="LATEST" index={0} />
                            <TrackCard title="Mudukkuwen Eliyata" subtitle="Smokio ft. Iraj" imageSrc="/mudukkuwen-eliyata.png" badge="ICONIC" index={1} />
                        </div>
                        <TrackCard title="Kachal Kasi" subtitle="Smokio ft. Lil Rome Praba" imageSrc="/kachal-kasi.png" badge="MUSIC VIDEO" index={2} />
                    </div>
                </motion.div>

                {/* ══ BOTTOM ROW ══ */}
                <motion.div
                    ref={bottomRowRef}
                    variants={staggerContainer}
                    initial="hidden"
                    animate={bottomRowInView ? "visible" : "hidden"}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-2"
                >
                    {/* col 1 — Kudda + streaming */}
                    <div className="lg:col-span-3 flex flex-col gap-2">
                        <TrackCard title="Kudda" subtitle="Reply Diss" imageSrc="/kudda.png" index={3} />

                        {/* Streaming box */}
                        <motion.div
                            variants={cardReveal}
                            className="rounded-2xl border border-white/8 bg-zinc-950 p-5 flex flex-col gap-4"
                        >
                            <div className="flex items-center justify-between">
                                <span
                                    className="font-black uppercase leading-none text-white"
                                    style={{ fontFamily: "'Anton SC', sans-serif", fontSize: "1.5rem", letterSpacing: "0.04em" }}
                                >
                                    Stream On
                                </span>
                                <span className="flex items-center gap-1.5 rounded-full border border-zinc-800 px-2 py-0.5">
                                    <span className="h-1.5 w-1.5 rounded-full bg-red-600" style={{ animation: "blink 1.2s step-end infinite" }} />
                                    <span className="font-mono text-[8px] uppercase tracking-wider text-zinc-600">Live</span>
                                </span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <StreamPlatform src="/spotify.png" label="Spotify" accent="#1DB954" href="https://open.spotify.com" />
                                <StreamPlatform src="/youtube.png" label="YouTube" accent="#FF0000" href="https://youtube.com" />
                                <StreamPlatform src="/apple-music.png" label="Apple Music" accent="#FC3C44" href="https://music.apple.com" />
                            </div>
                        </motion.div>
                    </div>

                    {/* col 2 — Kaamini + Colombo Rebellion */}
                    <div className="lg:col-span-3 flex flex-col gap-2">
                        <TrackCard title="Kaamini" subtitle="Smokio ft. Reezy" imageSrc="/kaamini.png" index={4} />
                        <TrackCard title="Colombo Rebellion" subtitle="Smokio" imageSrc="/colombo-rebillion.png" index={5} />
                    </div>

                    {/* col 3 — 111 Freestyle + Samaja */}
                    <div className="lg:col-span-6 flex flex-col gap-2">
                        <TrackCard title="111 — Freestyle Rap" subtitle="Smokio" imageSrc="/ekasiyaeka.png" index={6} />
                        <TrackCard title="Peli 100" subtitle="Smokio ft. K-Mac" imageSrc="/peli100.png" index={7} />
                    </div>
                </motion.div>

            </div>
        </section>
    );
}