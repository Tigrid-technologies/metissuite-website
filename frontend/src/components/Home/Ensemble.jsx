import React, { useState, useEffect, memo } from "react";
import { motion } from "motion/react";
import { Sparkles, ShieldCheck, Truck } from "lucide-react";

const WAVE_BARS = [
  0.28, 0.48, 0.72, 0.42, 0.92, 0.65, 1.0, 0.82, 0.95, 0.72, 1.0, 0.62, 0.85,
  0.48, 0.68, 0.38, 0.28,
];

const RESEARCH_SOURCES = [
  "Google Scholar",
  "PubMed",
  "ClinicalTrials.gov",
  "NIH Grants",
];

const SOCIAL_DRAFT =
  '"Key breakthroughs in recombinant assays: what researchers should expect in Q3..."';

const HUB_NODES = [
  { id: "voice", label: "Voice", color: "#2ec4b6", angle: -90 },
  { id: "outreach", label: "Outreach", color: "#818cf8", angle: -30 },
  { id: "research", label: "Research", color: "#e8b04b", angle: 30 },
  { id: "social", label: "Social", color: "#f43f5e", angle: 90 },
  { id: "books", label: "Books", color: "#c084fc", angle: 150 },
  { id: "procure", label: "Procure", color: "#10b981", angle: 210 },
];

const MetisVoiceWidget = memo(() => (
  <div className="rounded-2xl bg-[#0e122e]/90 border border-white/[0.08] p-4 space-y-3">
    <div className="flex items-center justify-between text-[13.5px]">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
        <span className="font-semibold text-ivory">24/7 voice line</span>
      </div>
      <span className="text-teal text-[12.5px] font-medium">Synchronized</span>
    </div>

    <div className="flex items-center justify-center gap-1.5 h-9 py-1">
      {WAVE_BARS.map((val, i) => (
        <motion.span
          key={i}
          animate={{ scaleY: [0.3, 1, 0.35] }}
          transition={{
            duration: 0.95,
            repeat: Infinity,
            repeatType: "mirror",
            delay: i * 0.06,
            ease: "easeInOut",
          }}
          className="block w-1.5 bg-teal/90 rounded-full origin-center"
          style={{ height: `${Math.round(val * 26)}px` }}
        />
      ))}
    </div>

    <p className="text-[13px] text-mist/75">
      Caller: <span className="text-ivory/90">"Hi, I missed your call"</span>
    </p>

    <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between gap-2">
      <div>
        <span className="text-[14px] font-semibold text-ivory block">
          Dr. Aris Thorne
        </span>
        <span className="text-[12.5px] text-mist/65">BioTech Therapeutics</span>
      </div>
      <span className="text-[12.5px] text-teal font-semibold bg-teal/10 px-2.5 py-1 rounded-full border border-teal/25 shrink-0">
        98% match
      </span>
    </div>
  </div>
));

const MetisOutreachWidget = memo(() => (
  <div className="rounded-2xl bg-[#0e122e]/90 border border-white/[0.08] p-4 space-y-4">
    <div className="flex items-center justify-between text-[13.5px]">
      <span className="text-mist/85 font-medium">Reactivation flow 03</span>
      <span className="text-teal text-[12.5px] font-medium">Synchronized</span>
    </div>

    <div className="flex items-center justify-between px-1 py-1">
      {[
        { code: "E", label: "Email" },
        { code: "S", label: "SMS" },
        { code: "L", label: "LinkedIn" },
      ].map((ch, i) => (
        <React.Fragment key={ch.code}>
          <div className="flex flex-col items-center gap-1.5">
            <motion.div
              animate={{
                borderColor: [
                  "rgba(129,140,248,0.3)",
                  "rgba(129,140,248,0.9)",
                  "rgba(129,140,248,0.3)",
                ],
              }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                delay: i * 0.8,
              }}
              className="w-8 h-8 rounded-lg bg-[#818cf8]/15 border border-[#818cf8]/35 flex items-center justify-center text-[13px] font-bold text-[#818cf8]"
            >
              {ch.code}
            </motion.div>
            <span className="text-[12px] text-mist/70">{ch.label}</span>
          </div>
          {i < 2 && (
            <div className="flex-1 mx-2 relative h-5 flex items-center -mt-4">
              <div className="h-[1.5px] bg-white/15 w-full rounded-full" />
              <motion.div
                animate={{ left: ["0%", "88%"], opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.9,
                }}
                className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#818cf8] shadow-[0_0_10px_#818cf8]"
              />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>

    <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[13.5px]">
      <span className="text-mist/70">Open rate</span>
      <span className="text-[#818cf8] font-semibold bg-[#818cf8]/10 px-2.5 py-0.5 rounded-full border border-[#818cf8]/25 text-[12.5px]">
        78% open
      </span>
    </div>
  </div>
));

const MetisResearchWidget = memo(() => {
  const [activeSourceIdx, setActiveSourceIdx] = useState(2);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSourceIdx((prev) => (prev + 1) % RESEARCH_SOURCES.length);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="rounded-2xl bg-[#0e122e]/90 border border-white/[0.08] p-4 space-y-3.5">
      <div className="flex items-start justify-between gap-2">
        <span className="text-[13.5px] text-ivory/90 font-medium leading-snug">
          Target: oncology & biomarkers
        </span>
        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-gold bg-gold/10 px-2.5 py-0.5 rounded-full border border-gold/25 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
          Scanning
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {RESEARCH_SOURCES.map((src, sIdx) => {
          const isScanning = sIdx === activeSourceIdx;
          return (
            <span
              key={src}
              className={`text-[12px] px-2.5 py-1 rounded-lg border font-medium transition-all duration-300 ${
                isScanning
                  ? "bg-gold/20 text-gold border-gold/50 shadow-[0_0_12px_rgba(232,176,75,0.2)]"
                  : "bg-white/[0.03] text-mist/75 border-white/10"
              }`}
            >
              {src}
            </span>
          );
        })}
      </div>

      <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[13.5px]">
        <span className="text-mist/70">Verified lab directors</span>
        <span className="text-[18px] font-bold text-ivory tabular-nums">
          18
        </span>
      </div>
    </div>
  );
});

const MetisSocialWidget = memo(() => {
  const [typedLen, setTypedLen] = useState(42);

  useEffect(() => {
    const timer = setInterval(() => {
      setTypedLen((prev) => (prev >= SOCIAL_DRAFT.length ? 24 : prev + 1));
    }, 65);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="rounded-2xl bg-[#0e122e]/90 border border-white/[0.08] p-4 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <span className="text-[13.5px] text-mist/85 font-medium leading-snug">
          Voice: scientific & direct
        </span>
        <span className="text-[12px] font-semibold text-[#f43f5e] bg-[#f43f5e]/10 px-2.5 py-0.5 rounded-full border border-[#f43f5e]/25 shrink-0">
          AI synthesized
        </span>
      </div>

      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.07] text-[13.5px] text-ivory/90 leading-relaxed min-h-[72px]">
        <span>{SOCIAL_DRAFT.slice(0, typedLen)}</span>
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="inline-block w-[2px] h-3.5 bg-[#f43f5e] ml-0.5 align-middle"
        />
      </div>

      <div className="pt-1 flex items-center justify-between text-[13px]">
        <span className="text-mist/65">Auto-drafted</span>
        <span className="text-[#f43f5e] font-medium animate-pulse">
          Writing...
        </span>
      </div>
    </div>
  );
});

const MetisBooksWidget = memo(() => (
  <div className="rounded-2xl bg-[#0e122e]/90 border border-white/[0.08] p-4 space-y-2.5">
    <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
      <span className="text-[13.5px] font-semibold text-ivory">INV-2048</span>
      <span className="text-[12px] font-semibold text-[#c084fc] bg-[#c084fc]/10 px-2.5 py-0.5 rounded-full border border-[#c084fc]/25">
        Auto-prepared
      </span>
    </div>

    <div className="space-y-1.5 text-[13px] text-mist/80">
      <div className="flex items-center justify-between">
        <span>Recombinant assay kit ×2</span>
        <span className="tabular-nums text-ivory/90">$2,900.00</span>
      </div>
      <div className="flex items-center justify-between">
        <span>Custom glycan panel</span>
        <span className="tabular-nums text-ivory/90">$1,150.00</span>
      </div>
      <div className="flex items-center justify-between">
        <span>Cold-chain shipping</span>
        <span className="tabular-nums text-ivory/90">$200.00</span>
      </div>
    </div>

    <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between text-[14.5px] font-bold text-ivory">
      <span>Total</span>
      <span className="tabular-nums">$4,250.00</span>
    </div>

    <div className="flex items-center justify-between text-[12.5px] pt-0.5">
      <span className="text-mist/65">Due in 5 days</span>
      <span className="inline-flex items-center gap-1.5 text-gold font-medium">
        <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
        Approval pending
      </span>
    </div>
  </div>
));

const MetisProcureWidget = memo(() => (
  <div className="rounded-2xl bg-[#0e122e]/90 border border-white/[0.08] p-4 space-y-3.5">
    <div className="flex items-start justify-between gap-2">
      <div>
        <span className="text-[12.5px] text-mist/70 block">
          PO-8914 · Lab supplies
        </span>
        <span className="text-[14.5px] font-semibold text-ivory leading-snug block mt-0.5">
          Thermoscientific reagents
        </span>
      </div>
      <span className="text-[12px] font-semibold text-[#10b981] bg-[#10b981]/10 px-2.5 py-0.5 rounded-full border border-[#10b981]/25 shrink-0">
        Dispatched
      </span>
    </div>

    <div className="relative pt-6 pb-1 px-1">
      {/* Gliding Truck across full 0% -> 100% track */}
      <div className="relative h-5 mb-0.5">
        <motion.div
          initial={{ left: "2%", x: "-50%" }}
          animate={{ left: ["2%", "98%", "98%"], x: "-50%" }}
          transition={{
            duration: 4.2,
            times: [0, 0.82, 1],
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 text-[#10b981]"
        >
          <Truck size={15} />
        </motion.div>
      </div>

      <div className="relative h-[2px] bg-white/15 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: ["0%", "100%", "100%"] }}
          transition={{
            duration: 4.2,
            times: [0, 0.82, 1],
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="h-full bg-[#10b981] rounded-full shadow-[0_0_8px_#10b981]"
        />
      </div>
      <div className="flex items-center justify-between -mt-[6px]">
        <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] shadow-[0_0_8px_#10b981]" />
        <motion.span
          animate={{
            backgroundColor: ["#0e122e", "#10b981", "#10b981"],
            borderColor: ["rgba(255,255,255,0.3)", "#10b981", "#10b981"],
          }}
          transition={{
            duration: 4.2,
            times: [0, 0.41, 1],
            repeat: Infinity,
          }}
          className="w-2.5 h-2.5 rounded-full border"
        />
        <motion.span
          animate={{
            backgroundColor: ["#0e122e", "#0e122e", "#10b981", "#10b981"],
            borderColor: ["rgba(255,255,255,0.3)", "rgba(255,255,255,0.3)", "#10b981", "#10b981"],
          }}
          transition={{
            duration: 4.2,
            times: [0, 0.78, 0.84, 1],
            repeat: Infinity,
          }}
          className="w-2.5 h-2.5 rounded-full border"
        />
      </div>
    </div>

    <div className="flex items-center justify-between text-[13px] pt-1">
      <span className="text-mist/75">2/3 milestones cleared</span>
      <span className="text-[#10b981] font-medium">Arriving Thursday</span>
    </div>
  </div>
));

const AGENTS = [
  {
    id: "voice",
    name: "Metis Voice",
    category: "Calls & booking",
    description:
      "Answers, qualifies, books appointments, and follows up on missed calls around the clock.",
    accent: "#2ec4b6",
    accentBg: "bg-teal/15",
    accentBorder: "border-teal/30",
    accentText: "text-teal",
    glowColor: "rgba(46, 196, 182, 0.2)",
    Widget: MetisVoiceWidget,
  },
  {
    id: "outreach",
    name: "Metis Outreach",
    category: "Email & SMS",
    description:
      "Runs precise nurture, reactivation, and outbound sequences while keeping the human thread intact.",
    accent: "#818cf8",
    accentBg: "bg-[#818cf8]/15",
    accentBorder: "border-[#818cf8]/30",
    accentText: "text-[#818cf8]",
    glowColor: "rgba(129, 140, 248, 0.2)",
    Widget: MetisOutreachWidget,
  },
  {
    id: "research",
    name: "Metis Research",
    category: "Qualified leads",
    description:
      "Builds focused prospect lists across email, LinkedIn, and Google Scholar for life-science markets.",
    accent: "#e8b04b",
    accentBg: "bg-gold/15",
    accentBorder: "border-gold/30",
    accentText: "text-gold",
    glowColor: "rgba(232, 176, 75, 0.2)",
    Widget: MetisResearchWidget,
  },
  {
    id: "social",
    name: "Metis Social",
    category: "Content engine",
    description:
      "Plans, writes, and publishes useful content in your voice, then helps keep conversations moving.",
    accent: "#f43f5e",
    accentBg: "bg-[#f43f5e]/15",
    accentBorder: "border-[#f43f5e]/30",
    accentText: "text-[#f43f5e]",
    glowColor: "rgba(244, 63, 94, 0.2)",
    Widget: MetisSocialWidget,
  },
  {
    id: "books",
    name: "Metis Books",
    category: "Invoicing & ops",
    description:
      "Prepares invoices, tracks approvals, and keeps the financial follow-up visible and on time.",
    accent: "#c084fc",
    accentBg: "bg-[#c084fc]/15",
    accentBorder: "border-[#c084fc]/30",
    accentText: "text-[#c084fc]",
    glowColor: "rgba(192, 132, 252, 0.2)",
    Widget: MetisBooksWidget,
  },
  {
    id: "procure",
    name: "Metis Procure",
    category: "Purchasing",
    description:
      "Coordinates requests and purchasing workflows, tracking approval steps and delivery milestones.",
    accent: "#10b981",
    accentBg: "bg-[#10b981]/15",
    accentBorder: "border-[#10b981]/30",
    accentText: "text-[#10b981]",
    glowColor: "rgba(16, 185, 129, 0.2)",
    Widget: MetisProcureWidget,
  },
];

const Ensemble = () => {
  const [activeAgentId, setActiveAgentId] = useState(null);

  return (
    <section id="ensemble" className="relative py-24 md:py-32 wrapper select-none">
      {/* --- Section Header --- */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex justify-center gap-2 items-center px-4 py-1.5 rounded-full text-[14.5px] text-gold border border-gold/20 bg-gold/10 backdrop-blur-lg mb-4 font-semibold uppercase tracking-wider"
        >
          <Sparkles size={16} />
          <span>02. The Ensemble</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-semibold tracking-tight text-ivory leading-tight"
        >
          Specialists That Work Like{" "}
          <span className="text-teal font-light">One Team.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 text-mist/90 text-[17.5px] md:text-[19px] max-w-2xl mx-auto leading-relaxed"
        >
          Each Metis agent owns a dedicated life-science business routine.{" "}
          <span className="bg-gold/15 text-ivory px-1.5 py-0.5 rounded-md border-b border-gold/40">
            Shared context keeps every next step moving under your human-in-the-loop control.
          </span>
        </motion.p>
      </div>

      {/* --- Interactive 6-Agent Bento Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {AGENTS.map((agent, index) => {
          const isHovered = activeAgentId === agent.id;
          const Widget = agent.Widget;

          return (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              onMouseEnter={() => setActiveAgentId(agent.id)}
              onMouseLeave={() => setActiveAgentId(null)}
              onFocus={() => setActiveAgentId(agent.id)}
              onBlur={() => setActiveAgentId(null)}
              tabIndex={0}
              whileHover={{ y: -5 }}
              className="relative group rounded-[26px] p-6 md:p-7 flex flex-col justify-between overflow-hidden border border-white/10 bg-gradient-to-b from-[#161a3f]/85 via-[#111435]/90 to-[#0b0e27]/95 backdrop-blur-2xl transition-all duration-300 shadow-[0_20px_45px_-10px_rgba(0,0,0,0.5)] outline-none"
              style={{
                boxShadow: isHovered
                  ? `0 20px 40px -10px ${agent.glowColor}, 0 0 25px ${agent.glowColor}`
                  : undefined,
                borderColor: isHovered ? agent.accent : undefined,
              }}
            >
              {/* Outer Glow Halo */}
              <div
                className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full blur-3xl transition-opacity duration-300"
                style={{
                  background: agent.accent,
                  opacity: isHovered ? 0.25 : 0.06,
                }}
              />

              {/* Top: Category Pill, Title & Description */}
              <div className="relative z-10">
                <span
                  className={`inline-block text-[12.5px] font-semibold px-3 py-0.5 rounded-full ${agent.accentBg} ${agent.accentBorder} ${agent.accentText} border mb-3`}
                >
                  {agent.category}
                </span>

                <h3 className="text-xl font-bold text-ivory group-hover:text-white transition-colors">
                  {agent.name}
                </h3>

                <p className="mt-2 text-sm md:text-[15.5px] text-mist/80 leading-relaxed min-h-[54px]">
                  {agent.description}
                </p>
              </div>

              {/* Bottom: Isolated Live Micro-Simulation Widget */}
              <div className="relative z-10 mt-5">
                <Widget />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* --- Unified Shared Context Hub Card --- */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="mt-10 p-6 sm:p-10 rounded-[28px] border border-white/10 bg-gradient-to-r from-[#15193f]/90 via-[#111538]/95 to-[#15193f]/90 backdrop-blur-xl grid grid-cols-1 lg:grid-cols-12 items-center gap-8 text-left"
      >
        {/* Left: Interactive Circular Context Hub */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <div className="relative w-[260px] h-[260px] flex items-center justify-center">
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 260 260"
            >
              {HUB_NODES.map((node, nIdx) => {
                const rad = (node.angle * Math.PI) / 180;
                const x2 = 130 + Math.cos(rad) * 95;
                const y2 = 130 + Math.sin(rad) * 95;
                const isNodeActive = activeAgentId === node.id;

                return (
                  <g key={node.id}>
                    <line
                      x1="130"
                      y1="130"
                      x2={x2}
                      y2={y2}
                      stroke={
                        isNodeActive ? node.color : "rgba(255,255,255,0.16)"
                      }
                      strokeWidth={isNodeActive ? "2" : "1"}
                      strokeDasharray="4 4"
                    />
                    <motion.circle
                      r={isNodeActive ? "3.5" : "2.5"}
                      fill={node.color}
                      animate={{
                        cx: [130, x2],
                        cy: [130, y2],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        delay: nIdx * 0.35,
                        ease: "easeInOut",
                      }}
                    />
                  </g>
                );
              })}
            </svg>

            <motion.div
              animate={{
                boxShadow: [
                  "0 0 20px rgba(46,196,182,0.25)",
                  "0 0 38px rgba(46,196,182,0.5)",
                  "0 0 20px rgba(46,196,182,0.25)",
                ],
              }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 w-16 h-16 rounded-full bg-teal/20 border-2 border-teal/60 flex items-center justify-center"
            >
              <span className="text-[13.5px] font-bold text-ivory">
                Context
              </span>
            </motion.div>

            {HUB_NODES.map((node) => {
              const rad = (node.angle * Math.PI) / 180;
              const x = Math.cos(rad) * 95;
              const y = Math.sin(rad) * 95;
              const isNodeActive = activeAgentId === node.id;

              return (
                <button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => setActiveAgentId(node.id)}
                  onMouseLeave={() => setActiveAgentId(null)}
                  className="absolute z-10 w-12 h-12 rounded-full flex items-center justify-center text-[11.5px] font-semibold transition-all duration-300 cursor-pointer"
                  style={{
                    transform: `translate(${x}px, ${y}px) scale(${
                      isNodeActive ? 1.15 : 1
                    })`,
                    backgroundColor: isNodeActive
                      ? `${node.color}28`
                      : "#121638",
                    border: `1.5px solid ${
                      isNodeActive ? node.color : `${node.color}65`
                    }`,
                    color: isNodeActive ? "#fff" : node.color,
                    boxShadow: isNodeActive
                      ? `0 0 20px ${node.color}55`
                      : "none",
                  }}
                >
                  {node.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Narrative Copy */}
        <div className="lg:col-span-7 space-y-4">
          <h4 className="text-2xl md:text-[26px] font-bold text-ivory tracking-tight">
            Shared context across every routine
          </h4>
          <p className="text-[16px] md:text-[17px] text-mist/85 leading-relaxed max-w-xl">
            When Metis Research identifies a lead, Metis Outreach triggers the
            sequence, Metis Voice handles inbound calls, and Metis Books drafts
            the invoice—all without siloed data.
          </p>

          <div className="pt-1 flex items-center gap-2 text-gold text-[15px] font-semibold">
            <ShieldCheck size={18} />
            <span>Human-in-the-loop control</span>
          </div>

          <p className="text-[13.5px] text-mist/60">
            Hover or focus an agent above to see where it sits in the loop.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Ensemble;
