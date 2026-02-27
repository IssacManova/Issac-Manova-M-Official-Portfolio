import React, { useEffect, useState, useRef } from "react";

const NUM_PARTICLES = 60;

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

function generateParticles() {
  return Array.from({ length: NUM_PARTICLES }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: randomBetween(1.5, 4),
    duration: randomBetween(3, 8),
    delay: randomBetween(0, 5),
    opacity: randomBetween(0.3, 1),
  }));
}

export default function Preloader({ onDone }) {
  const [phase, setPhase] = useState("enter"); // enter | glitch | exit
  const [progress, setProgress] = useState(0);
  const [glitch, setGlitch] = useState(false);
  const [particles] = useState(generateParticles);
  const raf = useRef(null);
  const startRef = useRef(null);
  const TOTAL = 2800; // ms for loading bar

  // Progress bar
  useEffect(() => {
    startRef.current = performance.now();
    function tick(now) {
      const elapsed = now - startRef.current;
      const pct = Math.min((elapsed / TOTAL) * 100, 100);
      setProgress(pct);
      if (pct < 100) {
        raf.current = requestAnimationFrame(tick);
      }
    }
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  // Glitch bursts
  useEffect(() => {
    const intervals = [600, 1300, 2100, 2500];
    const timers = intervals.map((t) =>
      setTimeout(() => {
        setGlitch(true);
        setTimeout(() => setGlitch(false), 120);
      }, t)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  // Exit fade
  useEffect(() => {
    const exitTimer = setTimeout(() => setPhase("exit"), TOTAL + 100);
    const doneTimer = setTimeout(() => onDone && onDone(), TOTAL + 1100);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  const name = "ISSAC MANOVA";
  const subtitle = "PORTFOLIO";

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "linear-gradient(135deg, #0a0a1a 0%, #0d0d2b 50%, #0a0a1a 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        transition: phase === "exit" ? "opacity 0.9s ease, transform 1s ease" : "opacity 0.6s ease",
        opacity: phase === "exit" ? 0 : 1,
        transform: phase === "exit" ? "scale(1.06)" : "scale(1)",
        pointerEvents: phase === "exit" ? "none" : "all",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Rajdhani:wght@300;400&display=swap');

        @keyframes floatParticle {
          0% { transform: translateY(0px) translateX(0px); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-120px) translateX(40px); opacity: 0; }
        }
        @keyframes orbitRing {
          from { transform: rotateX(65deg) rotateZ(0deg); }
          to   { transform: rotateX(65deg) rotateZ(360deg); }
        }
        @keyframes orbitRing2 {
          from { transform: rotateX(65deg) rotateZ(60deg); }
          to   { transform: rotateX(65deg) rotateZ(420deg); }
        }
        @keyframes pulseCoreGlow {
          0%, 100% { box-shadow: 0 0 30px 8px rgba(139,92,246,0.6), 0 0 60px 20px rgba(139,92,246,0.2); }
          50%       { box-shadow: 0 0 50px 16px rgba(99,102,241,0.9), 0 0 100px 40px rgba(99,102,241,0.3); }
        }
        @keyframes spinCore {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes scanline {
          0%   { top: -10%; }
          100% { top: 110%; }
        }
        @keyframes letterIn {
          0%   { opacity: 0; transform: translateY(40px) skewX(-10deg); }
          100% { opacity: 1; transform: translateY(0) skewX(0deg); }
        }
        @keyframes subtitleIn {
          0%   { opacity: 0; letter-spacing: 0.8em; }
          100% { opacity: 1; letter-spacing: 0.4em; }
        }
        @keyframes progressGlow {
          0%, 100% { box-shadow: 0 0 8px rgba(139,92,246,0.7); }
          50%       { box-shadow: 0 0 20px rgba(139,92,246,1); }
        }
        @keyframes glitchShift {
          0%   { clip-path: inset(40% 0 61% 0); transform: translate(-4px, 2px); }
          20%  { clip-path: inset(92% 0 1% 0);  transform: translate(4px, -2px); }
          40%  { clip-path: inset(43% 0 1% 0);  transform: translate(0, 3px); }
          60%  { clip-path: inset(25% 0 58% 0); transform: translate(-3px, 0); }
          80%  { clip-path: inset(54% 0 7% 0);  transform: translate(3px, -1px); }
          100% { clip-path: inset(58% 0 43% 0); transform: translate(-4px, 2px); }
        }
        @keyframes cornerPulse {
          0%,100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
      `}</style>

      {/* Floating particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            borderRadius: "50%",
            background: `hsla(${250 + p.id * 3}, 80%, 70%, ${p.opacity})`,
            animation: `floatParticle ${p.duration}s ${p.delay}s ease-in-out infinite`,
          }}
        />
      ))}

      {/* Scanline sweep */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          height: "2px",
          background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.15), transparent)",
          animation: "scanline 3s linear infinite",
          pointerEvents: "none",
        }}
      />

      {/* Corner brackets */}
      {[
        { top: 24, left: 24, borderRight: "none", borderBottom: "none" },
        { top: 24, right: 24, borderLeft: "none", borderBottom: "none" },
        { bottom: 24, left: 24, borderRight: "none", borderTop: "none" },
        { bottom: 24, right: 24, borderLeft: "none", borderTop: "none" },
      ].map((style, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 36,
            height: 36,
            border: "2px solid rgba(139,92,246,0.6)",
            animation: `cornerPulse 2s ${i * 0.2}s ease-in-out infinite`,
            ...style,
          }}
        />
      ))}

      {/* 3D orbit ring visual */}
      <div style={{ position: "relative", width: 200, height: 200, marginBottom: 40, perspective: 600, perspectiveOrigin: "50% 50%" }}>
        {/* Outer orbit */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            border: "2px solid transparent",
            borderTop: "2px solid rgba(139,92,246,0.8)",
            borderRight: "2px solid rgba(99,102,241,0.4)",
            transformOrigin: "50% 50%",
            animation: "orbitRing 3s linear infinite",
          }}
        />
        {/* Middle orbit */}
        <div
          style={{
            position: "absolute",
            inset: 20,
            borderRadius: "50%",
            border: "1.5px solid transparent",
            borderBottom: "1.5px solid rgba(167,139,250,0.7)",
            borderLeft: "1.5px solid rgba(167,139,250,0.3)",
            animation: "orbitRing2 2s linear infinite",
          }}
        />
        {/* Core */}
        <div
          style={{
            position: "absolute",
            inset: 50,
            borderRadius: "50%",
            background: "radial-gradient(circle, #a78bfa 0%, #7c3aed 50%, #4c1d95 100%)",
            animation: "pulseCoreGlow 2s ease-in-out infinite",
          }}
        >
          {/* Spinning inner cross */}
          <div
            style={{
              position: "absolute",
              inset: "25%",
              animation: "spinCore 1.2s linear infinite",
              borderRadius: 4,
              background: "linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.6) 50%, transparent 60%), linear-gradient(-45deg, transparent 40%, rgba(255,255,255,0.4) 50%, transparent 60%)",
            }}
          />
        </div>
      </div>

      {/* Main title with glitch */}
      <div style={{ position: "relative", marginBottom: 10 }}>
        <h1
          style={{
            fontFamily: "'Orbitron', monospace",
            fontWeight: 900,
            fontSize: "clamp(2rem, 6vw, 4rem)",
            color: "#e2d9f3",
            letterSpacing: "0.15em",
            margin: 0,
            textShadow: "0 0 20px rgba(139,92,246,0.8), 0 0 40px rgba(139,92,246,0.4)",
            animation: "letterIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) both",
          }}
        >
          {name}
        </h1>
        {/* Glitch layers */}
        {glitch && (
          <>
            <h1
              aria-hidden
              style={{
                fontFamily: "'Orbitron', monospace",
                fontWeight: 900,
                fontSize: "clamp(2rem, 6vw, 4rem)",
                color: "#f0abfc",
                letterSpacing: "0.15em",
                margin: 0,
                position: "absolute",
                top: 0,
                left: 0,
                animation: "glitchShift 0.12s steps(1) infinite",
                opacity: 0.85,
              }}
            >
              {name}
            </h1>
            <h1
              aria-hidden
              style={{
                fontFamily: "'Orbitron', monospace",
                fontWeight: 900,
                fontSize: "clamp(2rem, 6vw, 4rem)",
                color: "#67e8f9",
                letterSpacing: "0.15em",
                margin: 0,
                position: "absolute",
                top: 0,
                left: 3,
                animation: "glitchShift 0.1s steps(2) infinite reverse",
                opacity: 0.6,
              }}
            >
              {name}
            </h1>
          </>
        )}
      </div>

      {/* Subtitle */}
      <p
        style={{
          fontFamily: "'Rajdhani', sans-serif",
          fontWeight: 300,
          fontSize: "clamp(0.8rem, 2vw, 1.1rem)",
          color: "rgba(167,139,250,0.8)",
          letterSpacing: "0.4em",
          margin: "0 0 48px",
          animation: "subtitleIn 1.2s 0.3s ease-out both",
        }}
      >
        {subtitle}
      </p>

      {/* Progress bar */}
      <div style={{ width: "min(320px, 70vw)", position: "relative" }}>
        {/* Track */}
        <div
          style={{
            height: 3,
            borderRadius: 8,
            background: "rgba(255,255,255,0.08)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              borderRadius: 8,
              background: "linear-gradient(90deg, #6d28d9, #a78bfa, #c4b5fd)",
              transition: "width 0.08s linear",
              animation: "progressGlow 1.5s ease-in-out infinite",
            }}
          />
          {/* Shimmer */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: `${progress - 4}%`,
              width: "8%",
              height: "100%",
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)",
              filter: "blur(1px)",
              transition: "left 0.08s linear",
            }}
          />
        </div>

        {/* Percentage label */}
        <div
          style={{
            marginTop: 12,
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "'Rajdhani', sans-serif",
            fontSize: "0.75rem",
            color: "rgba(167,139,250,0.6)",
            letterSpacing: "0.1em",
          }}
        >
          <span>INITIALIZING</span>
          <span>{Math.floor(progress)}%</span>
        </div>
      </div>
    </div>
  );
}