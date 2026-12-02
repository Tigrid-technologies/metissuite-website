import React from "react";
import { BrainCircuit, CheckCircle2, ShieldCheck, ArrowDown } from "lucide-react";
import HeroDashboard from "../components/Home/HeroDashboard";
import OperatingLayer from "../components/Home/OperatingLayer";
import Ensemble from "../components/Home/Ensemble";
import LifescienceWorkflow from "../components/Home/LifescienceWorkflow";
import Meetloop from "../components/Home/Meetloop";
import BuiltForControl from "../components/Home/BuiltForControl";
import CallToAction from "../components/shared/CallToAction";

const dailyCapabilities = [
  {
    title: "Finds your best leads",
    desc: "Searches PubMed, Google Scholar and LinkedIn for the right scientists",
    color: "#e8b04b",
  },
  {
    title: "Follows up for you",
    desc: "Sends personal emails, texts and LinkedIn messages on time",
    color: "#818cf8",
  },
  {
    title: "Answers every call",
    desc: "Picks up 24/7, qualifies callers and books meetings",
    color: "#2ec4b6",
  },
  {
    title: "Gets you paid",
    desc: "Prepares invoices and politely chases late payments",
    color: "#c084fc",
  },
  {
    title: "Keeps the lab stocked",
    desc: "Raises purchase orders and tracks every delivery",
    color: "#10b981",
  },
  {
    title: "Writes in your voice",
    desc: "Plans and drafts posts your scientific audience will read",
    color: "#f43f5e",
  },
];

const Home = () => {
  const scrollToLive = () => {
    const el = document.getElementById("hero-dashboard");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center pt-8 pb-24">
      {/* Hero Section */}
      <div className="wrapper text-center w-full max-w-5xl mx-auto">
        <div className="inline-flex justify-center gap-2 items-center px-5 py-1.5 rounded-full text-[15px] text-gold border border-gold/20 bg-gold/10 backdrop-blur-lg">
          <span>
            <BrainCircuit size={19} strokeWidth={1.5} />
          </span>
          <span>AI operations for biotech & life science</span>
        </div>
        <h1 className="text-[40px] md:text-[64px] tracking-tight leading-tight mt-5 max-w-[80%] mx-auto">
          One intelligent{" "}
          <span className="text-transparent font-extrabold moving-gradient bg-clip-text ">
            suite
          </span>
          .<span className="border-b-5">Every part of your business</span>,{" "}
          <span className="text-transparent font-extrabold moving-gradient bg-clip-text ">
            playing in time.
          </span>
        </h1>
        <p className="w-[95%] md:w-[82%] mx-auto mt-6 text-ivory/95 text-[19px] md:text-[23px] font-medium leading-relaxed">
          MetisSuiteAI is{" "}
          <span className="bg-gold/15 text-ivory px-1.5 py-0.5 rounded-md border-b border-gold/40">
            one AI team
          </span>{" "}
          that runs your{" "}
          <span className="bg-gold/15 text-ivory px-1.5 py-0.5 rounded-md border-b border-gold/40">
            sales, marketing, invoicing and purchasing
          </span>{" "}
          for you, built for biotech and life-science companies,{" "}
          <span className="bg-gold/15 text-ivory px-1.5 py-0.5 rounded-md border-b border-gold/40">
            with you in control.
          </span>
        </p>

        {/* Daily Capabilities Grid */}
        <div className="mt-10">
          <p className="text-teal text-[16px] md:text-[17px] font-semibold tracking-wide mb-5">
            What it does for you, every day
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-left">
            {dailyCapabilities.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 p-4 rounded-2xl bg-[#161b40]/65 border border-white/10 hover:border-white/20 backdrop-blur-xl transition-colors"
              >
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 border"
                  style={{
                    color: item.color,
                    backgroundColor: `${item.color}1a`,
                    borderColor: `${item.color}55`,
                  }}
                >
                  <CheckCircle2 size={15} strokeWidth={2.2} />
                </div>
                <div>
                  <h3 className="text-[16px] font-semibold text-ivory leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[14.5px] text-mist/75 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Control Guarantee Banner */}
          <div className="mt-4 rounded-2xl border border-dashed border-gold/40 bg-gold/[0.06] px-5 py-3.5 flex items-center justify-center gap-2.5 text-[15px] md:text-[16px] backdrop-blur-lg">
            <ShieldCheck size={19} className="text-gold shrink-0" />
            <p className="text-mist/90 leading-snug">
              <strong className="text-gold font-semibold">You stay in charge.</strong>{" "}
              Nothing important (a message, a quote or a payment) goes out without your approval.
            </p>
          </div>

          {/* Watch It Work Live CTA */}
          <div className="mt-7 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={scrollToLive}
              className="px-7 py-3 rounded-full border border-white/20 bg-white/[0.04] hover:bg-teal/15 hover:border-teal/50 text-ivory font-semibold text-[16px] transition-all cursor-pointer shadow-[0_0_25px_rgba(46,196,182,0.12)]"
            >
              Watch it work live
            </button>
            <button
              type="button"
              onClick={scrollToLive}
              className="inline-flex items-center gap-1.5 text-[14.5px] text-mist/70 hover:text-teal transition-colors cursor-pointer"
            >
              <ArrowDown size={14} />
              <span>See Metis run a real routine below</span>
            </button>
          </div>
        </div>

        {/* Hero Dashboard UI Card */}
        <div id="hero-dashboard" className="scroll-mt-24">
          <HeroDashboard />
        </div>
      </div>

      {/* 01. The Operating Layer Section with Marquee Ribbon */}
      <OperatingLayer />

      {/* 02. The Ensemble Section */}
      <Ensemble />

      {/* 03. Life-Science Ready Workflow Section */}
      <LifescienceWorkflow />

      {/* 04. Metis Meetloop Section */}
      <Meetloop />

      {/* 05. Built For Control Section */}
      <BuiltForControl />

      {/* Shared Call To Action */}
      <CallToAction />
    </div>
  );
};

export default Home;
