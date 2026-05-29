"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";

/* ─── keyframes ─────────────────────────────────────────── */
const KEYFRAMES = `
@keyframes blink {
  0%,100%{opacity:1}50%{opacity:0}
}
@keyframes grain {
  0%,100%{transform:translate(0,0)}10%{transform:translate(-2%,-3%)}
  20%{transform:translate(3%,2%)}30%{transform:translate(-1%,4%)}
  40%{transform:translate(4%,-1%)}50%{transform:translate(-3%,3%)}
  60%{transform:translate(2%,-4%)}70%{transform:translate(-4%,1%)}
  80%{transform:translate(1%,-2%)}90%{transform:translate(3%,4%)}
}
`;

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Tracks", href: "#tracks" },
    { label: "Shows", href: "#shows" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [active, setActive] = useState("Home");
    const [scrolled, setScrolled] = useState(false);

    const { scrollY } = useScroll();

    /* darken nav bg after scrolling */
    useEffect(() => {
        const unsub = scrollY.on("change", (v) => setScrolled(v > 40));
        return unsub;
    }, [scrollY]);

    /* close mobile menu on resize */
    useEffect(() => {
        const handle = () => { if (window.innerWidth >= 768) setMobileOpen(false); };
        window.addEventListener("resize", handle);
        return () => window.removeEventListener("resize", handle);
    }, []);

    /* active section tracking */
    useEffect(() => {
        const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
        const observers: IntersectionObserver[] = [];

        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;
            const obs = new IntersectionObserver(
                ([entry]) => { if (entry.isIntersecting) setActive(navLinks.find((l) => l.href === `#${id}`)?.label ?? "Home"); },
                { threshold: 0.35 }
            );
            obs.observe(el);
            observers.push(obs);
        });

        return () => observers.forEach((o) => o.disconnect());
    }, []);

    return (
        <>
            <style>{KEYFRAMES}</style>

            <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
                    className="pointer-events-auto w-full max-w-4xl"
                >
                    {/* ── PILL NAV ── */}
                    <div
                        className="relative flex items-center justify-between px-5 py-3 rounded-2xl border transition-all duration-500"
                        style={{
                            borderColor: scrolled ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.07)",
                            background: scrolled
                                ? "rgba(5,5,5,0.88)"
                                : "rgba(10,10,10,0.55)",
                            backdropFilter: "blur(20px)",
                            WebkitBackdropFilter: "blur(20px)",
                        }}
                    >
                        {/* grain texture */}
                        <div
                            className="pointer-events-none absolute inset-0 rounded-2xl opacity-[0.06] overflow-hidden"
                            style={{
                                backgroundImage:
                                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")",
                                backgroundSize: "150px 150px",
                                animation: "grain 0.4s steps(1) infinite",
                            }}
                        />

                        {/* ── LOGO ── */}
                        <a
                            href="#home"
                            className="relative flex items-center gap-2.5 select-none group"
                            onClick={() => setActive("Home")}
                        >
                            {/* live dot */}
                            <span className="relative flex h-2 w-2">
                                <span
                                    className="absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"
                                    style={{ animation: "blink 1.4s step-end infinite" }}
                                />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-600" />
                            </span>
                            <span
                                className="font-black uppercase text-white tracking-[0.06em] group-hover:text-red-500 transition-colors duration-200"
                                style={{
                                    fontFamily: "'Anton SC', sans-serif",
                                    fontSize: "1.2rem",
                                    letterSpacing: "0.08em",
                                }}
                            >
                                SMOKIO
                            </span>
                        </a>

                        {/* ── DESKTOP LINKS ── */}
                        <nav className="hidden md:flex items-center gap-1">
                            {navLinks.map((link) => {
                                const isActive = active === link.label;
                                return (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        onClick={() => setActive(link.label)}
                                        className="relative px-3 py-1.5 rounded-lg font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-200"
                                        style={{ color: isActive ? "#ffffff" : "rgba(113,113,122,1)" }}
                                    >
                                        {/* active pill bg */}
                                        {isActive && (
                                            <motion.span
                                                layoutId="nav-active"
                                                className="absolute inset-0 rounded-lg bg-white/[0.07] border border-white/9"
                                                transition={{ duration: 0.3, ease: EASE }}
                                            />
                                        )}
                                        <span className="relative z-10">{link.label}</span>

                                        {/* active red underline dot */}
                                        {isActive && (
                                            <motion.span
                                                layoutId="nav-dot"
                                                className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 w-3 rounded-full bg-red-600"
                                                transition={{ duration: 0.3, ease: EASE }}
                                            />
                                        )}
                                    </a>
                                );
                            })}
                        </nav>

                        {/* ── BOOK CTA (desktop) ── */}
                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setActive("Contact")}
                            className="hidden md:flex relative overflow-hidden items-center gap-2 rounded-xl bg-red-600 px-4 py-2 cursor-pointer"
                        >
                            <motion.span
                                initial={{ x: "-100%", opacity: 0 }}
                                whileHover={{ x: "200%", opacity: 0.2 }}
                                transition={{ duration: 0.4 }}
                                className="absolute inset-0 bg-linear-to-r from-transparent via-white to-transparent skew-x-12"
                            />
                            <span
                                className="relative font-black uppercase text-white tracking-[0.12em]"
                                style={{ fontFamily: "'Anton SC', sans-serif", fontSize: "0.72rem" }}
                            >
                                Book Now
                            </span>
                        </motion.a>

                        {/* ── HAMBURGER (mobile) ── */}
                        <button
                            onClick={() => setMobileOpen((v) => !v)}
                            className="md:hidden flex flex-col gap-[5px] p-2 rounded-lg border border-white/8 cursor-pointer"
                            aria-label="Toggle menu"
                        >
                            <motion.span
                                animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                                transition={{ duration: 0.25 }}
                                className="block h-px w-5 bg-white origin-center"
                            />
                            <motion.span
                                animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                                transition={{ duration: 0.2 }}
                                className="block h-px w-5 bg-white"
                            />
                            <motion.span
                                animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                                transition={{ duration: 0.25 }}
                                className="block h-px w-5 bg-white origin-center"
                            />
                        </button>
                    </div>

                    {/* ── MOBILE DROPDOWN ── */}
                    <AnimatePresence>
                        {mobileOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                                transition={{ duration: 0.25, ease: EASE }}
                                className="mt-2 overflow-hidden rounded-2xl border border-white/8 bg-zinc-950/95 backdrop-blur-xl"
                            >
                                {navLinks.map((link, i) => {
                                    const isActive = active === link.label;
                                    return (
                                        <motion.a
                                            key={link.label}
                                            href={link.href}
                                            initial={{ opacity: 0, x: -12 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.04, duration: 0.25, ease: EASE }}
                                            onClick={() => { setActive(link.label); setMobileOpen(false); }}
                                            className="flex items-center justify-between px-6 py-4 border-b border-white/5 last:border-0 cursor-pointer group"
                                        >
                                            <div className="flex items-center gap-3">
                                                {isActive && (
                                                    <span className="h-1.5 w-1.5 rounded-full bg-red-600" style={{ animation: "blink 1.2s step-end infinite" }} />
                                                )}
                                                <span
                                                    className="font-mono text-[10px] uppercase tracking-[0.3em]"
                                                    style={{ color: isActive ? "#fff" : "rgba(113,113,122,1)" }}
                                                >
                                                    {String(i + 1).padStart(2, "0")} — {link.label}
                                                </span>
                                            </div>
                                            <span
                                                className="font-mono text-[10px] text-zinc-700 group-hover:text-red-600 transition-colors"
                                            >
                                                →
                                            </span>
                                        </motion.a>
                                    );
                                })}

                                {/* book cta inside mobile */}
                                <div className="p-4">
                                    <a
                                        href="#contact"
                                        onClick={() => { setActive("Contact"); setMobileOpen(false); }}
                                        className="flex items-center justify-center gap-2 w-full rounded-xl bg-red-600 py-3 cursor-pointer"
                                    >
                                        <span
                                            className="font-black uppercase text-white tracking-[0.12em]"
                                            style={{ fontFamily: "'Anton SC', sans-serif", fontSize: "0.8rem" }}
                                        >
                                            Book Now
                                        </span>
                                    </a>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </header>
        </>
    );
}