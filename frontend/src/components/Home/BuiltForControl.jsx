import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  controlSectionData,
  controlPillars,
} from "../../utils/builtForControlItems";

// Card 01 Interactive Widget: Approval before action
const ApprovalWidget = ({ mockData }) => {
  const [decision, setDecision] = useState("pending"); // "pending" | "approved" | "held"

  return (
    <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-[#0d112d]/90 border border-white/10 relative overflow-hidden shadow-inner">
      {/* Top Row: Action Type + Status Pill */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="text-[12.5px] font-medium text-mist/70 leading-snug">
          {mockData.actionType}
        </span>
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold border whitespace-nowrap ${
            decision === "approved"
              ? "bg-teal/15 border-teal/40 text-teal"
              : decision === "held"
              ? "bg-rose-500/15 border-rose-500/40 text-rose-300"
              : "bg-gold/10 border-gold/35 text-gold"
          }`}
        >
          {decision === "approved"
            ? "Approved"
            : decision === "held"
            ? "On hold"
            : mockData.statusPending}
        </span>
      </div>

      {/* Recipient + Amount */}
      <div className="space-y-2 mb-4">
        <p className="text-[14.5px] font-semibold text-ivory leading-snug">
          {mockData.recipient}
        </p>
        <div className="flex items-baseline gap-1.5">
          <span className="text-[24px] font-extrabold text-ivory tracking-tight">
            $24,500
          </span>
          <span className="text-[12.5px] font-medium text-mist/60">USD</span>
        </div>
      </div>

      {/* Approve Action + Hold Buttons */}
      <div className="grid grid-cols-2 gap-2.5">
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() =>
            setDecision(decision === "approved" ? "pending" : "approved")
          }
          className={`py-2.5 px-3 rounded-xl text-[13.5px] font-bold transition-all cursor-pointer ${
            decision === "approved"
              ? "bg-teal text-midnight shadow-[0_0_18px_rgba(46,196,182,0.45)]"
              : "bg-teal text-midnight hover:bg-[#3de2d3] shadow-[0_0_16px_rgba(46,196,182,0.3)]"
          }`}
        >
          {decision === "approved" ? "✓ Approved" : "Approve action"}
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setDecision(decision === "held" ? "pending" : "held")}
          className={`py-2.5 px-3 rounded-xl text-[13.5px] font-semibold border transition-all cursor-pointer ${
            decision === "held"
              ? "bg-rose-500/15 border-rose-500/40 text-rose-300"
              : "bg-white/[0.03] border-white/15 text-ivory/90 hover:bg-white/[0.08]"
          }`}
        >
          {decision === "held" ? "Held" : "Hold"}
        </motion.button>
      </div>

      {/* Bottom Caption */}
      <span className="mt-3 block text-[12.5px] text-mist/60">
        {decision === "approved"
          ? `Signed off by ${mockData.approver}`
          : decision === "held"
          ? "Paused for team review"
          : "Requires sign-off"}
      </span>
    </div>
  );
};

// Card 02 Interactive Widget: One source of context (Animated 3-Node Graph)
const ContextWidget = ({ modules }) => {
  const [activeMod, setActiveMod] = useState(0);

  const nodeColors = ["#e8b04b", "#818cf8", "#c084fc"];

  return (
    <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-[#0d112d]/90 border border-white/10 relative overflow-hidden shadow-inner">
      {/* Module Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {modules.map((m, idx) => {
          const isActive = activeMod === idx;
          return (
            <button
              key={m.name}
              type="button"
              onClick={() => setActiveMod(idx)}
              className={`py-1.5 px-3 rounded-xl text-[12.5px] font-medium border transition-all cursor-pointer ${
                isActive
                  ? "bg-teal/15 text-teal border-teal/50 shadow-[0_0_12px_rgba(46,196,182,0.18)]"
                  : "bg-white/[0.03] text-mist/75 border-white/10 hover:text-ivory hover:border-white/20"
              }`}
            >
              {m.name}
            </button>
          );
        })}
      </div>

      {/* Curved Dashed 3-Node Graph SVG */}
      <div className="relative h-20 w-full flex items-center justify-center my-2">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 260 70">
          {/* Curved Dashed Path */}
          <path
            d="M 35 35 Q 85 10, 130 35 T 225 35"
            fill="none"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Traveling Context Pulse Dot */}
          <motion.circle
            r="3"
            fill="#2ec4b6"
            animate={{
              cx: [35, 85, 130, 178, 225],
              cy: [35, 22, 35, 48, 35],
              opacity: [0, 1, 1, 1, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* 3 Interactive Nodes */}
          {[35, 130, 225].map((cx, idx) => {
            const isSelected = activeMod === idx;
            const color = nodeColors[idx];
            return (
              <g
                key={idx}
                onClick={() => setActiveMod(idx)}
                className="cursor-pointer"
              >
                {isSelected && (
                  <motion.circle
                    cx={cx}
                    cy={35}
                    r={16}
                    fill="none"
                    stroke={color}
                    strokeWidth="1.5"
                    animate={{ scale: [0.9, 1.35, 0.9], opacity: [0.6, 0.1, 0.6] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                  />
                )}
                <circle
                  cx={cx}
                  cy={35}
                  r={isSelected ? 10 : 7}
                  fill="#0d112d"
                  stroke={color}
                  strokeWidth={isSelected ? 2.5 : 1.8}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Stream Output */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeMod}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="pt-3 border-t border-white/[0.08] space-y-1.5"
        >
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="inline-flex items-center gap-1.5 text-teal font-semibold">
              <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
              {modules[activeMod].tag} stream
            </span>
            <span className="text-mist/55">Synced just now</span>
          </div>
          <p className="text-[13.5px] font-medium text-ivory/90">
            {modules[activeMod].detail}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

// Card 03 Interactive Widget: Clear next steps
const HandoffWidget = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(1);

  return (
    <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-[#0d112d]/90 border border-white/10 relative overflow-hidden shadow-inner space-y-2.5">
      {steps.map((step, idx) => {
        const isDone = idx < currentStep;
        const isCurrent = idx === currentStep;

        return (
          <div
            key={step.label}
            onClick={() => setCurrentStep(idx)}
            className={`p-3 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 ${
              isCurrent
                ? "bg-gold/[0.06] border-gold/45 shadow-[0_0_16px_rgba(232,176,75,0.12)]"
                : isDone
                ? "bg-white/[0.03] border-white/10"
                : "bg-white/[0.01] border-white/[0.06] opacity-75 hover:opacity-100"
            }`}
          >
            <div className="min-w-0">
              <div className="text-[14px] font-semibold text-ivory truncate">
                {step.label}
              </div>
              <div className="text-[12.5px] text-mist/65 mt-0.5">
                Owner: <span className="text-ivory/85">{step.owner}</span>
              </div>
            </div>

            <span
              className={`text-[11.5px] font-semibold px-2.5 py-0.5 rounded-full border shrink-0 ${
                isDone
                  ? "bg-teal/15 text-teal border-teal/35"
                  : isCurrent
                  ? "bg-gold/15 text-gold border-gold/40"
                  : "bg-white/5 text-mist/60 border-white/10"
              }`}
            >
              {isDone ? "Done" : isCurrent ? "In review" : "Waiting"}
            </span>
          </div>
        );
      })}

      <div className="pt-2 flex items-center justify-between text-[12.5px] text-mist/60">
        <span>Click a stage to hand it over</span>
        <span className="text-ivory/85 font-semibold">
          Stage {currentStep + 1} of {steps.length}
        </span>
      </div>
    </div>
  );
};

const BuiltForControl = () => {
  const { badgeNumber, badgeLabel, headingLine1, headingLine2, description } =
    controlSectionData;

  return (
    <section className="relative py-20 md:py-28 wrapper select-none">
      {/* --- Section Header --- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end mb-14 md:mb-16 text-left">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold text-teal bg-teal/10 border border-teal/20 backdrop-blur-lg">
            <span className="w-5 h-5 rounded-full border border-teal text-[12px] flex items-center justify-center font-mono font-bold">
              {badgeNumber}
            </span>
            <span className="tracking-wider uppercase text-[13px] font-bold">
              {badgeLabel}
            </span>
          </div>

          <h2 className="text-4xl md:text-[52px] font-semibold tracking-tight text-ivory leading-[1.1]">
            {headingLine1}
            <br />
            <span className="bg-gradient-to-r from-teal via-gold to-purple-400 bg-clip-text text-transparent font-medium">
              {headingLine2}
            </span>
          </h2>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 text-mist/85 text-[17px] md:text-[18px] leading-relaxed space-y-2.5"
        >
          <li className="flex items-start gap-2.5">
            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-teal shrink-0" />
            <span>{description}</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-teal shrink-0" />
            <span>
              Tailored for life-science teams requiring strict oversight on
              external communications and spend.
            </span>
          </li>
        </motion.ul>
      </div>

      {/* --- 3 Distinct Interactive Pillars Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
        {controlPillars.map((pillar, idx) => (
          <motion.div
            key={pillar.id}
            initial={{ opacity: 0, y: 35, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.12 * idx,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{ y: -4 }}
            className="group relative rounded-[28px] border border-white/10 bg-gradient-to-b from-[#161a3f]/90 via-[#111435]/95 to-[#0b0e27]/98 backdrop-blur-2xl p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col justify-between overflow-hidden text-left transition-colors duration-300 hover:border-white/20"
          >
            <div>
              <h3 className="text-[21px] font-bold text-ivory tracking-tight">
                {pillar.title}
              </h3>
              <p className="mt-2 text-[15px] text-mist/75 leading-relaxed min-h-[46px]">
                {pillar.description}
              </p>
            </div>

            <div>
              {pillar.interactiveType === "approval" && (
                <ApprovalWidget mockData={pillar.mockData} />
              )}
              {pillar.interactiveType === "context" && (
                <ContextWidget modules={pillar.modules} />
              )}
              {pillar.interactiveType === "handoff" && (
                <HandoffWidget steps={pillar.steps} />
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default BuiltForControl;
