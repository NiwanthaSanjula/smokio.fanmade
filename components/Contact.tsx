"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from "framer-motion";

/* ─── animation variants ─────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const glitchKeyframes = `
@keyframes glitch {
  0%   { clip-path: inset(40% 0 61% 0); transform: translate(-4px, 0); }
  20%  { clip-path: inset(92% 0 1%  0); transform: translate(4px,  0); }
  40%  { clip-path: inset(43% 0 1%  0); transform: translate(0,    0); }
  60%  { clip-path: inset(25% 0 58% 0); transform: translate(4px,  0); }
  80%  { clip-path: inset(54% 0 7%  0); transform: translate(-4px, 0); }
  100% { clip-path: inset(58% 0 43% 0); transform: translate(0,    0); }
}
@keyframes scanline {
  0%   { background-position: 0 0; }
  100% { background-position: 0 100%; }
}
@keyframes blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
}
@keyframes ticker {
  0%   { transform: translateX(0%); }
  100% { transform: translateX(-50%); }
}
`;

/* ─── social links data ───────────────────────────────── */
const socials = [
  {
    label: "SPOTIFY",
    color: "#1DB954",
    img: "/spotify.png",
  },
  {
    label: "YOUTUBE",
    color: "#FF0000",
    img: "/youtube.png",
  },
  {
    label: "APPLE",
    color: "#FC3C44",
    img: "/apple-music.png",
  },
  {
    label: "FACEBOOK",
    color: "#1877F2",
    img: "/facebook.png",
  },
  {
    label: "INSTAGRAM",
    color: "#E1306C",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "TIKTOK",
    color: "#ffffff",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
      </svg>
    ),
  },
];

/* ─── tilting card wrapper ────────────────────────────── */
function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-80, 80], [6, -6]);
  const rotateY = useTransform(x, [-80, 80], [-6, 6]);

  const handleMouse = (e: React.MouseEvent) => {
    const rect = ref.current!.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── main component ──────────────────────────────────── */
export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "Concert/Festival",
    date: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus("error");
      return;
    }
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", phone: "", eventType: "Concert/Festival", date: "", message: "" });
    }, 1800);
  };

  /* shared input class */
  const inputCls = (field: string) =>
    `w-full bg-transparent border-b-2 ${focused === field ? "border-red-500" : "border-zinc-700"
    } pt-2 pb-2 px-0 text-white placeholder-zinc-600 focus:outline-none transition-colors duration-300 text-sm font-mono`;

  const tickerText = "BOOK NOW • SMOKIO • COLOMBO • HIP-HOP • LIVE SHOWS • COLLABS • PRESS • ";

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-black py-24"
    >
      {/* inject keyframes */}
      <style>{glitchKeyframes}</style>

      {/* ── Scanline overlay ── */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.15) 2px, rgba(255,255,255,0.15) 4px)",
          backgroundSize: "100% 4px",
          animation: "scanline 8s linear infinite",
        }}
      />

      {/* ── Big dim BG letters ── */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
        aria-hidden
      >
        <span
          className="text-[22vw] font-black uppercase leading-none text-white/2.5 tracking-tighter"
          style={{ fontFamily: "'Anton SC', sans-serif" }}
        >
          BOOK
        </span>
      </div>

      {/* ── Radial glows ── */}
      <div className="pointer-events-none absolute -left-60 top-1/4 h-[600px] w-[600px] rounded-full bg-red-600/8 blur-[160px]" />
      <div className="pointer-events-none absolute -right-60 bottom-1/4 h-[600px] w-[600px] rounded-full bg-purple-800/6 blur-[160px]" />

      {/* ── Diagonal accent line ── */}
      <div
        className="pointer-events-none absolute top-0 left-0 h-full w-px bg-linear-to-b from-transparent via-red-600/30 to-transparent"
        style={{ left: "12%" }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 md:px-8">

        {/* ── SECTION HEADER ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-3"
        >
          {/* overline */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex items-center gap-3"
          >
            <span className="h-px w-10 bg-red-600" />
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-red-500">
              Management & Bookings
            </span>
          </motion.div>

          {/* headline with glitch effect */}
          <motion.div
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative w-fit"
          >
            <h2
              className="relative font-black uppercase leading-none text-white"
              style={{
                fontFamily: "'Anton SC', sans-serif",
                fontSize: "clamp(2.8rem, 7vw, 6rem)",
                letterSpacing: "-0.02em",
              }}
            >
              LET&apos;S{" "}
              <span className="relative inline-block text-red-600">
                CONNECT
                {/* glitch layers */}
                <span
                  aria-hidden
                  className="absolute inset-0 text-cyan-400"
                  style={{ animation: "glitch 3s infinite linear alternate-reverse", opacity: 0.6 }}
                >
                  CONNECT
                </span>
                <span
                  aria-hidden
                  className="absolute inset-0 text-red-300"
                  style={{ animation: "glitch 2s infinite linear alternate", opacity: 0.4 }}
                >
                  CONNECT
                </span>
              </span>
            </h2>
          </motion.div>

          {/* sub */}
          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="max-w-lg font-mono text-xs leading-relaxed text-zinc-500"
          >
            Hit up the management for show bookings, collabs, press, or any
            creative inquiry. We respond within 48 hrs.
          </motion.p>
        </motion.div>

        {/* ── TICKER ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="overflow-hidden border-y border-zinc-800 py-2"
        >
          <div
            className="flex whitespace-nowrap"
            style={{ animation: "ticker 18s linear infinite" }}
          >
            {[tickerText, tickerText].map((t, i) => (
              <span
                key={i}
                className="font-mono text-[10px] tracking-[0.25em] text-zinc-600 uppercase"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ── MAIN GRID ── */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">

          {/* ─── LEFT COLUMN ─── */}
          <div className="flex flex-col gap-5 lg:col-span-4">

            {/* Contact card */}
            <TiltCard className="flex-1">
              <motion.div
                custom={3}
                variants={fadeUp}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="relative h-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-7"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* corner accent */}
                <div className="absolute right-0 top-0 h-16 w-16">
                  <div className="absolute right-0 top-0 h-full w-full border-r-2 border-t-2 border-red-600/60 rounded-tr-2xl" />
                </div>

                {/* label */}
                <div className="mb-6 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-red-600" style={{ animation: "blink 1.5s step-end infinite" }} />
                  <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-red-500">
                    Management Line
                  </span>
                </div>

                <div className="flex flex-col gap-6">
                  {[
                    { label: "Email", value: "bookings@smokiomusic.com", href: "mailto:bookings@smokiomusic.com" },
                    { label: "Phone", value: "+94 77 123 4567", href: "tel:+94771234567" },
                    { label: "Based In", value: "Colombo, Sri Lanka", isLink: false },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + i * 0.08 }}
                      className="group"
                    >
                      <span className="block font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-600 mb-1">
                        {item.label}
                      </span>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="font-mono text-sm text-zinc-300 transition-colors hover:text-red-500 break-all"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="font-mono text-sm text-zinc-200">{item.value}</span>
                      )}
                      {/* underline */}
                      <div className="mt-2 h-px bg-zinc-800 relative overflow-hidden">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={isInView ? { scaleX: 1 } : {}}
                          transition={{ delay: 0.6 + i * 0.08, duration: 0.4 }}
                          className="absolute inset-0 origin-left bg-linear-to-r from-red-600/50 to-transparent"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </TiltCard>

            {/* Social grid */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6"
            >
              <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-600">
                Follow & Stream
              </p>
              <div className="grid grid-cols-3 gap-3">
                {socials.map((s, i) => (
                  <motion.a
                    key={s.label}
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.6 + i * 0.07 }}
                    whileHover={{ scale: 1.08, borderColor: s.color }}
                    whileTap={{ scale: 0.95 }}
                    className="group flex flex-col items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 py-3 px-2 transition-all duration-200"
                    style={{ "--hcolor": s.color } as React.CSSProperties}
                  >
                    <div className="relative flex items-center justify-center" style={{ color: s.color }}>
                      {s.img ? (
                        <Image src={s.img} alt={s.label} width={24} height={24} className="object-contain opacity-70 group-hover:opacity-100 transition-opacity" />
                      ) : (
                        <span className="opacity-70 group-hover:opacity-100 transition-opacity">{s.svg}</span>
                      )}
                    </div>
                    <span className="font-mono text-[8px] uppercase tracking-wider text-zinc-600 group-hover:text-zinc-400 transition-colors">
                      {s.label}
                    </span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ─── RIGHT COLUMN: FORM ─── */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:col-span-8"
          >
            <div className="relative h-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-8 md:p-10">

              {/* ── decorative number watermark ── */}
              <span
                className="pointer-events-none absolute right-6 top-4 select-none text-[8rem] font-black leading-none text-zinc-900"
                style={{ fontFamily: "'Anton SC', sans-serif" }}
                aria-hidden
              >
                01
              </span>

              {/* form heading */}
              <div className="relative mb-8 flex items-end justify-between gap-4">
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-600 mb-2">
                    Booking Request
                  </span>
                  <h3
                    className="text-2xl font-black uppercase text-white leading-none"
                    style={{ fontFamily: "'Anton SC', sans-serif", letterSpacing: "0.04em" }}
                  >
                    Send Inquiry
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 rounded-full border border-red-600/30 bg-red-600/10 px-3 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-600" style={{ animation: "blink 1.2s step-end infinite" }} />
                  <span className="font-mono text-[9px] uppercase tracking-widest text-red-500">Live</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-8">

                {/* row 1 */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {/* Name */}
                  <div className="flex flex-col gap-1">
                    <label className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-600">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocused("name")}
                      onBlur={() => setFocused(null)}
                      placeholder="Your name"
                      className={inputCls("name")}
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1">
                    <label className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-600">
                      Email <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocused("email")}
                      onBlur={() => setFocused(null)}
                      placeholder="you@example.com"
                      className={inputCls("email")}
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-1">
                    <label className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-600">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onFocus={() => setFocused("phone")}
                      onBlur={() => setFocused(null)}
                      placeholder="+94 77 000 0000"
                      className={inputCls("phone")}
                    />
                  </div>

                  {/* Event type */}
                  <div className="flex flex-col gap-1">
                    <label className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-600">
                      Inquiry Type
                    </label>
                    <select
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      onFocus={() => setFocused("eventType")}
                      onBlur={() => setFocused(null)}
                      className={`${inputCls("eventType")} cursor-pointer [&>option]:bg-zinc-950 [&>option]:text-white`}
                    >
                      <option value="Concert/Festival">Concert / Festival</option>
                      <option value="Club Show">Club Show</option>
                      <option value="Private Event">Private Event / Wedding</option>
                      <option value="Corporate Event">Corporate Event</option>
                      <option value="Collaboration/Media">Collaboration / Press</option>
                    </select>
                  </div>
                </div>

                {/* Date */}
                <div className="flex flex-col gap-1">
                  <label className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-600">
                    Target Event Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    onFocus={() => setFocused("date")}
                    onBlur={() => setFocused(null)}
                    className={inputCls("date")}
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1">
                  <label className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-600">
                    Event / Collab Details <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    rows={4}
                    placeholder="Venue, date, budget, vibe — give us the rundown..."
                    className={`${inputCls("message")} resize-none`}
                  />
                </div>

                {/* ── SUBMIT ── */}
                <div className="flex flex-col gap-3">
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    className="relative w-full overflow-hidden rounded-lg bg-red-600 py-4 font-black uppercase tracking-[0.2em] text-white disabled:cursor-not-allowed disabled:opacity-50"
                    style={{ fontFamily: "'Anton SC', sans-serif", fontSize: "0.95rem" }}
                  >
                    {/* shimmer */}
                    <motion.span
                      initial={{ x: "-100%", opacity: 0 }}
                      whileHover={{ x: "200%", opacity: 0.2 }}
                      transition={{ duration: 0.5 }}
                      className="absolute inset-0 bg-linear-to-r from-transparent via-white to-transparent skew-x-12"
                    />

                    <AnimatePresence mode="wait">
                      {isSubmitting ? (
                        <motion.span
                          key="submitting"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="flex items-center justify-center gap-2"
                        >
                          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending...
                        </motion.span>
                      ) : (
                        <motion.span
                          key="idle"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                        >
                          Submit Inquiry →
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>

                  {/* toast messages */}
                  <AnimatePresence>
                    {submitStatus === "success" && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.97 }}
                        className="flex items-center gap-3 rounded-lg border border-green-500/20 bg-green-500/8 px-4 py-3"
                      >
                        <span className="text-green-400 text-lg">✓</span>
                        <span className="font-mono text-xs text-green-400">
                          Inquiry received. Management will be in touch within 48 hrs.
                        </span>
                      </motion.div>
                    )}
                    {submitStatus === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.97 }}
                        className="flex items-center gap-3 rounded-lg border border-red-500/20 bg-red-500/8 px-4 py-3"
                      >
                        <span className="text-red-400 text-lg">✗</span>
                        <span className="font-mono text-xs text-red-400">
                          Fill in all required (*) fields before submitting.
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}