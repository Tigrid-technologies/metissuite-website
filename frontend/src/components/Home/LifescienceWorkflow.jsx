import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check } from "lucide-react";
import {
  workflowSectionData,
  workflowSteps,
} from "../../utils/workflowItems";

const LifescienceWorkflow = () => {
  const [activeStep, setActiveStep] = useState(4); // Start on 05 (Quote to invoice) or cycle live
  const [isPaused, setIsPaused] = useState(false);

  const {
    badgeNumber,
    badgeLabel,
    headingStart,
    headingHighlight,
    description,
    bullets,
    cardFooter,
  } = workflowSectionData;

  // Auto-advance the running workflow every 3.6s unless user hovers/clicks
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % workflowSteps.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section className="relative py-20 md:py-28 wrapper select-none">
      {/* 2-Column Balanced Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* --- Left Column: Value Prop & Bullets --- */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 text-left space-y-6"
        >
          {/* Section Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold text-teal bg-teal/10 border border-teal/20 backdrop-blur-lg">
            <span className="w-5 h-5 rounded-full border border-teal text-[12px] flex items-center justify-center font-mono font-bold">
              {badgeNumber}
            </span>
            <span className="tracking-wider uppercase text-[13px] font-bold">
              {badgeLabel}
            </span>
          </div>

          {/* Main Headline */}
          <h2 className="text-4xl md:text-[52px] font-semibold tracking-tight text-ivory leading-[1.1]">
            {headingStart}{" "}
            <span className="text-teal font-light">{headingHighlight}</span>
          </h2>

          {/* Description */}
          <p className="text-mist/80 text-[17.5px] md:text-[18.5px] leading-relaxed">
            {description}
          </p>

          {/* Feature Bullets with Teal Checkmarks */}
          <ul className="space-y-3 pt-2">
            {bullets.map((bullet, i) => (
              <li
                key={i}
                className="flex items-baseline gap-3 text-[16px] text-ivory/90"
              >
                <div className="w-4 h-4 rounded-full bg-teal/15 text-teal flex items-center justify-center shrink-0 border border-teal/30">
                  <Check size={11} strokeWidth={3} />
                </div>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* --- Right Column: Interactive Running Workflow Card --- */}
        <motion.div
          initial={{ opacity: 0, x: 25, scale: 0.98 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex justify-center"
        >
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="w-full max-w-[520px] rounded-[26px] border border-white/10 bg-gradient-to-b from-[#161a3f]/95 via-[#111435]/95 to-[#0b0e27]/98 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.6)] overflow-hidden text-left"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-3 px-6 py-4 bg-[#121636]/90 border-b border-white/[0.08]">
              <div className="text-[13.5px] text-mist/75 truncate">
                Example workflow ·{" "}
                <span className="font-semibold text-ivory">
                  Conference lead to customer
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal/10 border border-teal/30 text-teal text-[12.5px] font-semibold shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
                Running
              </span>
            </div>

            {/* Vertical Stepper Timeline */}
            <div className="p-6 space-y-3 relative">
              {workflowSteps.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPast = idx < activeStep;
                const isLast = idx === workflowSteps.length - 1;

                return (
                  <div
                    key={step.number}
                    onClick={() => setActiveStep(idx)}
                    className="relative flex items-start gap-4 cursor-pointer group"
                  >
                    {/* Left Column: Numbered Badge + Connecting Vertical Line */}
                    <div className="relative flex flex-col items-center shrink-0">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono text-[13px] font-bold transition-all duration-300 z-10 ${
                          isActive
                            ? "bg-teal text-midnight shadow-[0_0_22px_rgba(46,196,182,0.65)] scale-105"
                            : isPast
                            ? "bg-[#152445] text-teal border border-teal/40"
                            : "bg-[#14193b] text-mist/70 border border-white/15 group-hover:border-teal/40"
                        }`}
                      >
                        {step.number}
                      </div>

                      {!isLast && (
                        <div
                          className={`w-[2px] absolute top-9 left-1/2 -translate-x-1/2 bg-white/10 overflow-hidden ${
                            isActive ? "-bottom-28" : "-bottom-5"
                          }`}
                        >
                          <div
                            className={`w-full h-full transition-colors duration-500 ${
                              isPast || isActive
                                ? "bg-gradient-to-b from-teal/80 to-teal/30 shadow-[0_0_8px_#2ec4b6]"
                                : "bg-transparent"
                            }`}
                          />
                        </div>
                      )}
                    </div>

                    {/* Right Column: Step Title, Agent & Expandable Detail */}
                    <div className="flex-1 min-w-0 pt-0.5">
                      <h4
                        className={`text-[16.5px] font-semibold transition-colors ${
                          isActive
                            ? "text-ivory"
                            : "text-ivory/85 group-hover:text-ivory"
                        }`}
                      >
                        {step.title}
                      </h4>
                      <span className="text-[13.5px] text-mist/65 block mt-0.5">
                        {step.agent}
                      </span>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: "easeOut" }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 p-3.5 rounded-xl bg-[#161c42]/90 border border-white/10 text-[14px] text-mist/90 leading-relaxed shadow-inner">
                              {step.details}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Footer Bar */}
            <div className="px-6 py-4 bg-[#101432]/90 border-t border-white/[0.08] space-y-1">
              <p className="text-[13.5px] text-mist/70">{cardFooter.message}</p>
              <p className="text-[14px] font-semibold text-gold">
                {cardFooter.checkpoint}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LifescienceWorkflow;
