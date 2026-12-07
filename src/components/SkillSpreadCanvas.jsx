import React, { useState } from "react";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";

export default function SkillSpreadCanvas({ hubLabel, skillNodes = [] }) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!skillNodes.length) return null;

  const activeNode = skillNodes[activeIdx] || skillNodes[0];

  // Geometry for a clean horizontal fan-out that never overlaps on any screen
  const width = 560;
  const height = Math.max(210, skillNodes.length * 42 + 24);
  const hubX = 112;
  const hubY = height / 2;
  const targetX = 368;

  const verticalPad = 28;
  const usableHeight = height - verticalPad * 2;
  const stepY =
    skillNodes.length > 1 ? usableHeight / (skillNodes.length - 1) : 0;

  // Heartbeat ECG path leading into the hub from the left edge
  const ecgPath = `M 8 ${hubY} L 24 ${hubY} L 31 ${hubY - 6} L 38 ${hubY + 14} L 46 ${hubY - 22} L 54 ${hubY + 10} L 61 ${hubY} L ${hubX - 38} ${hubY}`;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.38, ease: "easeInOut" }}
      className="overflow-hidden"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="mt-5 rounded-2xl bg-espresso-950 text-cream-100 border border-espresso-800 overflow-hidden shadow-inner">
        {/* Header bar */}
        <div className="px-4 py-2.5 border-b border-espresso-800/80 bg-espresso-900/60 flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-bronze-300">
            <Activity className="w-3.5 h-3.5 text-bronze-400 animate-pulse" />
            Skill Signal Spread · Live Pulse
          </div>
          <span className="font-mono text-[10px] text-sand-500">
            Click any node to inspect
          </span>
        </div>

        {/* SVG Radiating Spread + Heartbeat Canvas */}
        <div className="relative bg-dark-grid px-2 py-2">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto select-none"
            role="img"
            aria-label={`Interactive skill spread for ${hubLabel}`}
          >
            <defs>
              <linearGradient id="bronzeSignal" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#A66E43" stopOpacity="0.45" />
                <stop offset="60%" stopColor="#D9AC84" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FAF7F2" stopOpacity="1" />
              </linearGradient>
              <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Left ECG Heartbeat baseline */}
            <path
              d={ecgPath}
              fill="none"
              stroke="#3A342E"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Animated Heartbeat Signal */}
            <motion.path
              d={ecgPath}
              fill="none"
              stroke="#D9AC84"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="24 96"
              initial={{ strokeDashoffset: 120 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{
                repeat: Infinity,
                duration: 2.2,
                ease: "linear",
              }}
              filter="url(#softGlow)"
            />

            {/* Radiating Curved Branches to Each Skill */}
            {skillNodes.map((node, idx) => {
              const nodeY =
                skillNodes.length === 1 ? hubY : verticalPad + idx * stepY;
              const isSelected = idx === activeIdx;
              const ctrl1X = hubX + 95;
              const ctrl2X = targetX - 85;
              const pathId = `branch-${hubLabel.replace(/[^a-zA-Z0-9]/g, "")}-${idx}`;
              const d = `M ${hubX + 36} ${hubY} C ${ctrl1X} ${hubY}, ${ctrl2X} ${nodeY}, ${targetX} ${nodeY}`;

              return (
                <g key={node.name}>
                  {/* Subtle base branch */}
                  <path
                    id={pathId}
                    d={d}
                    fill="none"
                    stroke={isSelected ? "#5E4937" : "#2D2823"}
                    strokeWidth={isSelected ? 2 : 1.25}
                  />

                  {/* Animated draw-out branch */}
                  <motion.path
                    d={d}
                    fill="none"
                    stroke={isSelected ? "url(#bronzeSignal)" : "#7A583B"}
                    strokeWidth={isSelected ? 2.2 : 1.2}
                    strokeOpacity={isSelected ? 1 : 0.65}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.07,
                      ease: "easeOut",
                    }}
                  />

                  {/* Traveling Heartbeat Pulse Dot along the branch */}
                  <circle
                    r={isSelected ? 3.2 : 2.1}
                    fill={isSelected ? "#FAF7F2" : "#D9AC84"}
                    filter={isSelected ? "url(#softGlow)" : undefined}
                  >
                    <animateMotion
                      dur={`${2.1 + (idx % 3) * 0.45}s`}
                      repeatCount="indefinite"
                      begin={`${idx * 0.28}s`}
                    >
                      <mpath href={`#${pathId}`} />
                    </animateMotion>
                  </circle>

                  {/* Interactive Skill Node Pill */}
                  <g
                    className="cursor-pointer"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                  >
                    <circle
                      cx={targetX}
                      cy={nodeY}
                      r={isSelected ? 5.2 : 3.8}
                      fill={isSelected ? "#D9AC84" : "#26221E"}
                      stroke={isSelected ? "#FAF7F2" : "#948167"}
                      strokeWidth={isSelected ? 1.8 : 1.2}
                    />
                    <rect
                      x={targetX + 12}
                      y={nodeY - 13}
                      width={168}
                      height={26}
                      rx={13}
                      fill={isSelected ? "#2A241E" : "#181512"}
                      stroke={isSelected ? "#C48E5E" : "#342E28"}
                      strokeWidth={isSelected ? 1.25 : 1}
                    />
                    <text
                      x={targetX + 24}
                      y={nodeY + 4}
                      className={`font-mono text-[10.5px] ${
                        isSelected
                          ? "fill-cream-50 font-semibold"
                          : "fill-sand-300"
                      }`}
                    >
                      {node.name}
                    </text>
                  </g>
                </g>
              );
            })}

            {/* Central Hub Node */}
            <g>
              <motion.circle
                cx={hubX}
                cy={hubY}
                r="38"
                fill="none"
                stroke="#C48E5E"
                strokeWidth="1"
                strokeOpacity="0.35"
                initial={{ scale: 0.9, opacity: 0.6 }}
                animate={{ scale: 1.15, opacity: 0 }}
                transition={{ repeat: Infinity, duration: 2.2, ease: "easeOut" }}
                style={{ transformOrigin: `${hubX}px ${hubY}px` }}
              />
              <circle
                cx={hubX}
                cy={hubY}
                r="36"
                fill="#1D1916"
                stroke="#C48E5E"
                strokeWidth="1.6"
              />
              <text
                x={hubX}
                y={hubY - 3}
                textAnchor="middle"
                className="fill-bronze-300 font-mono text-[8.5px] tracking-widest uppercase"
              >
                CORE
              </text>
              <text
                x={hubX}
                y={hubY + 11}
                textAnchor="middle"
                className="fill-cream-50 font-mono text-[9.5px] font-semibold"
              >
                {hubLabel.length > 13 ? `${hubLabel.slice(0, 12)}…` : hubLabel}
              </text>
            </g>
          </svg>
        </div>

        {/* Selected Skill Detail Bar */}
        <div className="px-4 py-3 border-t border-espresso-800/80 bg-espresso-900/80 flex flex-col sm:flex-row sm:items-center gap-2">
          <span className="shrink-0 font-mono text-[11px] font-semibold text-bronze-300 px-2.5 py-0.5 rounded-full bg-bronze-500/15 border border-bronze-500/30 w-fit">
            {activeNode.name}
          </span>
          <p className="text-xs text-sand-300 leading-relaxed">
            {activeNode.detail}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
