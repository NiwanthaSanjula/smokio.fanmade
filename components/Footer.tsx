"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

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
@keyframes ticker {
  0%{transform:translateX(0)}100%{transform:translateX(-50%)}
}
@keyframes spinVinyl {
  from{transform:rotate(0deg)}to{transform:rotate(360deg)}
}
@keyframes rgbBlip {
  0%,88%,100%{text-shadow:none}
  90%{text-shadow:-2px 0 #ff0040,2px 0 #00eaff}
  92%{text-shadow:2px 0 #ff0040,-2px 0 #00eaff}
  94%{text-shadow:none}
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

const socials = [
  {
    label: "Spotify",
    href: "https://open.spotify.com",
    color: "#1DB954",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    color: "#FF0000",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "Apple Music",
    href: "https://music.apple.com",
    color: "#FC3C44",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M23.994 6.124a9.23 9.23 0 0 0-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 0 0-1.877-.726 10.496 10.496 0 0 0-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026C4.786.07 4.043.15 3.34.428 2.004.958 1.04 1.88.475 3.208c-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.802.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03c.525 0 1.048-.034 1.57-.1.823-.106 1.597-.35 2.296-.81 1.268-.834 2.002-2.01 2.24-3.485.048-.292.065-.588.08-.882.013-.24.016-.48.017-.72V7.391c-.002-.424-.013-.848-.04-1.267zm-6.498 4.329c-.005.135-.04.264-.086.39-.12.325-.348.566-.643.74-.233.138-.487.194-.754.178a1.466 1.466 0 0 1-.547-.14 11.98 11.98 0 0 0-2.455-.82 3.21 3.21 0 0 0-.508-.065c-.348-.014-.647.082-.882.348-.156.178-.234.395-.25.628-.013.193.022.376.1.553.108.242.284.424.51.553.28.158.575.29.875.403.688.262 1.368.543 2.01.913.55.32.995.756 1.252 1.356.152.35.205.72.19 1.1a2.924 2.924 0 0 1-.337 1.266 2.87 2.87 0 0 1-1.107 1.087c-.46.256-.958.39-1.48.42-.286.016-.572.014-.858-.003a9.3 9.3 0 0 1-2.4-.495 2.55 2.55 0 0 1-.498-.233.602.602 0 0 1-.255-.54c.013-.3.02-.602.03-.902l.025-.875c.004-.138.03-.272.065-.405.1-.38.362-.588.75-.594.148-.003.29.033.427.09.384.16.77.313 1.162.455.56.202 1.135.347 1.73.386.26.017.52.01.77-.064.34-.1.54-.316.588-.665.044-.322-.087-.566-.346-.75-.24-.17-.508-.29-.777-.405-.557-.232-1.12-.453-1.66-.716-.512-.248-.99-.544-1.39-.953a2.76 2.76 0 0 1-.686-1.388 3.795 3.795 0 0 1-.038-.95 2.96 2.96 0 0 1 .537-1.523 3.018 3.018 0 0 1 1.5-1.07c.4-.127.81-.17 1.225-.154.417.017.825.087 1.228.2.42.118.835.254 1.248.395.14.047.277.1.41.16.26.116.384.32.378.6z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    color: "#1877F2",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    color: "#E1306C",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
];

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(footerRef, { once: true, margin: "-40px" });
  const currentYear = new Date().getFullYear();

  const tickerText = "SMOKIO • PEOPLES RAPPER • COLOMBO • HIP-HOP • SRI LANKA • THE STREETS • BARS • LIVE • ";

  return (
    <footer ref={footerRef} className="relative w-full overflow-hidden bg-black">
      <style>{KEYFRAMES}</style>

      {/* ── GRAIN ── */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.1]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "180px 180px",
          animation: "grain 0.4s steps(1) infinite",
        }}
      />

      {/* ── AMBIENT GLOW ── */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-red-600/5 blur-[120px] z-0" />

      {/* ── TOP RED DIVIDER ── */}
      <div className="relative z-10">
        <div className="h-px w-full bg-linear-to-r from-transparent via-red-600/40 to-transparent" />
      </div>

      {/* ── TICKER ── */}
      <div className="relative z-10 overflow-hidden border-b border-zinc-900 py-2">
        <div
          className="flex whitespace-nowrap"
          style={{ animation: "ticker 20s linear infinite" }}
        >
          {[tickerText, tickerText].map((t, i) => (
            <span
              key={i}
              className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-800"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ── MAIN FOOTER BODY ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 py-14 flex flex-col gap-12">

        {/* ── TOP ROW: Logo + Nav + Socials ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 items-start">

          {/* LOGO BLOCK */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-col gap-4"
          >
            {/* wordmark */}
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span
                  className="absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"
                  style={{ animation: "blink 1.4s step-end infinite" }}
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-600" />
              </span>
              <span
                className="font-black uppercase text-white leading-none"
                style={{
                  fontFamily: "'Anton SC', sans-serif",
                  fontSize: "2rem",
                  letterSpacing: "0.06em",
                  animation: "rgbBlip 9s ease-in-out infinite",
                }}
              >
                SMOKIO
              </span>
            </div>

            {/* tagline */}
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600 leading-relaxed max-w-[200px]">
              The Peoples Rapper.<br />
              Colombo, Sri Lanka.
            </p>

            {/* live badge */}
            <div className="flex items-center gap-2 w-fit rounded-full border border-red-600/25 bg-red-600/[0.07] px-3 py-1">
              <span
                className="h-1.5 w-1.5 rounded-full bg-red-600"
                style={{ animation: "blink 1.2s step-end infinite" }}
              />
              <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-red-400">
                Live & Booking
              </span>
            </div>
          </motion.div>

          {/* NAV LINKS */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className="flex flex-col gap-3"
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-zinc-600 mb-1 flex items-center gap-2">
              <span className="h-px w-6 bg-red-600/60" />
              Navigate
            </span>
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.05, duration: 0.4, ease: EASE }}
                className="group flex items-center gap-2 w-fit"
              >
                <span className="h-px w-0 group-hover:w-4 bg-red-600 transition-all duration-300" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 group-hover:text-white transition-colors duration-200">
                  {link.label}
                </span>
              </motion.a>
            ))}
          </motion.div>

          {/* SOCIALS + CONTACT */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
            className="flex flex-col gap-5"
          >
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-zinc-600 flex items-center gap-2">
                <span className="h-px w-6 bg-red-600/60" />
                Stream & Follow
              </span>
              <div className="flex flex-wrap gap-2">
                {socials.map((s, i) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.06, duration: 0.35, ease: EASE }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 transition-all duration-200"
                    style={{ color: "rgba(113,113,122,1)" }}
                    title={s.label}
                  >
                    <motion.div
                      className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ boxShadow: `0 0 14px ${s.color}40`, borderColor: `${s.color}40` }}
                    />
                    <span
                      className="relative z-10 transition-colors duration-200"
                      style={{ color: "rgba(113,113,122,1)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = s.color)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(113,113,122,1)")}
                    >
                      {s.icon}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* contact line */}
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-zinc-600 flex items-center gap-2">
                <span className="h-px w-6 bg-red-600/60" />
                Management
              </span>
              <a
                href="mailto:bookings@smokiomusic.com"
                className="font-mono text-[10px] text-zinc-500 hover:text-red-500 transition-colors duration-200 tracking-wide"
              >
                bookings@smokiomusic.com
              </a>
            </div>
          </motion.div>
        </div>

        {/* ── DIVIDER ── */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
          className="h-px origin-left bg-linear-to-r from-red-600/40 via-zinc-800 to-transparent"
        />

        {/* ── BOTTOM ROW ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          {/* copyright */}
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-700 text-center md:text-left">
            © {currentYear}{" "}
            <span className="text-zinc-500">SMOKIO</span>.{" "}
            All rights reserved.
          </p>

          {/* est + genre */}
          <div className="flex items-center gap-4">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-800">
              Hip-Hop / Rap
            </span>
            <span className="h-1 w-1 rounded-full bg-zinc-800" />
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-800">
              Est. 2019
            </span>
            <span className="h-1 w-1 rounded-full bg-zinc-800" />
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-800">
              Colombo, LK
            </span>
          </div>

          {/* made with */}
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-700 flex items-center gap-1.5">
            Made for the streets
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-red-600"
              style={{ animation: "blink 1.4s step-end infinite" }}
            />
          </p>
        </motion.div>
      </div>
    </footer>
  );
}