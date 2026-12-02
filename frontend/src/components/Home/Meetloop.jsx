import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "motion/react";
import {
  QrCode,
  Wifi,
  Battery,
  RotateCcw,
  Check,
  Smartphone,
} from "lucide-react";
import { meetloopData } from "../../utils/meetloopItems";

const MobilePhoneMockup = ({ screenState, triggerTap, resetScan }) => {
  // 3D Perspective Tilt on Mouse Move
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-180, 180], [6, -6]);
  const rotateY = useTransform(x, [-180, 180], [-6, 6]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - (rect.left + rect.width / 2));
    y.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const isConnected = screenState === "connected";
  const isTapping = screenState === "tapping" || screenState === "ripple";
  const showRipple = screenState === "ripple";

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex flex-col items-center justify-center py-6 px-4 sm:px-8 select-none perspective-[1200px]"
    >
      {/* Concentric Ambient NFC Waves behind Phone */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {[1, 2, 3].map((ring) => (
          <motion.div
            key={ring}
            animate={{
              scale: [0.9, 1.35, 1.7],
              opacity: [0.3, 0.12, 0],
            }}
            transition={{
              duration: 3.4,
              repeat: Infinity,
              ease: "easeOut",
              delay: ring * 0.95,
            }}
            className="absolute w-[270px] h-[270px] sm:w-[340px] sm:h-[340px] rounded-full border border-teal/25"
          />
        ))}
      </div>

      {/* Compact Phone Chassis + Overlapping NFC Card & CRM Popover */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        className="relative z-10 w-[268px] sm:w-[285px]"
      >
        {/* Phone Frame */}
        <div className="relative min-h-[505px] rounded-[42px] p-2.5 border-[3px] border-[#2c3666] bg-gradient-to-b from-[#182046] via-[#101633] to-[#0c0f24] shadow-[0_30px_70px_rgba(0,0,0,0.85),0_0_45px_rgba(46,196,182,0.16)]">
          {/* Screen Display */}
          <div className="relative rounded-[34px] bg-gradient-to-b from-[#15193d] via-[#111435] to-[#0b0e27] p-4 pt-2.5 h-full min-h-[481px] flex flex-col justify-between overflow-hidden border border-white/10">
            {/* Dynamic Island */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full flex items-center justify-between px-2 z-20 border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1b234b]" />
              <span className="w-1.5 h-1.5 rounded-full bg-teal/60 animate-pulse" />
            </div>

            {/* Status Bar */}
            <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-mist/60 px-1 pt-0.5 mb-3">
              <span className="font-semibold text-ivory">9:41</span>
              <div className="flex items-center gap-1">
                <Wifi size={11} />
                <Battery size={12} />
              </div>
            </div>

            {/* Tap Ripple Burst Overlay */}
            <AnimatePresence>
              {showRipple && (
                <motion.div
                  key="tap-ripple"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
                >
                  {[0, 1, 2].map((r) => (
                    <motion.span
                      key={r}
                      initial={{ scale: 0.2, opacity: 0.9 }}
                      animate={{ scale: 2.8, opacity: 0 }}
                      transition={{
                        duration: 0.65,
                        delay: r * 0.12,
                        ease: "easeOut",
                      }}
                      className="absolute w-24 h-24 rounded-full border-2 border-teal shadow-[0_0_20px_#2ec4b6]"
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Phone Screen States */}
            <AnimatePresence mode="wait">
              {!isConnected ? (
                /* SCREEN 0: Ready to Tap / Scan */
                <motion.div
                  key="screen-ready"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col items-center text-center justify-between flex-1 py-3"
                >
                  {/* Top M Badge */}
                  <div className="w-9 h-9 rounded-xl bg-teal text-midnight font-extrabold text-[16px] flex items-center justify-center shadow-[0_0_18px_rgba(46,196,182,0.45)]">
                    M
                  </div>

                  {/* Center NFC Tap Reader Target */}
                  <div
                    onClick={triggerTap}
                    className="relative my-auto flex items-center justify-center cursor-pointer group"
                    title="Tap NFC card to connect"
                  >
                    {[1, 2].map((r) => (
                      <motion.span
                        key={r}
                        animate={{ scale: [0.85, 1.55], opacity: [0.5, 0] }}
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          delay: r * 0.85,
                          ease: "easeOut",
                        }}
                        className="absolute w-20 h-20 rounded-full border border-teal/50"
                      />
                    ))}
                    <div className="relative w-14 h-14 rounded-2xl bg-[#162048] border border-teal/50 flex items-center justify-center text-teal shadow-[0_0_20px_rgba(46,196,182,0.28)] group-hover:scale-105 transition-transform">
                      <Smartphone size={22} />
                    </div>
                  </div>

                  {/* Copy + Bottom CTA */}
                  <div className="w-full space-y-3">
                    <p className="text-[12px] text-mist/75 px-2 leading-relaxed">
                      Hold your NFC badge near the phone for instant follow-up.
                    </p>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={triggerTap}
                      className="w-full py-2.5 px-3 rounded-full bg-teal text-midnight font-bold text-[12.5px] flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(46,196,182,0.45)] cursor-pointer"
                    >
                      <span>
                        {isTapping ? "Connecting..." : "Tap to Connect (NFC / QR)"}
                      </span>
                    </motion.button>
                  </div>
                </motion.div>
              ) : (
                /* SCREEN 1: Connected with Alex */
                <motion.div
                  key="screen-connected"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col justify-between flex-1 py-1.5 text-center"
                >
                  <div className="space-y-1.5">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 420, damping: 20 }}
                      className="w-8 h-8 mx-auto rounded-xl bg-teal text-midnight flex items-center justify-center shadow-[0_0_16px_rgba(46,196,182,0.5)]"
                    >
                      <Check size={16} strokeWidth={3} />
                    </motion.div>
                    <h4 className="text-[17px] font-bold text-ivory leading-tight">
                      Connected with
                      <br />
                      Alex
                    </h4>
                    <p className="text-[11px] text-mist/75 leading-snug px-1">
                      Contact saved to your phone, and your details went back to
                      MetisSuite in the same tap.
                    </p>
                  </div>

                  {/* Alex Contact Card */}
                  <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-left space-y-0.5">
                    <div className="text-[13px] font-bold text-ivory">
                      Alex Rivera
                    </div>
                    <div className="text-[11px] text-mist/75">
                      Life-Science Solutions Lead
                    </div>
                    <div className="text-[11px] text-teal">
                      alex@metissuiteai.app
                    </div>
                  </div>

                  {/* Follow-up Card */}
                  <div className="p-2.5 rounded-xl bg-teal/10 border border-teal/25 text-left space-y-0.5">
                    <div className="text-[12px] font-semibold text-ivory">
                      Follow-up on its way
                    </div>
                    <p className="text-[11px] text-mist/80 leading-snug">
                      Recap citing the paper you discussed, approved in one click.
                    </p>
                  </div>

                  {/* Reset Button */}
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={resetScan}
                    className="w-full py-2 px-3 rounded-full bg-teal text-midnight font-bold text-[12px] flex items-center justify-center gap-1.5 shadow-[0_0_16px_rgba(46,196,182,0.4)] cursor-pointer"
                  >
                    <RotateCcw size={12} />
                    <span>Tap to Connect Again</span>
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Home Indicator */}
            <div className="w-20 h-1 bg-white/20 rounded-full mx-auto mt-1.5" />
          </div>
        </div>

        {/* --- Floating Glass NFC Smart Card (Slides & Taps onto Phone) --- */}
        <motion.div
          onClick={isConnected ? resetScan : triggerTap}
          initial={false}
          animate={
            screenState === "idle"
              ? {
                  x: 82,
                  y: -14,
                  rotate: -6,
                  scale: 1,
                  opacity: 1,
                }
              : isTapping
              ? {
                  x: 16,
                  y: -14,
                  rotate: 0,
                  scale: 0.95,
                  opacity: 1,
                }
              : {
                  x: 92,
                  y: -48,
                  rotate: 8,
                  scale: 0.88,
                  opacity: 0.95,
                }
          }
          whileHover={{ scale: screenState === "idle" ? 1.03 : 0.92 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="absolute top-[40%] left-0 z-20 w-[215px] sm:w-[228px] rounded-2xl border border-teal/40 bg-gradient-to-br from-[#16304c]/92 via-[#122244]/95 to-[#0d1633]/95 p-3.5 backdrop-blur-xl shadow-[0_20px_45px_rgba(0,0,0,0.65),0_0_25px_rgba(46,196,182,0.22)] cursor-pointer text-left"
        >
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded bg-teal text-midnight font-extrabold text-[10px] flex items-center justify-center">
                M
              </span>
              <span className="text-[11.5px] font-bold text-ivory">
                MetisSuite <span className="text-gold text-[9.5px]">AI</span>
              </span>
            </div>
            <Wifi size={13} className="text-teal rotate-90" />
          </div>

          <div className="flex items-end justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[13px] font-bold text-ivory truncate">
                Alex Rivera
              </div>
              <div className="text-[10.5px] text-teal font-medium truncate">
                Life-Science Solutions Lead
              </div>
              <div className="text-[10px] text-mist/70 mt-1.5 truncate">
                alex@metissuiteai.app
              </div>
            </div>

            <div className="p-1 rounded-lg bg-white text-midnight shrink-0 shadow-sm">
              <QrCode size={28} strokeWidth={2} />
            </div>
          </div>
        </motion.div>

        {/* --- Synced CRM Popover Card (Appears on Connected) --- */}
        <AnimatePresence>
          {isConnected && (
            <motion.div
              key="crm-popover"
              initial={{ opacity: 0, y: 18, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.92 }}
              transition={{ type: "spring", stiffness: 320, damping: 24, delay: 0.08 }}
              className="absolute bottom-12 -right-4 sm:-right-12 z-30 w-[215px] rounded-2xl border border-teal/40 bg-[#12173a]/95 p-3.5 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.75),0_0_25px_rgba(46,196,182,0.2)] text-left"
            >
              <div className="text-[11.5px] font-bold text-ivory pb-1.5 mb-1.5 border-b border-white/10">
                Alex's CRM · <span className="text-teal">New lead</span>
              </div>
              <div className="text-[11.5px] font-medium text-ivory/90 leading-snug mb-2.5">
                Dr. Lina Okafor · Translational Oncology Lab
              </div>
              <div className="space-y-1 text-[11px]">
                <div className="flex items-center justify-between">
                  <span className="text-mist/65">Lead score</span>
                  <span className="font-bold text-teal">87</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-mist/65">Routed to</span>
                  <span className="font-semibold text-gold">Metis Outreach</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-mist/65">Source</span>
                  <span className="text-mist/85">MeetLoop tap</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

const Meetloop = () => {
  const { header, features } = meetloopData;
  const [activeFeature, setActiveFeature] = useState(0);
  const [screenState, setScreenState] = useState("idle"); // "idle" | "tapping" | "ripple" | "connected"
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  const triggerTap = () => {
    if (screenState !== "idle") return;
    clearTimers();
    setScreenState("tapping");

    const t1 = setTimeout(() => setScreenState("ripple"), 380);
    const t2 = setTimeout(() => setScreenState("connected"), 950);
    timersRef.current = [t1, t2];
  };

  const resetScan = () => {
    clearTimers();
    setScreenState("idle");
  };

  const isConnectedOrTapping = screenState !== "idle";

  return (
    <section className="relative py-20 md:py-28 wrapper select-none">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Compact Interactive Phone + NFC Card Slide/Tap + Ripple */}
        <div className="lg:col-span-6 flex justify-center order-2 lg:order-1">
          <MobilePhoneMockup
            screenState={screenState}
            triggerTap={triggerTap}
            resetScan={resetScan}
          />
        </div>

        {/* Right Column: Copy & Feature Highlights */}
        <div className="lg:col-span-6 text-left space-y-6 order-1 lg:order-2">
          {/* Section Pill */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold text-teal bg-teal/10 border border-teal/20 backdrop-blur-lg"
          >
            <span className="w-5 h-5 rounded-full border border-teal text-[12px] flex items-center justify-center font-mono font-bold">
              {header.badgeNumber}
            </span>
            <span className="tracking-wider uppercase text-[13px] font-bold">
              {header.badgeLabel}
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-[52px] font-semibold tracking-tight text-ivory leading-[1.1]"
          >
            {header.headingStart}{" "}
            <span className="text-teal font-light">
              {header.headingHighlight}
            </span>
          </motion.h2>

          {/* Bullet Highlights */}
          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-2 text-mist/85 text-[17px] md:text-[18px] leading-relaxed max-w-xl"
          >
            <li className="flex items-start gap-2.5">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-teal shrink-0" />
              <span>{header.description}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-teal shrink-0" />
              <span>
                Built for life-science summits—zero lost business cards or
                delayed follow-ups.
              </span>
            </li>
          </motion.ul>

          {/* Screen Mode Toggle Pills */}
          <div className="flex items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={resetScan}
              className={`px-4 py-1.5 rounded-full text-[13.5px] font-semibold transition-all cursor-pointer ${
                !isConnectedOrTapping
                  ? "bg-teal/20 text-teal border border-teal/50 shadow-sm"
                  : "bg-white/[0.03] border border-white/10 text-mist/65 hover:text-ivory"
              }`}
            >
              1. Tap to scan
            </button>
            <button
              type="button"
              onClick={triggerTap}
              className={`px-4 py-1.5 rounded-full text-[13.5px] font-semibold transition-all cursor-pointer ${
                isConnectedOrTapping
                  ? "bg-teal/20 text-teal border border-teal/50 shadow-sm"
                  : "bg-white/[0.03] border border-white/10 text-mist/65 hover:text-ivory"
              }`}
            >
              2. Auto-synced
            </button>
          </div>

          {/* 3 Interactive Feature Rows */}
          <div className="space-y-3 pt-1">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              const isSelected = activeFeature === idx;

              return (
                <motion.div
                  key={feat.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.25 + idx * 0.1 }}
                  onClick={() => setActiveFeature(idx)}
                  className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "bg-gradient-to-r from-teal/15 via-[#161b40]/90 to-[#0e122d]/95 border-teal/40 shadow-[0_0_20px_rgba(46,196,182,0.15)]"
                      : "bg-[#14183a]/40 border-white/[0.07] hover:border-white/15 hover:bg-[#161a40]/60"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-transform duration-200"
                      style={{
                        color: feat.color,
                        borderColor: `${feat.color}40`,
                        backgroundColor: `${feat.color}18`,
                      }}
                    >
                      <Icon size={19} strokeWidth={2} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-[17px] font-semibold text-ivory">
                          {feat.title}
                        </h4>
                        <span
                          className="text-[13px] font-mono px-2.5 py-0.5 rounded-full border shrink-0"
                          style={{
                            color: feat.color,
                            borderColor: `${feat.color}35`,
                            backgroundColor: `${feat.color}12`,
                          }}
                        >
                          {feat.tag}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[15.5px] text-mist/80 leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Meetloop;
