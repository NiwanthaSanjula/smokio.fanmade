"use client";

import Image from "next/image";
import { useRef, useEffect, useState } from "react";
import {
    motion,
    useInView,
    useScroll,
    useTransform,
    AnimatePresence,
} from "framer-motion";

/* ─── keyframes ─────────────────────────────────────────── */
const KEYFRAMES = `
@keyframes spinVinyl {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}
@keyframes floatY {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-8px); }
}
@keyframes stampIn {
  0%   { transform: rotate(-12deg) scale(1.4); opacity: 0; }
  60%  { transform: rotate(-12deg) scale(0.95); opacity: 1; }
  100% { transform: rotate(-12deg) scale(1); opacity: 1; }
}
@keyframes blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
}
`;

/* ─── easing ────────────────────────────────────────────── */
const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

/* ─── animated count-up hook ────────────────────────────── */
function useCountUp(target: number, duration = 1.6, active = false) {
    const [val, setVal] = useState(0);
    useEffect(() => {
        if (!active) return;
        let start: number | null = null;
        const step = (ts: number) => {
            if (!start) start = ts;
            const progress = Math.min((ts - start) / (duration * 1000), 1);
            // easeOutExpo
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            setVal(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }, [active, target, duration]);
    return val;
}

/* ─── stat card ─────────────────────────────────────────── */
interface StatProps {
    value: number;
    suffix: string;
    label: string;
    accent: string;
    icon: string;
    href: string;
    delay: number;
    active: boolean;
}
function StatCard({ value, suffix, label, accent, icon, href, delay, active }: StatProps) {
    const count = useCountUp(value, 1.4, active);
    return (
        <motion.a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            animate={active ? { opacity: 1, y: 0 } : {}}
            transition={{ delay, duration: 0.55, ease: EASE }}
            whileHover={{ scale: 1.03, y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 p-5 flex flex-col justify-between gap-3 cursor-pointer group"
        >
            {/* accent bar */}
            <div
                className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl"
                style={{ backgroundColor: accent }}
            />
            {/* glow on hover */}
            <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: `radial-gradient(circle at 30% 50%, ${accent}18 0%, transparent 70%)` }}
            />

            <div className="flex items-start justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-600">
                    {label}
                </span>
                <Image src={icon} alt={label} width={20} height={20} className="opacity-40 group-hover:opacity-80 transition-opacity" />
            </div>

            <div
                className="font-black leading-none text-white"
                style={{ fontFamily: "'Anton SC', sans-serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}
            >
                {count.toLocaleString()}
                <span style={{ color: accent }}>{suffix}</span>
            </div>
        </motion.a>
    );
}

/* ─── main ──────────────────────────────────────────────── */
export default function About() {
    /* refs for scroll-trigger */
    const sectionRef = useRef(null);
    const statsRef = useRef(null);
    const quoteRef = useRef(null);
    const bioRef = useRef(null);
    const photoRef = useRef(null);
    const trackRef = useRef(null);

    const sectionInView = useInView(sectionRef, { once: true, margin: "-60px" });
    const statsInView = useInView(statsRef, { once: true, margin: "-60px" });
    const quoteInView = useInView(quoteRef, { once: true, margin: "-80px" });
    const bioInView = useInView(bioRef, { once: true, margin: "-60px" });
    const photoInView = useInView(photoRef, { once: true, margin: "-60px" });
    const trackInView = useInView(trackRef, { once: true, margin: "-60px" });

    /* parallax on main photo */
    const { scrollYProgress } = useScroll({ target: photoRef, offset: ["start end", "end start"] });
    const imgY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

    /* vinyl spin state */
    const [vinylPlaying, setVinylPlaying] = useState(false);

    const stats: Omit<StatProps, "active" | "delay">[] = [
        { value: 83, suffix: "M+", label: "YouTube Views", accent: "#ef4444", icon: "/youtube.png", href: "https://youtube.com" },
        { value: 165, suffix: "K", label: "Spotify Monthly", accent: "#1DB954", icon: "/spotify.png", href: "https://spotify.com" },
        { value: 229, suffix: "K", label: "Facebook Followers", accent: "#1877F2", icon: "/facebook.png", href: "https://facebook.com" },
        { value: 10, suffix: "+", label: "Album Drops", accent: "#a855f7", icon: "/vinyl.png", href: "#" },
    ];

    return (
        <section
            id="about"
            ref={sectionRef}
            className="relative w-full overflow-hidden bg-black py-24"
        >
            <style>{KEYFRAMES}</style>

            {/* ── BG image ── */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                    backgroundImage: "url('/about-bg.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            />

            {/* ── Grain ── */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.12]"
                style={{
                    backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")",
                    backgroundSize: "180px 180px",
                }}
            />

            {/* ── Skewed divider stripe ── */}
            <div
                className="pointer-events-none absolute left-0 right-0 top-[38%] h-px bg-linear-to-r from-transparent via-red-600/25 to-transparent"
                style={{ transform: "skewY(-1.5deg)" }}
            />

            {/* ── Big BG watermark ── */}
            <div
                className="pointer-events-none absolute inset-0 flex items-center justify-end pr-8 select-none overflow-hidden"
                aria-hidden
            >
                <span
                    className="text-[18vw] font-black uppercase text-white/[0.018] leading-none tracking-tighter"
                    style={{ fontFamily: "'Anton SC', sans-serif" }}
                >
                    WHO
                </span>
            </div>

            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 md:px-8 flex flex-col gap-14">

                {/* ══ HEADER ══ */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={sectionInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.7 }}
                    className="flex flex-col gap-3"
                >
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={sectionInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="flex items-center gap-3"
                    >
                        <span className="h-px w-8 bg-red-600" />
                        <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-red-500">Profile / Bio</span>
                    </motion.div>

                    <div className="flex items-end gap-4 flex-wrap">
                        <motion.h2
                            initial={{ opacity: 0, y: 40 }}
                            animate={sectionInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
                            className="font-black uppercase leading-none text-white"
                            style={{
                                fontFamily: "'Anton SC', sans-serif",
                                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                                letterSpacing: "0.02em",
                            }}
                        >
                            Who Is{" "}
                            <span className="text-red-600" >
                                SMOKIO
                            </span>
                        </motion.h2>

                        {/* red slash accent */}
                        <motion.span
                            initial={{ scaleX: 0, opacity: 0 }}
                            animate={sectionInView ? { scaleX: 1, opacity: 1 } : {}}
                            transition={{ duration: 0.4, delay: 0.35 }}
                            className="mb-2 inline-block h-1 w-16 origin-left bg-red-600 rounded-full"
                        />
                    </div>
                </motion.div>

                {/* ══ MAIN GRID ══ */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 items-start">

                    {/* ── LEFT: Main photo ── */}
                    <div
                        ref={photoRef}
                        className="lg:col-span-5 relative overflow-hidden"
                        style={{ minHeight: 520 }}
                    >
                        <motion.div
                            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                            animate={photoInView ? { clipPath: "inset(0% 0% 0% 0%)" } : {}}
                            transition={{ duration: 0.9, ease: EASE }}
                            className="relative h-full rounded-2xl overflow-hidden"
                            style={{ minHeight: 610 }}
                        >
                            <motion.div style={{ y: imgY }} className="absolute inset-0">
                                <Image
                                    src="/smokio-about-main.jpg"
                                    alt="Smokio on stage"
                                    fill
                                    className="object-cover object-center scale-110"
                                    sizes="(max-width: 1024px) 100vw, 520px"
                                />
                            </motion.div>

                            {/* diagonal overlay */}
                            <div
                                className="absolute inset-0"
                                style={{
                                    background:
                                        "linear-gradient(160deg, transparent 35%, rgba(0,0,0,0.85) 100%)",
                                }}
                            />

                            {/* border */}
                            <div className="absolute inset-0 rounded-2xl border border-white/10" />

                            {/* bottom caption */}
                            <div className="absolute bottom-0 left-0 right-0 p-6">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={photoInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.6, duration: 0.5, ease: EASE }}
                                >
                                    <span className="block font-mono text-[9px] uppercase tracking-[0.3em] text-red-500 mb-1">
                                        On Stage
                                    </span>
                                    <h3
                                        className="font-black uppercase text-white leading-tight"
                                        style={{ fontFamily: "'Anton SC', sans-serif", fontSize: "1.35rem", letterSpacing: "0.04em" }}
                                    >
                                        Raw Energy
                                    </h3>
                                    <p className="mt-1 text-xs text-zinc-400 font-mono leading-relaxed max-w-xs">
                                        Unfiltered stories of the streets, delivered live.
                                    </p>
                                </motion.div>
                            </div>

                            {/* corner red accent */}
                            <div className="absolute top-0 right-0 h-14 w-14">
                                <div className="absolute top-0 right-0 border-t-2 border-r-2 border-red-600/70 rounded-tr-2xl h-full w-full" />
                            </div>
                        </motion.div>
                    </div>

                    {/* ── RIGHT ── */}
                    <div className="lg:col-span-7 flex flex-col gap-2">

                        {/* BIO CARD */}
                        <motion.div
                            ref={bioRef}
                            initial={{ opacity: 0, x: 50 }}
                            animate={bioInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.65, ease: EASE }}
                            className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 p-7 flex flex-col md:flex-row gap-6 items-start"
                        >
                            {/* STAMP */}
                            <AnimatePresence>
                                {bioInView && (
                                    <motion.div
                                        initial={{ opacity: 0, rotate: -12, scale: 1.4 }}
                                        animate={{ opacity: 1, rotate: -12, scale: 1 }}
                                        transition={{ delay: 0.5, duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
                                        className="absolute top-5 right-5 z-20 pointer-events-none"
                                    >
                                        <div className="px-3 py-1 border-2 border-red-600/70 rounded text-red-600 font-black font-mono text-[10px] uppercase tracking-[0.3em] opacity-60">
                                            VERIFIED
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* portrait */}
                            <motion.div
                                whileHover={{ scale: 1.04 }}
                                transition={{ duration: 0.3 }}
                                className="relative w-44 h-44 rounded-xl overflow-hidden border border-white/10 shrink-0"
                            >
                                <Image src="/smokio5.jpg" alt="Smokio portrait" fill className="object-cover" />
                                <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/5" />
                            </motion.div>

                            {/* text */}
                            <div className="flex-1 flex flex-col gap-4">
                                <div>
                                    <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-red-500 block mb-2">
                                        The Peoples Voice
                                    </span>
                                    <p className="text-sm text-zinc-300 font-mono leading-7">
                                        Smokio is a pioneering force in the Sri Lankan rap scene, known for raw lyricism,
                                        social commentary, and connecting deeply with the masses. He translates the struggles
                                        and hopes of the streets into powerful rhythmic anthems that have defined a generation.
                                    </p>
                                </div>

                                {/* tag chips */}
                                <div className="flex flex-wrap gap-2 mt-1">
                                    {["Lyricism", "Social Commentary", "Colombo", "Hip-Hop", "Sri Lanka"].map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-2.5 py-0.5 rounded-full border border-zinc-700 font-mono text-[9px] uppercase tracking-wider text-zinc-500"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* ── STATS ROW ── */}
                        <div
                            ref={statsRef}
                            className="grid grid-cols-2 md:grid-cols-4 gap-3"
                        >
                            {stats.map((s, i) => (
                                <StatCard key={s.label} {...s} delay={i * 0.1} active={statsInView} />
                            ))}
                        </div>

                        {/* ── TRACK SPOTLIGHT + QUOTE ROW ── */}
                        <div ref={trackRef} className="grid grid-cols-1 md:grid-cols-2 gap-2">

                            {/* ICONIC TRACK */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={trackInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, ease: EASE }}
                                className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 p-5"
                            >
                                {/* pill header */}
                                <div className="mb-4 flex items-center justify-between">
                                    <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-600">Most Iconic</span>
                                    <span
                                        className="flex items-center gap-1.5 rounded-full border border-red-600/30 bg-red-600/10 px-2.5 py-0.5 font-mono text-[8px] uppercase tracking-widest text-red-500"
                                    >
                                        <span className="h-1 w-1 rounded-full bg-red-600" style={{ animation: "blink 1.2s step-end infinite" }} />
                                        Track
                                    </span>
                                </div>

                                <div className="flex gap-4 items-center">
                                    {/* album art */}
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        className="relative w-24 h-24 rounded-xl overflow-hidden border border-white/10 shrink-0"
                                    >
                                        <Image src="/mudukkuwen-eliyata.png" alt="Mudukkuwen Eliyata" fill className="object-cover" />
                                        {/* hover play overlay */}
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            whileHover={{ opacity: 1 }}
                                            className="absolute inset-0 flex items-center justify-center bg-black/50"
                                        >
                                            <svg className="w-8 h-8 fill-white" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                                        </motion.div>
                                    </motion.div>

                                    {/* player */}
                                    <div className="flex-1 flex flex-col gap-3">
                                        <div>
                                            <h4 className="font-black text-white text-sm leading-tight" style={{ fontFamily: "'Anton SC', sans-serif", letterSpacing: "0.04em" }}>
                                                Mudukkuwen Eliyata
                                            </h4>
                                            <p className="font-mono text-[9px] text-zinc-500 mt-0.5">SMOKIO ft. IRAJ · 2016</p>
                                        </div>

                                        {/* seek bar */}
                                        <div>
                                            <div className="relative w-full h-[2px] rounded-full bg-zinc-800">
                                                <div className="absolute left-0 top-0 h-full w-[28%] rounded-full bg-red-600" />
                                                <div className="absolute left-[28%] top-[-4px] h-2.5 w-2.5 rounded-full bg-red-600 border-2 border-zinc-950" />
                                            </div>
                                            <div className="flex justify-between font-mono text-[8px] text-zinc-700 mt-1">
                                                <span>1:03</span><span>3:42</span>
                                            </div>
                                        </div>

                                        {/* controls */}
                                        <div className="flex items-center gap-3">
                                            <button
                                                onClick={() => setVinylPlaying((v) => !v)}
                                                className="flex items-center gap-1.5 rounded-lg bg-red-600 hover:bg-red-500 px-3 py-1.5 transition-colors cursor-pointer"
                                            >
                                                {vinylPlaying ? (
                                                    <svg className="w-3 h-3 fill-white" viewBox="0 0 24 24"><path d="M6 4h4v16H6zm8 0h4v16h-4z" /></svg>
                                                ) : (
                                                    <svg className="w-3 h-3 fill-white" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                                                )}
                                                <span className="font-mono text-[8px] uppercase tracking-wider text-white">
                                                    {vinylPlaying ? "Pause" : "Play"}
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* QUOTE */}
                            <motion.div
                                ref={quoteRef}
                                initial={{ opacity: 0, x: 40 }}
                                animate={quoteInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
                                className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 p-6 flex flex-col justify-between"
                            >
                                {/* giant decorative quote mark */}
                                <motion.span
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={quoteInView ? { opacity: 1, scale: 1 } : {}}
                                    transition={{ delay: 0.3, duration: 0.5, ease: EASE }}
                                    className="absolute -top-4 -left-2 select-none font-black leading-none text-red-600/15"
                                    style={{ fontFamily: "Georgia, serif", fontSize: "10rem" }}
                                    aria-hidden
                                >
                                    &ldquo;
                                </motion.span>

                                {/* vinyl spinning in corner */}
                                <div
                                    className="absolute bottom-4 right-4 w-14 h-14 opacity-10"
                                    style={{ animation: "spinVinyl 8s linear infinite" }}
                                >
                                    <Image src="/vinyl.png" alt="" fill className="object-contain" />
                                </div>

                                <div className="relative z-10 flex flex-col gap-5 h-full justify-between">
                                    <p className="font-mono text-sm text-zinc-300 leading-7 italic">
                                        We represent the voice of the voiceless in the streets. Through music, we tell the stories
                                        that others try to ignore.
                                    </p>

                                    <div>
                                        <div className="h-px bg-linear-to-r from-red-600/50 to-transparent mb-3" />
                                        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-red-500">
                                            — SMOKIO
                                        </span>
                                    </div>
                                </div>
                            </motion.div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}