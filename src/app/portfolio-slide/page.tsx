"use client";

import { useState } from "react";
import { Zap, Search, AlertTriangle, CheckCircle2, Play, Home, RefreshCcw, User } from "lucide-react";

/* ─── Mini iPhone Frame ─────────────────────────────────────────── */
function IPhoneFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`relative flex flex-col ${className}`}
      style={{
        width: 200,
        height: 420,
        borderRadius: 36,
        background: "#fff",
        border: "8px solid #1A1A1A",
        boxShadow:
          "0 0 0 1px #333, inset 0 0 0 1px #444, 0 32px 64px rgba(0,0,0,0.28), 0 8px 16px rgba(0,0,0,0.16)",
        overflow: "hidden",
      }}
    >
      {/* Dynamic Island */}
      <div
        style={{
          position: "absolute",
          top: 10,
          left: "50%",
          transform: "translateX(-50%)",
          width: 72,
          height: 22,
          borderRadius: 12,
          background: "#1A1A1A",
          zIndex: 10,
        }}
      />
      <div className="flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

/* ─── Screen A: Search Screen ───────────────────────────────────── */
function SearchScreen() {
  return (
    <div
      className="w-full h-full flex flex-col"
      style={{ background: "#EDF4EB", fontFamily: "inherit" }}
    >
      {/* Status bar spacer */}
      <div style={{ height: 40 }} />

      <div className="flex-1 px-3 flex flex-col gap-3">
        {/* Header */}
        <div>
          <p style={{ color: "#5C7A5C", fontSize: 9 }}>Hi there! 👋</p>
          <p style={{ color: "#1A3A1A", fontSize: 14, fontWeight: 700, lineHeight: 1.2 }}>
            What are you<br />craving?
          </p>
        </div>

        {/* Search bar */}
        <div
          className="flex items-center gap-1.5 rounded-xl px-2.5 py-2"
          style={{ background: "#fff", border: "1px solid #C8E6C9" }}
        >
          <Search size={11} color="#9CB99C" />
          <span style={{ color: "#9CB99C", fontSize: 10 }}>Search for a craving...</span>
        </div>

        {/* Quick tags */}
        <div>
          <p style={{ color: "#5C7A5C", fontSize: 7, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>
            Quick Tags
          </p>
          <div className="flex flex-wrap gap-1">
            {["Salty 🧂", "Sweet 🍫", "Crunchy 🥨", "Late Night 🌙"].map((tag) => (
              <span
                key={tag}
                style={{
                  background: "#fff",
                  border: "1px solid #C8E6C9",
                  color: "#1A3A1A",
                  fontSize: 8,
                  borderRadius: 999,
                  padding: "2px 6px",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Protein rescue list */}
        <div>
          <div className="flex items-center gap-1 mb-1.5">
            <Zap size={9} color="#1B5E20" fill="#1B5E20" />
            <p style={{ color: "#1A3A1A", fontSize: 10, fontWeight: 700 }}>Protein Rescue</p>
          </div>
          {[
            { emoji: "🍳", name: "Egg whites + spinach omelette", g: 24 },
            { emoji: "🫘", name: "Edamame with sea salt", g: 18 },
            { emoji: "🐟", name: "Tuna lettuce wraps", g: 22 },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-2 rounded-xl px-2 py-1.5 mb-1"
              style={{ background: "#fff", border: "1px solid #C8E6C9" }}
            >
              <span style={{ fontSize: 14 }}>{item.emoji}</span>
              <p style={{ color: "#1A3A1A", fontSize: 8, fontWeight: 600, flex: 1, lineHeight: 1.3 }}>
                {item.name}
              </p>
              <span
                style={{
                  background: "#E8F5E9",
                  color: "#1B5E20",
                  fontSize: 7,
                  fontWeight: 700,
                  borderRadius: 999,
                  padding: "1px 5px",
                  whiteSpace: "nowrap",
                }}
              >
                +{item.g}g
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom nav */}
      <div
        className="flex justify-around items-center py-2 px-3"
        style={{ background: "#fff", borderTop: "1px solid #C8E6C9" }}
      >
        {/* Home — active state with green pill */}
        <div
          className="flex items-center gap-1"
          style={{
            background: "#1B5E20",
            borderRadius: 999,
            padding: "3px 8px",
            color: "#fff",
          }}
        >
          <Home size={9} />
          <span style={{ fontSize: 6, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>Home</span>
        </div>
        {/* My Swaps — inactive */}
        <div className="flex flex-col items-center gap-0.5" style={{ opacity: 0.45 }}>
          <RefreshCcw size={10} color="#9CB99C" />
          <span style={{ fontSize: 5.5, color: "#9CB99C", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Swaps</span>
        </div>
        {/* Profile — inactive */}
        <div className="flex flex-col items-center gap-0.5" style={{ opacity: 0.45 }}>
          <User size={10} color="#9CB99C" />
          <span style={{ fontSize: 5.5, color: "#9CB99C", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Profile</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Screen B: Protein Boost Flip Card Screen ─────────────────── */
function ProteinBoostScreen({ flipped = false }: { flipped?: boolean }) {
  return (
    <div
      className="w-full h-full flex flex-col"
      style={{ background: "#EDF4EB" }}
    >
      <div style={{ height: 40 }} />

      <div className="flex-1 px-3 flex flex-col gap-3">
        {/* Header */}
        <div className="flex items-center gap-2">
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: 8,
              background: "#E8F5E9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ fontSize: 10 }}>←</span>
          </div>
          <p style={{ color: "#1B5E20", fontSize: 12, fontWeight: 700 }}>The Better Choice</p>
        </div>

        {/* Comparison cards */}
        <div className="flex gap-2">
          {/* LEFT card — Your Craving */}
          <div style={{ flex: 1, background: "#fff", borderRadius: 16, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div
              style={{
                height: 60,
                background: "linear-gradient(135deg,#FFF8F0,#FFE5C8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                flexShrink: 0,
              }}
            >
              🍕
            </div>
            <div style={{ padding: "6px 8px 7px", display: "flex", flexDirection: "column", flex: 1 }}>
              <p style={{ color: "#9CB99C", fontSize: 6, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>Your Craving</p>
              <p style={{ color: "#1A3A1A", fontSize: 8, fontWeight: 700, marginTop: 1 }}>Pizza</p>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 2,
                  background: "#FFF0F0",
                  color: "#E53935",
                  fontSize: 6,
                  fontWeight: 700,
                  borderRadius: 999,
                  padding: "1px 4px",
                  alignSelf: "flex-start",
                  marginTop: "auto",
                }}
              >
                <AlertTriangle size={6} />
                High carb
              </span>
            </div>
          </div>

          {/* RIGHT card — Smart Swap */}
          <div
            style={{
              flex: 1,
              background: "#fff",
              borderRadius: 16,
              overflow: "hidden",
              outline: "2px solid #1B5E20",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                height: 60,
                background: "linear-gradient(135deg,#E8F5E9,#C8E6C9)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                flexShrink: 0,
              }}
            >
              🫓
            </div>
            <div style={{ padding: "6px 8px 7px", display: "flex", flexDirection: "column", flex: 1 }}>
              <p style={{ color: "#1B5E20", fontSize: 6, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>Smart Swap</p>
              <p style={{ color: "#1A3A1A", fontSize: 8, fontWeight: 700, marginTop: 1 }}>Ezekiel toast + cottage cheese</p>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 2,
                  background: "#E8F5E9",
                  color: "#1B5E20",
                  fontSize: 6,
                  fontWeight: 700,
                  borderRadius: 999,
                  padding: "1px 4px",
                  alignSelf: "flex-start",
                  marginTop: "auto",
                }}
              >
                <CheckCircle2 size={6} />
                High protein
              </span>
            </div>
          </div>
        </div>

        {/* Flip Card — animated 3D */}
        <div style={{ perspective: "600px", height: 88, flexShrink: 0 }}>
          <div
            style={{
              width: "100%",
              height: "100%",
              position: "relative",
              transformStyle: "preserve-3d",
              transition: "transform 0.65s cubic-bezier(0.4, 0, 0.2, 1)",
              transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
            }}
          >
            {/* FRONT */}
            <div
              style={{
                position: "absolute", inset: 0,
                backfaceVisibility: "hidden",
                background: "#1B5E20",
                borderRadius: 14,
                padding: "10px 12px",
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              <div className="flex items-center gap-1">
                <Zap size={9} color="#A5D6A7" fill="#A5D6A7" />
                <p style={{ color: "#A5D6A7", fontSize: 7, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  Want even more protein?
                </p>
                <span style={{ marginLeft: "auto", color: "#A5D6A7", fontSize: 6, opacity: 0.6 }}>Tap to flip</span>
              </div>
              <div className="flex items-center justify-between">
                <p style={{ color: "#fff", fontSize: 9, fontWeight: 600 }}>Add Greek yogurt as a dip</p>
                <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 999, padding: "2px 8px" }}>
                  <p style={{ color: "#fff", fontSize: 9, fontWeight: 700 }}>+17g</p>
                </div>
              </div>
            </div>

            {/* BACK */}
            <div
              style={{
                position: "absolute", inset: 0,
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                background: "#1B5E20",
                borderRadius: 14,
                padding: "10px 12px",
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              <div className="flex items-center gap-1">
                <Zap size={9} color="#A5D6A7" fill="#A5D6A7" />
                <p style={{ color: "#A5D6A7", fontSize: 7, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  Greek yogurt
                </p>
              </div>
              <p style={{ color: "rgba(255,255,255,0.88)", fontSize: 7.5, lineHeight: 1.45 }}>
                Greek yogurt delivers a complete amino acid profile with minimal fat, making it the perfect high-protein dip.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Save CTA */}
      <div style={{ padding: "8px 12px 16px", background: "#EDF4EB" }}>
        <div
          style={{
            background: "#1B5E20",
            borderRadius: 12,
            padding: "8px 0",
            textAlign: "center",
          }}
        >
          <p style={{ color: "#fff", fontSize: 9, fontWeight: 700 }}>Save to My Swaps</p>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Portfolio Slide ──────────────────────────────────────── */
export default function PortfolioSlide() {
  const [demoFlipped, setDemoFlipped] = useState(false);
  const [demoRunning, setDemoRunning] = useState(false);

  function runDemo() {
    if (demoRunning) return;
    setDemoRunning(true);
    setDemoFlipped(false);
    setTimeout(() => setDemoFlipped(true), 700);
    setTimeout(() => setDemoFlipped(false), 2800);
    setTimeout(() => setDemoRunning(false), 3800);
  }

  return (
    <div
      className="w-screen h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "#F0F7F1", position: "relative" }}
    >
      {/* Brand badge — bottom left */}
      <div
        style={{
          position: "absolute",
          bottom: 52,
          left: 72,
          display: "flex",
          alignItems: "center",
          gap: 10,
          zIndex: 20,
        }}
      >
        <span style={{ fontSize: 22 }}>🍎</span>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <p style={{ color: "#1A3A1A", fontSize: 13, fontWeight: 700, lineHeight: 1 }}>
            Swap This
          </p>
          <span style={{ color: "#C8E6C9", fontSize: 13, lineHeight: 1 }}>|</span>
          <p style={{ color: "#5C7A5C", fontSize: 12, lineHeight: 1 }}>
            Nutrition Portfolio
          </p>
        </div>
      </div>

      {/* Watch Demo button — bottom right */}
      <button
        onClick={runDemo}
        disabled={demoRunning}
        style={{
          position: "absolute",
          bottom: 28,
          right: 40,
          zIndex: 20,
          display: "flex",
          alignItems: "center",
          gap: 7,
          background: demoRunning ? "#5C7A5C" : "#1B5E20",
          color: "#fff",
          border: "none",
          borderRadius: 999,
          padding: "9px 18px",
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          cursor: demoRunning ? "default" : "pointer",
          transition: "background 0.3s",
          boxShadow: "0 4px 16px rgba(27,94,32,0.28)",
        }}
      >
        <Play size={11} fill="#fff" color="#fff" />
        {demoRunning ? "Playing…" : "Watch Demo"}
      </button>
      <div className="w-full max-w-6xl px-16 flex items-center gap-20">

        {/* LEFT — Copy */}
        <div className="flex-1 flex flex-col gap-5">
          {/* Eyebrow */}
          <div className="flex items-center gap-2">
            <div
              style={{ width: 28, height: 3, borderRadius: 2, background: "#1B5E20" }}
            />
            <p
              style={{
                color: "#1B5E20",
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
              }}
            >
              Case Study · Swap This
            </p>
          </div>

          {/* Title */}
          <h1
            style={{
              color: "#1A3A1A",
              fontSize: 44,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            The Problem:<br />
            <span style={{ color: "#1B5E20" }}>Cravings</span>
            <br />vs. Goals
          </h1>

          {/* Research sections */}
          <div className="flex flex-col gap-4">
            {[
              {
                label: "Market Gap",
                text: 'After analyzing top health apps, I discovered a lack of craving-focused tools. Most apps focus on restriction; none offer a direct "Swap" mechanism for emotional eating.',
              },
              {
                label: "Goal",
                text: "To build a mobile-first tool that converts high-calorie cravings into high-protein wins in under 3 seconds.",
              },
              {
                label: "The Result",
                text: "Successfully mapped 40+ common cravings to high-protein alternatives with 100% custom-coded interactive UI.",
              },
            ].map(({ label, text }) => (
              <div key={label} style={{ borderLeft: "2px solid #C8E6C9", paddingLeft: 14 }}>
                <p
                  style={{
                    color: "#1B5E20",
                    fontSize: 9,
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    marginBottom: 4,
                  }}
                >
                  {label}
                </p>
                <p style={{ color: "#5C7A5C", fontSize: 13, lineHeight: 1.65 }}>
                  {text}
                </p>
              </div>
            ))}
          </div>

          {/* Stats row */}
          <div className="flex gap-8">
            {[
              { value: "40+", label: "Food Swaps" },
              { value: "3", label: "Core Screens" },
              { value: "100%", label: "CSS Frames" },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col gap-0.5">
                <p
                  style={{
                    color: "#1B5E20",
                    fontSize: 30,
                    fontWeight: 800,
                    lineHeight: 1,
                  }}
                >
                  {value}
                </p>
                <p
                  style={{
                    color: "#5C7A5C",
                    fontSize: 11,
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                  }}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>

          {/* Tag pills */}
          <div className="flex flex-wrap gap-2">
            {["Next.js", "Tailwind CSS", "TypeScript", "Mobile-first"].map((tag) => (
              <span
                key={tag}
                style={{
                  background: "#fff",
                  border: "1px solid #C8E6C9",
                  color: "#1A3A1A",
                  fontSize: 11,
                  fontWeight: 600,
                  borderRadius: 999,
                  padding: "4px 12px",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT — Overlapping iPhone frames */}
        <div
          className="relative flex-shrink-0"
          style={{ width: 340, height: 460 }}
        >
          {/* Annotation: sits ABOVE the phones, points downward to flip card */}
          <div
            style={{
              position: "absolute",
              top: -54,
              right: 4,
              zIndex: 10,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 4,
              pointerEvents: "none",
            }}
          >
            <p
              style={{
                color: "#1B5E20",
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                opacity: 0.7,
                lineHeight: 1.35,
                textAlign: "right",
              }}
            >
              Interactive 3D Flip UI
            </p>
            {/* Arrow curving downward toward the flip card */}
            <svg
              width="32"
              height="52"
              viewBox="0 0 32 52"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ alignSelf: "flex-end", marginRight: 8 }}
            >
              <path
                d="M22 4 Q26 26 14 48"
                stroke="#1B5E20"
                strokeWidth="1"
                strokeLinecap="round"
                fill="none"
                opacity="0.5"
              />
              <path
                d="M8 42 L14 48 L20 43"
                stroke="#1B5E20"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                opacity="0.5"
              />
            </svg>
          </div>
          {/* Back frame — Search Screen — shifted left & down */}
          <div
            style={{
              position: "absolute",
              top: 40,
              left: 0,
              transform: "rotate(-4deg)",
              filter: "drop-shadow(0 24px 48px rgba(27,94,32,0.15))",
              zIndex: 1,
            }}
          >
            <IPhoneFrame>
              <SearchScreen />
            </IPhoneFrame>
          </div>

          {/* Front frame — Protein Boost Screen — shifted right & up */}
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              transform: "rotate(3deg)",
              filter: "drop-shadow(0 32px 64px rgba(27,94,32,0.22))",
              zIndex: 2,
            }}
          >
            <IPhoneFrame>
              <ProteinBoostScreen flipped={demoFlipped} />
            </IPhoneFrame>
          </div>
        </div>

      </div>
    </div>
  );
}
