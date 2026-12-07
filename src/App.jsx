import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  ChevronDown,
  Download,
  FlaskConical,
  Mail,
  MapPin,
  Moon,
  Plane,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import JourneyMap from "./components/JourneyMap";
import SkillSpreadCanvas from "./components/SkillSpreadCanvas";
import {
  certifications,
  contactLinks,
  heroStats,
  journeyStops,
  projects,
  skillCategories,
} from "./data/portfolioData";
import "./index.css";

function SectionEyebrow({ number, label, forceDark = false }) {
  return (
    <div className="inline-flex items-center gap-3 mb-4">
      <span
        className={`font-mono text-[11px] tracking-[0.22em] uppercase ${
          forceDark
            ? "text-bronze-300"
            : "text-bronze-600 dark:text-bronze-300"
        }`}
      >
        {number}
      </span>
      <span
        className={`w-8 h-px ${
          forceDark
            ? "bg-espresso-700"
            : "bg-sand-300 dark:bg-espresso-700"
        }`}
      />
      <span
        className={`font-mono text-[11px] tracking-[0.22em] uppercase ${
          forceDark
            ? "text-sand-400"
            : "text-sand-600 dark:text-sand-400"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

function TypeIcon({ type }) {
  if (type === "Education") return <BookOpen className="w-3.5 h-3.5" />;
  if (type === "Research") return <FlaskConical className="w-3.5 h-3.5" />;
  return <Briefcase className="w-3.5 h-3.5" />;
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("portfolio-theme") === "dark";
    }
    return false;
  });
  const [activeStopIndex, setActiveStopIndex] = useState(0);
  const [expandedStopId, setExpandedStopId] = useState("atos");
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [expandedProject, setExpandedProject] = useState("rec-engine");

  const stopRefs = useRef([]);
  const isManualJump = useRef(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("portfolio-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("portfolio-theme", "light");
    }
  }, [darkMode]);

  // Update active map stop smoothly while scrolling through the journey timeline
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualJump.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-index"));
            if (!Number.isNaN(idx)) {
              setActiveStopIndex(idx);
            }
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );

    stopRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const jumpToStop = (idx) => {
    setActiveStopIndex(idx);
    setExpandedStopId(journeyStops[idx].id);
    isManualJump.current = true;
    const el = stopRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setTimeout(() => {
      isManualJump.current = false;
    }, 750);
  };

  const matchingStopIds = selectedSkill
    ? journeyStops
        .filter((s) =>
          s.skills.some(
            (sk) => sk.toLowerCase() === selectedSkill.toLowerCase()
          )
        )
        .map((s) => s.id)
    : [];

  const filteredProjects = selectedSkill
    ? projects.filter((p) =>
        p.stack.some(
          (sk) => sk.toLowerCase() === selectedSkill.toLowerCase()
        )
      )
    : projects;

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-espresso-950 text-espresso-950 dark:text-cream-100 font-sans overflow-x-clip transition-colors duration-300">
      {/* Top Reading Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-bronze-500 origin-left z-50"
      />

      {/* Minimal Editorial Navbar */}
      <nav className="sticky top-0 z-40 backdrop-blur-md bg-cream-100/85 dark:bg-espresso-950/85 border-b border-cream-300/70 dark:border-espresso-800 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#top"
            className="font-serif text-xl font-semibold tracking-tight text-espresso-950 dark:text-cream-50"
          >
            Harish Sharma<span className="text-bronze-500">.</span>
          </a>

          <div className="hidden md:flex items-center gap-8 font-mono text-xs tracking-wider uppercase text-sand-600 dark:text-sand-400">
            <a
              href="#journey"
              className="hover:text-espresso-950 dark:hover:text-cream-50 transition-colors"
            >
              Journey
            </a>
            <a
              href="#stack"
              className="hover:text-espresso-950 dark:hover:text-cream-50 transition-colors"
            >
              Stack
            </a>
            <a
              href="#work"
              className="hover:text-espresso-950 dark:hover:text-cream-50 transition-colors"
            >
              Work &amp; Thesis
            </a>
            <a
              href="#contact"
              className="hover:text-espresso-950 dark:hover:text-cream-50 transition-colors"
            >
              Contact
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              title={darkMode ? "Warm Cream Mode" : "Espresso Night Mode"}
              className="w-9 h-9 rounded-full border border-cream-300 dark:border-espresso-700 bg-cream-50 dark:bg-espresso-900 hover:border-bronze-400 flex items-center justify-center text-espresso-900 dark:text-bronze-300 transition-colors"
            >
              {darkMode ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <a
              href={`${import.meta.env.BASE_URL}Harish_Sharma_CV.pdf`}
              download
              className="inline-flex items-center gap-2 bg-espresso-950 dark:bg-bronze-500 hover:bg-espresso-800 dark:hover:bg-bronze-400 text-cream-100 dark:text-espresso-950 font-mono text-xs font-medium tracking-wider uppercase px-4 py-2 rounded-full transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-bronze-300 dark:text-espresso-950" />
              CV
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header
        id="top"
        className="relative bg-cream-100 dark:bg-espresso-950 bg-editorial-grid dark:bg-dark-grid pt-16 pb-20 md:pt-24 md:pb-28 px-6 transition-colors duration-300"
      >
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 bg-cream-50 dark:bg-espresso-900 border border-cream-300 dark:border-espresso-800 rounded-full px-4 py-1.5 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-bronze-500 animate-pulse" />
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-espresso-800 dark:text-sand-300">
                Koblenz, Germany · Open to Relocate
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="font-serif font-semibold text-5xl sm:text-6xl md:text-7xl leading-[1.03] tracking-tight text-espresso-950 dark:text-cream-50 mb-6"
            >
              Turning complex data into decisions teams{" "}
              <span className="italic text-bronze-600 dark:text-bronze-300 font-normal">
                actually trust.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="text-base sm:text-lg text-espresso-700 dark:text-sand-300 max-w-xl leading-relaxed mb-9"
            >
              Data &amp; BI Analyst with{" "}
              <b className="text-espresso-950 dark:text-cream-50">3.5+ years</b>{" "}
              of experience across India and Germany — building Power BI
              frameworks, SQL data models, ML recommendation systems, and
              AI-assisted analytics.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <a
                href="#journey"
                className="inline-flex items-center gap-2.5 bg-espresso-950 dark:bg-bronze-500 hover:bg-espresso-800 dark:hover:bg-bronze-400 text-cream-50 dark:text-espresso-950 font-medium px-6 py-3.5 rounded-full shadow-lg shadow-espresso-950/10 transition-all"
              >
                Explore the Journey
                <ArrowDownRight className="w-4 h-4 text-bronze-300 dark:text-espresso-950" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 bg-cream-50 dark:bg-espresso-900 hover:bg-cream-200/70 dark:hover:bg-espresso-800 border border-sand-300 dark:border-espresso-700 text-espresso-950 dark:text-cream-100 font-medium px-6 py-3.5 rounded-full transition-colors"
              >
                Selected Work
              </a>
            </motion.div>

            <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-sand-600 dark:text-sand-400">
              <a
                href="mailto:harishrsharma1405@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-bronze-600 dark:hover:text-bronze-300 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                harishrsharma1405@gmail.com
              </a>
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-bronze-600 dark:hover:text-bronze-300 transition-colors"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-bronze-500 dark:text-bronze-300" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right Editorial Journey & Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="group bg-espresso-950 dark:bg-espresso-900 text-cream-100 rounded-3xl p-7 border border-espresso-800 shadow-2xl relative overflow-hidden">
              {/* Editorial Portrait Header */}
              <div className="flex items-center gap-4 pb-6 mb-6 border-b border-espresso-800">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-bronze-500/50 shrink-0 bg-espresso-900">
                  <img
                    src={`${import.meta.env.BASE_URL}graduation-koblenz.jpg`}
                    alt="Harish Sharma — MSc Graduation, University of Koblenz"
                    className="w-full h-full object-cover object-[50%_20%] editorial-photo group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-serif text-2xl font-semibold text-cream-50 leading-tight">
                    Harish Sharma
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-bronze-300 mt-1">
                    Data &amp; BI Analyst · MSc Koblenz
                  </p>
                </div>
                <Plane className="w-4 h-4 text-bronze-400 ml-auto shrink-0" />
              </div>

              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4 border-b border-espresso-800 pb-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-sand-500">
                      Origin · India (2015 — 2021)
                    </p>
                    <p className="font-serif text-2xl text-cream-50 mt-0.5">
                      Navi Mumbai · Airoli · Thane
                    </p>
                    <p className="text-xs text-sand-400 mt-1">
                      LTCE (7.75/10) · Atos · Ugam Solutions · Coldmail
                    </p>
                  </div>
                </div>

                {/* Animated connector arc */}
                <div className="flex items-center gap-3 py-1">
                  <span className="w-2 h-2 rounded-full bg-bronze-500" />
                  <div className="flex-1 h-px bg-gradient-to-r from-bronze-500 via-bronze-300 to-cream-100/40" />
                  <span className="font-mono text-[10px] text-bronze-300">
                    6,550 km
                  </span>
                  <div className="flex-1 h-px bg-gradient-to-r from-cream-100/40 via-bronze-300 to-bronze-500" />
                  <span className="w-2 h-2 rounded-full bg-bronze-300" />
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-sand-500">
                    Current Chapter · Germany (2022 — 2026)
                  </p>
                  <p className="font-serif text-2xl text-cream-50 mt-0.5">
                    Koblenz · Bretten · Hahn
                  </p>
                  <p className="text-xs text-sand-400 mt-1">
                    MSc Data Science · SEEBURGER AI · Hangar901 · MSc Thesis
                  </p>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-espresso-800 flex items-center justify-between font-mono text-[11px] text-sand-400">
                <span>English (C2) · German (B1)</span>
                <a
                  href="#journey"
                  className="text-bronze-300 hover:text-cream-50 inline-flex items-center gap-1 transition-colors"
                >
                  Open Atlas <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* DARK ESPRESSO IMPACT STRIP */}
      <section className="bg-espresso-950 dark:bg-espresso-900 text-cream-100 border-y border-espresso-800 py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {heroStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="border-l border-espresso-800 pl-5"
            >
              <div className="font-serif text-4xl sm:text-5xl font-semibold text-bronze-300 leading-none mb-2">
                {stat.value}
              </div>
              <p className="text-xs sm:text-sm text-sand-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE CAREER JOURNEY + STICKY MAP */}
      <section
        id="journey"
        className="py-24 px-6 bg-cream-100 dark:bg-espresso-950 transition-colors duration-300"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <SectionEyebrow number="01" label="Interactive Career Journey" />
              <h2 className="font-serif font-semibold text-4xl sm:text-5xl leading-tight text-espresso-950 dark:text-cream-50">
                From Navi Mumbai to{" "}
                <span className="italic text-bronze-600 dark:text-bronze-300 font-normal">
                  Koblenz.
                </span>
              </h2>
            </div>
            <p className="text-sm text-sand-600 dark:text-sand-400 max-w-md leading-relaxed">
              Scroll or click any milestone to trace my route on the map and
              expand its live <b>Skill Signal Spread</b> to see how each tool
              was applied.
            </p>
          </div>

          {/* Quick Chapter Scrubber Pills */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-10">
            {journeyStops.map((stop, idx) => {
              const isActive = idx === activeStopIndex;
              return (
                <button
                  key={stop.id}
                  onClick={() => jumpToStop(idx)}
                  className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-full font-mono text-[11px] transition-all border ${
                    isActive
                      ? "bg-espresso-950 dark:bg-bronze-500 text-cream-50 dark:text-espresso-950 border-espresso-950 dark:border-bronze-500 shadow-sm font-medium"
                      : "bg-cream-50 dark:bg-espresso-900 text-sand-600 dark:text-sand-400 border-cream-300 dark:border-espresso-800 hover:border-bronze-400 hover:text-espresso-950 dark:hover:text-cream-100"
                  }`}
                >
                  <span
                    className={
                      isActive
                        ? "text-bronze-300 dark:text-espresso-950"
                        : "text-sand-400 dark:text-sand-500"
                    }
                  >
                    {stop.chapter}
                  </span>
                  <span>{stop.shortLocation}</span>
                </button>
              );
            })}
          </div>

          {/* Split Layout: Sticky Map (Left) + Scrollable Chapters (Right) */}
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <JourneyMap
                stops={journeyStops}
                activeIndex={activeStopIndex}
                onSelectStop={jumpToStop}
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              {journeyStops.map((stop, idx) => {
                const isActive = idx === activeStopIndex;
                const isSpreadOpen = expandedStopId === stop.id;
                const isSkillMatch =
                  selectedSkill && matchingStopIds.includes(stop.id);

                return (
                  <motion.article
                    key={stop.id}
                    ref={(el) => (stopRefs.current[idx] = el)}
                    data-index={idx}
                    onClick={() => {
                      setActiveStopIndex(idx);
                      setExpandedStopId(isSpreadOpen ? null : stop.id);
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45 }}
                    className={`cursor-pointer rounded-3xl p-7 transition-all duration-300 border ${
                      isActive
                        ? "bg-cream-50 dark:bg-espresso-900 border-bronze-400 dark:border-bronze-500/70 shadow-xl shadow-espresso-950/5 dark:shadow-black/30"
                        : "bg-cream-50/60 dark:bg-espresso-900/50 border-cream-300/80 dark:border-espresso-800 hover:border-sand-400 dark:hover:border-espresso-700 opacity-85 hover:opacity-100"
                    } ${isSkillMatch ? "ring-2 ring-bronze-500/60" : ""}`}
                  >
                    {/* Flight Divider Banner when entering Germany */}
                    {stop.isFlightTransition && (
                      <div className="mb-5 -mt-1 inline-flex items-center gap-2 bg-espresso-950 dark:bg-espresso-800 text-bronze-300 font-mono text-[10px] tracking-[0.18em] uppercase px-3 py-1.5 rounded-full">
                        <Plane className="w-3 h-3" />
                        New Chapter · Relocated to Germany
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="inline-flex items-center gap-2 font-mono text-xs text-bronze-600 dark:text-bronze-300">
                        <span className="font-semibold">{stop.chapter}</span>
                        <span className="text-sand-400 dark:text-espresso-700">/</span>
                        <span>{stop.period}</span>
                      </div>

                      <div className="inline-flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-cream-200/80 dark:bg-espresso-800 text-espresso-800 dark:text-sand-300">
                          <TypeIcon type={stop.type} />
                          {stop.type}
                        </span>
                        {stop.badge && (
                          <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-espresso-950 dark:bg-bronze-500/20 text-bronze-300 border border-transparent dark:border-bronze-500/30">
                            {stop.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="font-serif font-semibold text-2xl sm:text-3xl text-espresso-950 dark:text-cream-50 leading-snug">
                      {stop.title}
                    </h3>
                    <p className="text-sm font-medium text-espresso-700 dark:text-sand-300 mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span>{stop.organization}</span>
                      <span className="text-sand-400 dark:text-espresso-700">·</span>
                      <span className="inline-flex items-center gap-1 text-sand-600 dark:text-sand-400 font-normal">
                        <MapPin className="w-3.5 h-3.5 text-bronze-500 dark:text-bronze-400" />
                        {stop.location}
                      </span>
                    </p>

                    <p className="text-sm text-espresso-700/90 dark:text-sand-300/90 mt-4 leading-relaxed">
                      {stop.summary}
                    </p>

                    {/* Wide Graduation Skyline Photo (Koblenz MSc Chapter) */}
                    {stop.featuredImage && (
                      <div
                        className="group mt-5 rounded-2xl overflow-hidden border border-cream-300 dark:border-espresso-700 bg-espresso-950"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="relative h-52 sm:h-60 overflow-hidden">
                          <img
                            src={`${import.meta.env.BASE_URL}${stop.featuredImage}`}
                            alt={stop.featuredCaption}
                            className="w-full h-full object-cover object-[50%_28%] editorial-photo group-hover:scale-[1.03]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/80 via-transparent to-transparent pointer-events-none" />
                          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-cream-100">
                              {stop.featuredCaption}
                            </span>
                            <span className="font-mono text-[9px] text-bronze-300 hidden sm:inline">
                              Hover for warmth
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Core Subjects Grid (for LTCE Engineering) */}
                    {stop.subjects && (
                      <div className="mt-4 p-4 rounded-2xl bg-cream-100 dark:bg-espresso-950/70 border border-cream-300/80 dark:border-espresso-800">
                        <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-sand-600 dark:text-sand-400 mb-2">
                          Key Engineering Subjects
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {stop.subjects.map((subj) => (
                            <span
                              key={subj}
                              className="font-mono text-xs px-2.5 py-1 rounded-lg bg-cream-50 dark:bg-espresso-900 border border-cream-300 dark:border-espresso-700 text-espresso-900 dark:text-cream-100"
                            >
                              {subj}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Highlights */}
                    <ul className="mt-4 space-y-2 text-sm text-espresso-800 dark:text-sand-300">
                      {stop.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-bronze-500 dark:bg-bronze-400 mt-2 shrink-0" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Skills + Pulse Spread Toggle */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-cream-200 dark:border-espresso-800">
                      <div className="flex flex-wrap gap-1.5">
                        {stop.skills.map((skill) => {
                          const activePill =
                            selectedSkill &&
                            selectedSkill.toLowerCase() === skill.toLowerCase();
                          return (
                            <button
                              key={skill}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedSkill(activePill ? null : skill);
                              }}
                              className={`font-mono text-[11px] px-2.5 py-1 rounded-md border transition-colors ${
                                activePill
                                  ? "bg-bronze-500 text-cream-50 dark:text-espresso-950 border-bronze-500 font-medium"
                                  : "bg-cream-100/80 dark:bg-espresso-950 text-espresso-800 dark:text-sand-300 border-cream-300 dark:border-espresso-800 hover:border-bronze-400"
                              }`}
                            >
                              {skill}
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveStopIndex(idx);
                          setExpandedStopId(isSpreadOpen ? null : stop.id);
                        }}
                        className={`inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-full border transition-colors ${
                          isSpreadOpen
                            ? "bg-espresso-950 dark:bg-bronze-500 text-bronze-300 dark:text-espresso-950 border-espresso-950 dark:border-bronze-500 font-medium"
                            : "bg-cream-100 dark:bg-espresso-950 text-espresso-800 dark:text-bronze-300 border-cream-300 dark:border-espresso-700 hover:border-bronze-400"
                        }`}
                      >
                        <Activity className="w-3 h-3" />
                        {isSpreadOpen ? "Hide Pulse" : "Skill Pulse"}
                        <ChevronDown
                          className={`w-3 h-3 transition-transform ${
                            isSpreadOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {/* Interactive Skill Spread + Heartbeat Canvas */}
                    <AnimatePresence initial={false}>
                      {isSpreadOpen && (
                        <SkillSpreadCanvas
                          hubLabel={stop.hubLabel}
                          skillNodes={stop.skillNodes}
                        />
                      )}
                    </AnimatePresence>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE STACK SECTION */}
      <section
        id="stack"
        className="py-24 px-6 bg-cream-200/60 dark:bg-espresso-900/60 border-y border-cream-300/80 dark:border-espresso-800 transition-colors duration-300"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <SectionEyebrow number="02" label="Interactive Toolkit" />
              <h2 className="font-serif font-semibold text-4xl sm:text-5xl text-espresso-950 dark:text-cream-50">
                The craft behind the{" "}
                <span className="italic text-bronze-600 dark:text-bronze-300 font-normal">
                  insights.
                </span>
              </h2>
            </div>

            {selectedSkill ? (
              <div className="inline-flex items-center gap-3 bg-espresso-950 dark:bg-bronze-500 text-cream-100 dark:text-espresso-950 px-4 py-2.5 rounded-full text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5 text-bronze-300 dark:text-espresso-950" />
                <span>
                  Filtering by <b>{selectedSkill}</b>
                </span>
                <button
                  onClick={() => setSelectedSkill(null)}
                  className="hover:opacity-75"
                  aria-label="Clear skill filter"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <p className="text-sm text-sand-600 dark:text-sand-400 max-w-sm">
                Click any skill tag to highlight where it was applied across my
                journey and projects.
              </p>
            )}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((cat, idx) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="bg-cream-50 dark:bg-espresso-950 rounded-3xl p-6 border border-cream-300/90 dark:border-espresso-800 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-bronze-600 dark:text-bronze-300 mb-2">
                    {cat.level}
                  </p>
                  <h3 className="font-serif font-semibold text-2xl text-espresso-950 dark:text-cream-50 mb-5">
                    {cat.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.tags.map((tag) => {
                    const isSelected =
                      selectedSkill &&
                      selectedSkill.toLowerCase() === tag.toLowerCase();
                    return (
                      <button
                        key={tag}
                        onClick={() =>
                          setSelectedSkill(isSelected ? null : tag)
                        }
                        className={`font-mono text-[11px] px-2.5 py-1 rounded-md border transition-all ${
                          isSelected
                            ? "bg-espresso-950 dark:bg-bronze-500 text-bronze-300 dark:text-espresso-950 border-espresso-950 dark:border-bronze-500 font-medium"
                            : "bg-cream-100 dark:bg-espresso-900 text-espresso-800 dark:text-sand-300 border-cream-300 dark:border-espresso-800 hover:border-bronze-500"
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED WORK & MASTER THESIS */}
      <section
        id="work"
        className="py-24 px-6 bg-cream-100 dark:bg-espresso-950 transition-colors duration-300"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <SectionEyebrow number="03" label="Selected Work & Thesis" />
              <h2 className="font-serif font-semibold text-4xl sm:text-5xl text-espresso-950 dark:text-cream-50">
                Systems built for{" "}
                <span className="italic text-bronze-600 dark:text-bronze-300 font-normal">
                  measurable impact.
                </span>
              </h2>
            </div>
            <div className="flex items-center gap-4">
              {selectedSkill ? (
                <button
                  onClick={() => setSelectedSkill(null)}
                  className="font-mono text-xs text-bronze-600 dark:text-bronze-300 underline underline-offset-4"
                >
                  Show all {projects.length} projects
                </button>
              ) : (
                <p className="text-sm text-sand-600 dark:text-sand-400 max-w-xs">
                  Click any project card to expand its live{" "}
                  <b>Skill Signal Spread</b>.
                </p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 items-start">
            {filteredProjects.map((proj) => {
              const isOpen = expandedProject === proj.id;
              return (
                <motion.div
                  key={proj.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setExpandedProject(isOpen ? null : proj.id)}
                  className={`cursor-pointer rounded-3xl p-7 border transition-all ${
                    isOpen
                      ? "bg-espresso-900 dark:bg-espresso-900 text-cream-100 border-bronze-500/60 shadow-xl"
                      : "bg-cream-50 dark:bg-espresso-900/70 text-espresso-950 dark:text-cream-100 border-cream-300 dark:border-espresso-800 hover:border-bronze-400"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className={`font-mono text-[10px] tracking-[0.18em] uppercase ${
                        isOpen
                          ? "text-sand-400"
                          : "text-sand-600 dark:text-sand-400"
                      }`}
                    >
                      {proj.category}
                    </span>
                    <span
                      className={`font-mono text-xs font-semibold px-3 py-1 rounded-full ${
                        isOpen
                          ? "bg-bronze-500/20 text-bronze-300 border border-bronze-500/30"
                          : "bg-cream-200 dark:bg-espresso-950 text-bronze-600 dark:text-bronze-300"
                      }`}
                    >
                      {proj.metric}
                    </span>
                  </div>

                  <h3 className="font-serif font-semibold text-2xl sm:text-3xl mb-3">
                    {proj.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed mb-5 ${
                      isOpen
                        ? "text-sand-300"
                        : "text-espresso-700 dark:text-sand-300"
                    }`}
                  >
                    {proj.summary}
                  </p>

                  {/* Pipeline / Architecture Flow */}
                  <div
                    className={`rounded-2xl p-4 mb-5 border ${
                      isOpen
                        ? "bg-espresso-950/70 border-espresso-800"
                        : "bg-cream-100 dark:bg-espresso-950/60 border-cream-300/70 dark:border-espresso-800"
                    }`}
                  >
                    <p
                      className={`font-mono text-[10px] uppercase tracking-[0.18em] mb-2.5 ${
                        isOpen
                          ? "text-bronze-300"
                          : "text-sand-600 dark:text-bronze-300"
                      }`}
                    >
                      Architecture Flow
                    </p>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      {proj.pipeline.map((step, i) => (
                        <React.Fragment key={step}>
                          <span
                            className={`px-2.5 py-1 rounded-lg ${
                              isOpen
                                ? "bg-espresso-900 text-cream-100 border border-espresso-700"
                                : "bg-cream-50 dark:bg-espresso-900 text-espresso-900 dark:text-cream-100 border border-cream-300 dark:border-espresso-700"
                            }`}
                          >
                            {step}
                          </span>
                          {i < proj.pipeline.length - 1 && (
                            <span className="text-bronze-400">→</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.stack.map((tag) => (
                        <span
                          key={tag}
                          className={`font-mono text-[11px] px-2.5 py-1 rounded-md border ${
                            isOpen
                              ? "bg-espresso-950 text-sand-300 border-espresso-800"
                              : "bg-cream-100 dark:bg-espresso-950 text-espresso-800 dark:text-sand-300 border-cream-300 dark:border-espresso-800"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-full border ${
                        isOpen
                          ? "bg-bronze-500/20 text-bronze-300 border-bronze-500/40"
                          : "bg-cream-100 dark:bg-espresso-950 text-espresso-800 dark:text-bronze-300 border-cream-300 dark:border-espresso-700"
                      }`}
                    >
                      <Activity className="w-3 h-3" />
                      {isOpen ? "Hide Pulse" : "Skill Pulse"}
                      <ChevronDown
                        className={`w-3 h-3 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </div>

                  {/* Interactive Project Skill Spread + Heartbeat */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <SkillSpreadCanvas
                        hubLabel={proj.hubLabel}
                        skillNodes={proj.skillNodes}
                      />
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS & RECOGNITION */}
      <section className="py-20 px-6 bg-cream-200/50 dark:bg-espresso-900/60 border-t border-cream-300/80 dark:border-espresso-800 transition-colors duration-300">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5">
            <SectionEyebrow number="04" label="Credentials" />
            <h2 className="font-serif font-semibold text-4xl text-espresso-950 dark:text-cream-50 mb-4">
              Certifications &amp; Recognition
            </h2>
            <div className="inline-flex items-start gap-3 bg-cream-50 dark:bg-espresso-950 border border-cream-300 dark:border-espresso-800 rounded-2xl p-4 mt-2">
              <Award className="w-5 h-5 text-bronze-500 dark:text-bronze-300 shrink-0 mt-0.5" />
              <p className="text-sm text-espresso-800 dark:text-sand-300 leading-relaxed">
                Recognized for deliverable quality and analytical rigor at{" "}
                <b className="text-espresso-950 dark:text-cream-50">
                  Ugam Solutions
                </b>{" "}
                (Global FMCG &amp; Tech accounts).
              </p>
            </div>
          </div>

          <div className="md:col-span-7 grid sm:grid-cols-2 gap-4">
            {certifications.map((c) => (
              <div
                key={c.name}
                className="bg-cream-50 dark:bg-espresso-950 border border-cream-300 dark:border-espresso-800 rounded-2xl p-5 flex flex-col justify-between"
              >
                <span className="font-mono text-[10px] tracking-widest uppercase text-bronze-600 dark:text-bronze-300">
                  {c.year} · {c.issuer}
                </span>
                <p className="font-serif font-semibold text-xl text-espresso-950 dark:text-cream-50 mt-2">
                  {c.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <footer
        id="contact"
        className="bg-espresso-950 text-cream-100 py-24 px-6 bg-dark-grid border-t border-espresso-800"
      >
        <div className="max-w-4xl mx-auto text-center">
          <SectionEyebrow number="05" label="Let's Connect" forceDark />
          <h2 className="font-serif font-semibold text-4xl sm:text-6xl text-cream-50 leading-tight mb-6">
            Looking for a data analyst who{" "}
            <span className="italic text-bronze-300 font-normal">ships.</span>
          </h2>
          <p className="text-sand-300 max-w-xl mx-auto mb-10 text-sm sm:text-base leading-relaxed">
            Open to Data Analyst / BI, Analytics &amp; Data Engineering, and
            Applied AI roles across Germany — ready to relocate and contribute
            from day one.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <a
              href="mailto:harishrsharma1405@gmail.com"
              className="inline-flex items-center gap-2 bg-bronze-500 hover:bg-bronze-400 text-espresso-950 font-semibold px-7 py-3.5 rounded-full transition-colors"
            >
              <Mail className="w-4 h-4" />
              harishrsharma1405@gmail.com
            </a>
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-espresso-700 hover:border-bronze-400 text-cream-100 px-6 py-3.5 rounded-full transition-colors"
              >
                {link.label}
                <ArrowRight className="w-3.5 h-3.5 text-bronze-300" />
              </a>
            ))}
          </div>

          <div className="border-t border-espresso-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-sand-500">
            <span>50.3569° N, 7.5890° E · Koblenz, Germany</span>
            <span>© {new Date().getFullYear()} Harish Sharma</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
