import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Plane, ChevronLeft, ChevronRight, MapPin } from "lucide-react";

export default function JourneyMap({
  stops,
  activeIndex,
  onSelectStop,
}) {
  const activeStop = stops[activeIndex];
  const [viewMode, setViewMode] = useState(activeStop.region);

  // Sync map view automatically whenever active stop changes region
  useEffect(() => {
    setViewMode(activeStop.region);
  }, [activeStop.region]);

  const indiaStops = stops.filter((s) => s.region === "india");
  const germanyStops = stops.filter((s) => s.region === "germany");

  const buildPath = (list) =>
    list
      .map((s, idx) => `${idx === 0 ? "M" : "L"} ${s.mapPoint.x} ${s.mapPoint.y}`)
      .join(" ");

  const indiaPath = buildPath(indiaStops);
  const germanyPath = buildPath(germanyStops);

  const indiaProgress =
    activeStop.region === "germany"
      ? 1
      : Math.max(0.08, activeIndex / Math.max(1, indiaStops.length - 1));

  const germanyLocalIdx = germanyStops.findIndex((s) => s.id === activeStop.id);
  const germanyProgress =
    germanyLocalIdx <= 0
      ? 0.08
      : germanyLocalIdx / Math.max(1, germanyStops.length - 1);

  return (
    <div className="bg-espresso-950 text-cream-100 rounded-3xl border border-espresso-800 shadow-2xl overflow-hidden flex flex-col">
      {/* Top Map Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-espresso-800/80 bg-espresso-900/60">
        <div className="flex items-center gap-2.5">
          <Compass className="w-4 h-4 text-bronze-400" />
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-sand-300">
            Journey Atlas
          </span>
        </div>

        {/* Region Switcher */}
        <div className="flex items-center gap-1 bg-espresso-950/90 p-1 rounded-full border border-espresso-800">
          {[
            { id: "india", label: "Mumbai MMR" },
            { id: "flight", label: "BOM → DE" },
            { id: "germany", label: "Germany" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setViewMode(tab.id)}
              className={`px-2.5 py-1 rounded-full font-mono text-[10px] tracking-wider uppercase transition-colors ${
                viewMode === tab.id
                  ? "bg-bronze-500 text-espresso-950 font-semibold"
                  : "text-sand-400 hover:text-cream-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Map Canvas */}
      <div className="relative h-[360px] sm:h-[400px] bg-dark-grid overflow-hidden select-none">
        {/* Subtle radial glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(196, 142, 94, 0.10), transparent 68%)",
          }}
        />

        <AnimatePresence mode="wait">
          {viewMode === "india" && (
            <motion.svg
              key="india-map"
              viewBox="0 0 380 380"
              className="w-full h-full"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              {/* Arabian Sea Label */}
              <text
                x="32"
                y="215"
                className="fill-sand-500/40 font-mono text-[9px] tracking-[0.35em] uppercase"
                transform="rotate(-72 32 215)"
              >
                Arabian Sea
              </text>

              {/* Stylized Salsette / Mumbai Peninsula */}
              <path
                d="M 110 75 C 145 70, 185 88, 202 128 C 210 155, 198 188, 192 222 C 185 260, 174 300, 152 332 C 138 345, 125 326, 126 296 C 128 258, 114 225, 108 182 C 102 140, 96 105, 110 75 Z"
                fill="#221E1A"
                stroke="#463E36"
                strokeWidth="1.2"
              />

              {/* Thane Creek water gap + Navi Mumbai Mainland */}
              <path
                d="M 218 72 C 258 68, 315 80, 355 110 L 355 348 C 305 352, 260 342, 232 322 C 216 300, 218 265, 224 226 C 230 185, 224 148, 210 118 C 204 100, 206 80, 218 72 Z"
                fill="#1E1A17"
                stroke="#463E36"
                strokeWidth="1.2"
              />

              {/* Thane Creek label */}
              <text
                x="206"
                y="258"
                className="fill-sand-500/45 font-mono text-[7.5px] tracking-[0.22em] uppercase"
                transform="rotate(-84 206 258)"
              >
                Thane Creek
              </text>

              {/* Subtle topographic contours */}
              <path
                d="M 268 110 C 305 135, 315 190, 295 255 C 282 295, 296 322, 330 335"
                fill="none"
                stroke="#3A342E"
                strokeWidth="0.8"
                strokeDasharray="3 5"
              />

              {/* Base dotted route */}
              <path
                d={indiaPath}
                fill="none"
                stroke="#4B4239"
                strokeWidth="1.6"
                strokeDasharray="4 4"
              />

              {/* Animated illuminated route */}
              <motion.path
                d={indiaPath}
                fill="none"
                stroke="#C48E5E"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: indiaProgress }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
              />

              {/* Interactive Pins */}
              {indiaStops.map((stop) => {
                const idx = stops.findIndex((s) => s.id === stop.id);
                const isActive = idx === activeIndex;
                const isVisited = idx <= activeIndex;
                const labelLeft = stop.id === "coldmail";

                return (
                  <g
                    key={stop.id}
                    className="cursor-pointer"
                    onClick={() => onSelectStop(idx)}
                  >
                    {isActive && (
                      <motion.circle
                        cx={stop.mapPoint.x}
                        cy={stop.mapPoint.y}
                        r="16"
                        fill="none"
                        stroke="#D9AC84"
                        strokeWidth="1.2"
                        initial={{ scale: 0.5, opacity: 0.9 }}
                        animate={{ scale: 1.55, opacity: 0 }}
                        transition={{
                          repeat: Infinity,
                          duration: 2,
                          ease: "easeOut",
                        }}
                      />
                    )}
                    <circle
                      cx={stop.mapPoint.x}
                      cy={stop.mapPoint.y}
                      r={isActive ? 6.5 : 4.8}
                      fill={isActive ? "#D9AC84" : isVisited ? "#A66E43" : "#2A2520"}
                      stroke={isActive ? "#FAF7F2" : "#C9BA9F"}
                      strokeWidth={isActive ? 2 : 1.2}
                    />
                    <text
                      x={labelLeft ? stop.mapPoint.x - 14 : stop.mapPoint.x + 14}
                      y={stop.mapPoint.y - 3}
                      textAnchor={labelLeft ? "end" : "start"}
                      className={`font-mono text-[10px] font-medium ${
                        isActive ? "fill-cream-50" : "fill-sand-300"
                      }`}
                    >
                      {stop.shortLocation}
                    </text>
                    <text
                      x={labelLeft ? stop.mapPoint.x - 14 : stop.mapPoint.x + 14}
                      y={stop.mapPoint.y + 10}
                      textAnchor={labelLeft ? "end" : "start"}
                      className="font-mono text-[8.5px] fill-sand-500"
                    >
                      {stop.organization.split(" ")[0]} · {stop.chapter}
                    </text>
                  </g>
                );
              })}

              {/* Region badge */}
              <text
                x="24"
                y="34"
                className="fill-sand-400 font-mono text-[9px] tracking-[0.22em] uppercase"
              >
                CHAPTERS 01–04 · MAHARASHTRA, INDIA
              </text>
            </motion.svg>
          )}

          {viewMode === "flight" && (
            <motion.svg
              key="flight-map"
              viewBox="0 0 380 380"
              className="w-full h-full"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.45 }}
            >
              {/* Stylized Eurasian Continent Silhouette */}
              <path
                d="M 28 155 C 58 118, 108 106, 152 122 C 195 138, 240 165, 295 178 C 325 186, 344 218, 336 258 C 322 288, 296 312, 282 284 C 266 254, 242 238, 206 232 C 165 224, 134 206, 106 196 C 72 198, 42 186, 28 155 Z"
                fill="#1F1B18"
                stroke="#3D362F"
                strokeWidth="1.2"
              />

              {/* Latitude lines */}
              <line x1="20" y1="150" x2="360" y2="150" stroke="#2F2924" strokeDasharray="3 5" />
              <line x1="20" y1="255" x2="360" y2="255" stroke="#2F2924" strokeDasharray="3 5" />

              {/* Flight Arc: Mumbai -> Koblenz */}
              <path
                d="M 294 268 Q 195 110 92 152"
                fill="none"
                stroke="#4B4239"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <motion.path
                d="M 294 268 Q 195 110 92 152"
                fill="none"
                stroke="#D9AC84"
                strokeWidth="2.4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
              />

              {/* Origin: Mumbai */}
              <g className="cursor-pointer" onClick={() => onSelectStop(0)}>
                <circle cx="294" cy="268" r="5.5" fill="#A66E43" stroke="#FAF7F2" strokeWidth="1.5" />
                <text x="294" y="290" textAnchor="middle" className="fill-cream-100 font-mono text-[10px]">
                  MUMBAI (BOM)
                </text>
                <text x="294" y="303" textAnchor="middle" className="fill-sand-500 font-mono text-[8.5px]">
                  2015 — 2021
                </text>
              </g>

              {/* Destination: Koblenz */}
              <g className="cursor-pointer" onClick={() => onSelectStop(4)}>
                <motion.circle
                  cx="92"
                  cy="152"
                  r="14"
                  fill="none"
                  stroke="#D9AC84"
                  strokeWidth="1.2"
                  initial={{ scale: 0.6, opacity: 0.9 }}
                  animate={{ scale: 1.5, opacity: 0 }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
                <circle cx="92" cy="152" r="6" fill="#D9AC84" stroke="#FAF7F2" strokeWidth="1.8" />
                <text x="92" y="132" textAnchor="middle" className="fill-cream-100 font-mono text-[10px]">
                  KOBLENZ (DE)
                </text>
                <text x="92" y="119" textAnchor="middle" className="fill-sand-500 font-mono text-[8.5px]">
                  2022 — 2026
                </text>
              </g>

              {/* Distance Pill */}
              <g transform="translate(194, 152)">
                <rect x="-48" y="-12" width="96" height="22" rx="11" fill="#13110F" stroke="#5A4C3E" />
                <text x="0" y="3" textAnchor="middle" className="fill-bronze-300 font-mono text-[9px]">
                  ~6,550 KM ARC
                </text>
              </g>

              <text
                x="24"
                y="34"
                className="fill-sand-400 font-mono text-[9px] tracking-[0.22em] uppercase"
              >
                RELOCATION · INDIA TO GERMANY
              </text>
            </motion.svg>
          )}

          {viewMode === "germany" && (
            <motion.svg
              key="germany-map"
              viewBox="0 0 380 380"
              className="w-full h-full"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              {/* Stylized Germany Outline */}
              <path
                d="M 164 46 L 214 54 L 254 78 L 280 120 L 296 172 L 274 218 L 294 268 L 278 320 L 236 346 L 182 344 L 138 334 L 114 294 L 94 252 L 96 196 L 112 138 L 136 86 Z"
                fill="#201C19"
                stroke="#473F37"
                strokeWidth="1.3"
              />

              {/* Subtle Rhine River line */}
              <path
                d="M 118 175 C 132 198, 146 218, 154 242 C 162 268, 168 302, 160 338"
                fill="none"
                stroke="#3F3933"
                strokeWidth="1.2"
                strokeDasharray="2 3"
              />
              <text
                x="130"
                y="196"
                className="fill-sand-500/45 font-mono text-[7.5px] tracking-[0.25em] uppercase"
                transform="rotate(58 130 196)"
              >
                Rhine
              </text>

              {/* Base dotted route */}
              <path
                d={germanyPath}
                fill="none"
                stroke="#4B4239"
                strokeWidth="1.6"
                strokeDasharray="4 4"
              />

              {/* Animated illuminated route */}
              <motion.path
                d={germanyPath}
                fill="none"
                stroke="#C48E5E"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: germanyProgress }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
              />

              {/* Interactive Pins */}
              {germanyStops.map((stop) => {
                const idx = stops.findIndex((s) => s.id === stop.id);
                const isActive = idx === activeIndex;
                const isVisited = idx <= activeIndex;

                const labelOffsets = {
                  "koblenz-msc": { dx: 14, dy: 4, anchor: "start" },
                  seeburger: { dx: 14, dy: 4, anchor: "start" },
                  hangar901: { dx: -14, dy: 4, anchor: "end" },
                  thesis: { dx: 14, dy: -6, anchor: "start" },
                };
                const off = labelOffsets[stop.id] || { dx: 14, dy: 0, anchor: "start" };

                return (
                  <g
                    key={stop.id}
                    className="cursor-pointer"
                    onClick={() => onSelectStop(idx)}
                  >
                    {isActive && (
                      <motion.circle
                        cx={stop.mapPoint.x}
                        cy={stop.mapPoint.y}
                        r="16"
                        fill="none"
                        stroke="#D9AC84"
                        strokeWidth="1.2"
                        initial={{ scale: 0.5, opacity: 0.9 }}
                        animate={{ scale: 1.55, opacity: 0 }}
                        transition={{
                          repeat: Infinity,
                          duration: 2,
                          ease: "easeOut",
                        }}
                      />
                    )}
                    <circle
                      cx={stop.mapPoint.x}
                      cy={stop.mapPoint.y}
                      r={isActive ? 6.5 : 4.8}
                      fill={isActive ? "#D9AC84" : isVisited ? "#A66E43" : "#2A2520"}
                      stroke={isActive ? "#FAF7F2" : "#C9BA9F"}
                      strokeWidth={isActive ? 2 : 1.2}
                    />
                    <text
                      x={stop.mapPoint.x + off.dx}
                      y={stop.mapPoint.y + off.dy - 4}
                      textAnchor={off.anchor}
                      className={`font-mono text-[10px] font-medium ${
                        isActive ? "fill-cream-50" : "fill-sand-300"
                      }`}
                    >
                      {stop.shortLocation}
                    </text>
                    <text
                      x={stop.mapPoint.x + off.dx}
                      y={stop.mapPoint.y + off.dy + 9}
                      textAnchor={off.anchor}
                      className="font-mono text-[8.5px] fill-sand-500"
                    >
                      {stop.id === "thesis"
                        ? "MSc Thesis · 08"
                        : `${stop.organization.split(" ")[0]} · ${stop.chapter}`}
                    </text>
                  </g>
                );
              })}

              {/* Region badge */}
              <text
                x="24"
                y="34"
                className="fill-sand-400 font-mono text-[9px] tracking-[0.22em] uppercase"
              >
                CHAPTERS 05–08 · GERMANY
              </text>
            </motion.svg>
          )}
        </AnimatePresence>

        {/* Flight badge overlay when on Koblenz MSc */}
        {activeStop.isFlightTransition && viewMode === "germany" && (
          <motion.button
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setViewMode("flight")}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-espresso-900/90 hover:bg-espresso-800 border border-bronze-500/40 text-bronze-300 font-mono text-[10px] px-3 py-1.5 rounded-full backdrop-blur-sm transition-colors"
          >
            <Plane className="w-3 h-3" />
            View BOM → DE Flight
          </motion.button>
        )}
      </div>

      {/* Bottom Telemetry & Controls */}
      <div className="px-5 py-4 border-t border-espresso-800/80 bg-espresso-900/70 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-bronze-300 font-mono text-[11px]">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{activeStop.location}</span>
          </div>
          <p className="font-mono text-[10px] text-sand-500 mt-0.5">
            {activeStop.coords} · Stop {activeStop.chapter} / 0{stops.length}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onSelectStop(Math.max(0, activeIndex - 1))}
            disabled={activeIndex === 0}
            aria-label="Previous milestone"
            className="w-9 h-9 rounded-full border border-espresso-700 hover:border-bronze-400 disabled:opacity-30 disabled:hover:border-espresso-700 flex items-center justify-center text-cream-100 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => onSelectStop(Math.min(stops.length - 1, activeIndex + 1))}
            disabled={activeIndex === stops.length - 1}
            aria-label="Next milestone"
            className="w-9 h-9 rounded-full border border-espresso-700 hover:border-bronze-400 disabled:opacity-30 disabled:hover:border-espresso-700 flex items-center justify-center text-cream-100 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
