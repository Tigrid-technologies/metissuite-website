import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Users,
  FileText,
  Clock,
  Sparkles,
} from "lucide-react";

const AGENTS = [
  { id: "voice", name: "Metis Voice", short: "Voice", color: "#2ec4b6" },
  { id: "outreach", name: "Metis Outreach", short: "Outreach", color: "#818cf8" },
  { id: "research", name: "Metis Research", short: "Research", color: "#e8b04b" },
  { id: "social", name: "Metis Social", short: "Social", color: "#f43f5e" },
  { id: "books", name: "Metis Books", short: "Books", color: "#c084fc" },
  { id: "procure", name: "Metis Procure", short: "Procure", color: "#10b981" },
];

const SCENARIOS = [
  {
    id: "aacr",
    pill: "Find AACR oncology leads and follow up",
    prompt: "Find oncology lab directors at AACR and send a personal follow-up",
    score: 92,
    activeAgents: ["voice", "outreach", "research"],
    notes: {
      voice: [32, 68],
      outreach: [18, 42, 78],
      research: [48, 55, 86],
      social: [64],
      books: [26],
      procure: [14, 22],
    },
    logs: [
      { time: "01:37 PM", agent: "Research", color: "#e8b04b", text: "Scanning PubMed, Google Scholar and the AACR registry" },
      { time: "01:37 PM", agent: "Research", color: "#e8b04b", text: "18 lab directors verified · 98.4% match" },
      { time: "01:37 PM", agent: "Outreach", color: "#818cf8", text: "Drafting 18 personal emails that cite each lab's abstract" },
    ],
  },
  {
    id: "invoices",
    pill: "Chase this week's unpaid invoices",
    prompt: "Review overdue client invoices and prepare polite payment reminders",
    score: 95,
    activeAgents: ["books", "outreach"],
    notes: {
      voice: [24],
      outreach: [36, 74],
      research: [18],
      social: [52],
      books: [28, 56, 84],
      procure: [40],
    },
    logs: [
      { time: "01:38 PM", agent: "Books", color: "#c084fc", text: "Auditing 14 open accounts receivable across Q4 milestones" },
      { time: "01:38 PM", agent: "Books", color: "#c084fc", text: "3 invoices past 15 days · $18,450 total flagged" },
      { time: "01:38 PM", agent: "Outreach", color: "#818cf8", text: "3 polite reminder drafts queued for your 1-click approval" },
    ],
  },
  {
    id: "reagent",
    pill: "Reorder low reagent stock",
    prompt: "Check lab inventory thresholds and draft POs for low reagent stock",
    score: 94,
    activeAgents: ["procure", "books", "voice"],
    notes: {
      voice: [58],
      outreach: [22],
      research: [42],
      social: [70],
      books: [34, 66],
      procure: [20, 48, 82],
    },
    logs: [
      { time: "01:39 PM", agent: "Procure", color: "#10b981", text: "Detected 2 reagents below 14-day safety buffer" },
      { time: "01:39 PM", agent: "Books", color: "#c084fc", text: "Verified contracted vendor pricing & Q4 lab budget" },
      { time: "01:39 PM", agent: "Procure", color: "#10b981", text: "PO-8914 drafted and awaiting Lab Director sign-off" },
    ],
  },
];

const HeroDashboard = () => {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [playheadPct, setPlayheadPct] = useState(10);
  const [countdownSec, setCountdownSec] = useState(36);

  const scenario = SCENARIOS[scenarioIdx];

  // Typewriter effect whenever scenario changes
  useEffect(() => {
    let i = 0;
    setTypedText("");
    const full = scenario.prompt;
    const timer = setInterval(() => {
      i += 1;
      setTypedText(full.slice(0, i));
      if (i >= full.length) clearInterval(timer);
    }, 20);
    return () => clearInterval(timer);
  }, [scenario.prompt]);

  // Smooth sweeping playhead across the conductor score
  useEffect(() => {
    let raf;
    let start = null;
    const duration = 6500;
    const step = (ts) => {
      if (!start) start = ts;
      const elapsed = (ts - start) % duration;
      const pct = 6 + (elapsed / duration) * 88;
      setPlayheadPct(pct);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Live ticking countdown for "Next run in 0 min 36 s"
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdownSec((prev) => (prev > 1 ? prev - 1 : 59));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Circular progress ring math
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scenario.score / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 35, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      className="relative w-full max-w-[960px] mx-auto mt-10 md:mt-12 text-left"
    >
      {/* Main Glass Card Frame */}
      <div className="relative rounded-[28px] border border-white/10 bg-gradient-to-b from-[#161a3f]/95 via-[#111435]/95 to-[#0c0f2a]/98 p-5 md:p-7 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.75),0_0_40px_rgba(46,196,182,0.08)] backdrop-blur-2xl">
        {/* --- Top Bar Header --- */}
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2ec4b6] to-[#14b8a6] text-midnight flex items-center justify-center font-bold text-[15px] shadow-[0_0_12px_rgba(46,196,182,0.4)]">
              M
            </div>
            <span className="text-mist/85 text-[15.5px] font-medium tracking-wide">
              Monday, conducted
            </span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1b234b]/60 border border-teal/25 text-teal text-[13.5px] font-semibold tracking-wide">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal" />
            </span>
            <span>Live</span>
          </div>
        </div>

        {/* --- Interactive Command / Prompt Bar --- */}
        <div className="mt-4">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#0c1029]/90 border border-white/10 shadow-inner">
            <Sparkles size={17} className="text-teal shrink-0 animate-pulse" />
            <div className="text-[15px] md:text-[16px] text-ivory font-medium tracking-tight truncate">
              <span>{typedText}</span>
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.9, repeat: Infinity }}
                className="inline-block w-[2px] h-4 bg-teal ml-0.5 align-middle"
              />
            </div>
          </div>

          {/* 3 Scenario Preset Pills */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {SCENARIOS.map((sc, idx) => {
              const isSelected = idx === scenarioIdx;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setScenarioIdx(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-[13.5px] font-medium transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-teal/15 border border-teal/60 text-ivory shadow-[0_0_15px_rgba(46,196,182,0.18)]"
                      : "bg-white/[0.03] border border-white/10 text-mist/70 hover:text-ivory hover:border-white/20"
                  }`}
                >
                  {sc.pill}
                </button>
              );
            })}
          </div>
        </div>

        {/* --- Center Grid Section --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mt-5">
          {/* Left Hero Card: Today's Score + Animated Conductor Score Timeline */}
          <div className="lg:col-span-6 rounded-2xl bg-[#13183b]/85 border border-white/[0.08] p-5 md:p-6 flex flex-col justify-between shadow-inner relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-teal/5 rounded-full blur-2xl pointer-events-none" />

            {/* Top Header + Circular Score Ring */}
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <span className="text-teal text-[13px] font-semibold tracking-wide">
                  Today's score
                </span>
                <h3 className="text-2xl md:text-[26px] font-bold text-ivory tracking-tight leading-snug mt-1">
                  Every routine,
                  <br />
                  in perfect time.
                </h3>
              </div>

              {/* Circular SVG Progress Ring */}
              <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 64 64">
                  <circle
                    cx="32"
                    cy="32"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="5"
                  />
                  <motion.circle
                    cx="32"
                    cy="32"
                    r={radius}
                    fill="none"
                    stroke="#2ec4b6"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    style={{ filter: "drop-shadow(0 0 6px rgba(46,196,182,0.55))" }}
                  />
                </svg>
                <span className="absolute text-[15px] font-bold text-ivory">
                  {scenario.score}%
                </span>
              </div>
            </div>

            {/* Musical-Staff / Conductor Rhythm Lanes */}
            <div className="relative pt-2 pb-1 space-y-3.5">
              {/* Sweeping Vertical Playhead Line */}
              <div
                className="pointer-events-none absolute top-0 bottom-0 z-10 w-[2px] bg-teal/90 shadow-[0_0_12px_#2ec4b6]"
                style={{ left: `${playheadPct}%` }}
              >
                <div className="absolute inset-y-0 -left-8 w-8 bg-gradient-to-r from-transparent to-teal/15" />
              </div>

              {AGENTS.map((agent) => {
                const isAgentActive = scenario.activeAgents.includes(agent.id);
                const notePositions = scenario.notes[agent.id] || [];

                return (
                  <div key={agent.id} className="relative flex items-center gap-3">
                    <span
                      className={`w-16 text-[13px] font-medium shrink-0 transition-colors ${
                        isAgentActive ? "text-ivory" : "text-mist/45"
                      }`}
                      style={{ color: isAgentActive ? agent.color : undefined }}
                    >
                      {agent.short}
                    </span>

                    {/* Horizontal Staff Line + Notes */}
                    <div className="relative flex-1 h-4 flex items-center">
                      <div className="w-full h-[1px] bg-white/10" />

                      {notePositions.map((pos, nIdx) => {
                        const isTriggered = Math.abs(playheadPct - pos) < 6;
                        const isPassed = playheadPct >= pos;

                        return (
                          <div
                            key={nIdx}
                            className="absolute -translate-x-1/2 flex items-center justify-center"
                            style={{ left: `${pos}%` }}
                          >
                            {/* Concentric Ripple when playhead crosses note */}
                            {isTriggered && (
                              <motion.span
                                initial={{ scale: 0.7, opacity: 0.9 }}
                                animate={{ scale: 2.3, opacity: 0 }}
                                transition={{ duration: 0.65 }}
                                className="absolute w-4 h-4 rounded-full border"
                                style={{ borderColor: agent.color }}
                              />
                            )}
                            <span
                              className="w-2.5 h-2.5 rounded-full transition-all duration-200"
                              style={{
                                backgroundColor: isAgentActive
                                  ? agent.color
                                  : isPassed
                                  ? "rgba(255,255,255,0.45)"
                                  : "rgba(255,255,255,0.18)",
                                boxShadow:
                                  isTriggered || isAgentActive
                                    ? `0 0 10px ${agent.color}`
                                    : "none",
                                transform: isTriggered ? "scale(1.35)" : "scale(1)",
                              }}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: 3 Stacked Action Cards + Live Log Feed */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            {/* 1. New Leads */}
            <motion.div
              whileHover={{ y: -2, x: 2 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-between p-3.5 rounded-2xl bg-[#161b40]/65 hover:bg-[#1a204a]/85 border border-white/[0.07] hover:border-teal/30 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#182545] text-teal flex items-center justify-center border border-teal/20">
                  <Users size={19} strokeWidth={2} />
                </div>
                <div>
                  <h4 className="text-[16px] font-semibold text-ivory">
                    12 new leads
                  </h4>
                  <p className="text-[14px] text-mist/75">4 ready for review</p>
                </div>
              </div>
              <span className="text-[14px] font-semibold text-teal bg-teal/10 px-2.5 py-0.5 rounded-md border border-teal/20">
                +18%
              </span>
            </motion.div>

            {/* 2. Invoices Prepared */}
            <motion.div
              whileHover={{ y: -2, x: 2 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-between p-3.5 rounded-2xl bg-[#161b40]/65 hover:bg-[#1a204a]/85 border border-white/[0.07] hover:border-gold/30 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#2b2529] text-gold flex items-center justify-center border border-gold/20">
                  <FileText size={19} strokeWidth={2} />
                </div>
                <div>
                  <h4 className="text-[16px] font-semibold text-ivory">
                    3 invoices prepared
                  </h4>
                  <p className="text-[14px] text-mist/75">Awaiting your approval</p>
                </div>
              </div>
            </motion.div>

            {/* 3. Follow-ups On Track */}
            <motion.div
              whileHover={{ y: -2, x: 2 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-between p-3.5 rounded-2xl bg-[#161b40]/65 hover:bg-[#1a204a]/85 border border-white/[0.07] hover:border-[#818cf8]/30 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1b224c] text-[#818cf8] flex items-center justify-center border border-[#818cf8]/20">
                  <Clock size={19} strokeWidth={2} />
                </div>
                <div>
                  <h4 className="text-[16px] font-semibold text-ivory">
                    Follow-ups on track
                  </h4>
                  <p className="text-[14px] text-mist/75 tabular-nums">
                    Next run in 0 min {String(countdownSec).padStart(2, "0")} s
                  </p>
                </div>
              </div>
            </motion.div>

            {/* 4. Live Execution Log Box */}
            <div className="rounded-2xl bg-[#0c1028]/90 border border-white/[0.08] p-3.5 space-y-2 flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={scenario.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2"
                >
                  {scenario.logs.map((log, lIdx) => (
                    <motion.div
                      key={lIdx}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: lIdx * 0.12, duration: 0.3 }}
                      className="flex items-baseline gap-2.5 text-[13.5px] leading-snug"
                    >
                      <span className="text-mist/50 font-mono text-[12.5px] shrink-0">
                        {log.time}
                      </span>
                      <span
                        className="font-semibold shrink-0"
                        style={{ color: log.color }}
                      >
                        {log.agent}:
                      </span>
                      <span className="text-ivory/85">{log.text}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* --- Bottom Bar: 6 Metis Agent Status Pills --- */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mt-5 pt-1">
          {AGENTS.map((agent) => {
            const isActive = scenario.activeAgents.includes(agent.id);
            return (
              <div
                key={agent.id}
                className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-full border text-[13.5px] font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-[#19204a] text-ivory"
                    : "bg-[#121636]/70 border-white/[0.07] text-mist/60"
                }`}
                style={{
                  borderColor: isActive ? `${agent.color}85` : undefined,
                  boxShadow: isActive ? `0 0 18px ${agent.color}28` : undefined,
                }}
              >
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    isActive ? "animate-pulse" : ""
                  }`}
                  style={{
                    backgroundColor: agent.color,
                    boxShadow: isActive ? `0 0 8px ${agent.color}` : "none",
                  }}
                />
                <span className="truncate">{agent.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default HeroDashboard;
