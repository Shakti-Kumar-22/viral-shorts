import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const TechBg: React.FC<{ color?: string }> = ({ color = "#d97757" }) => {
  const frame = useCurrentFrame();
  const move = (frame * 1.2) % 70;
  return (
    <AbsoluteFill style={{ backgroundColor: "#09090b", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -100,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "70px 70px",
          transform: `translateY(${move}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "50%",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${color}33 0%, transparent 65%)`,
          transform: "translateX(-50%)",
        }}
      />
    </AbsoluteFill>
  );
};

const PopHeading: React.FC<{
  text: string;
  size?: number;
  color?: string;
  delay?: number;
}> = ({ text, size = 70, color = "#fff", delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 180 },
  });
  const opacity = interpolate(frame - delay, [0, 8], [0, 1], {
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        fontSize: size,
        fontWeight: 900,
        color,
        textAlign: "center",
        fontFamily: "sans-serif",
        lineHeight: 1.15,
        transform: `scale(${scale})`,
        opacity,
        padding: "0 45px",
        textShadow: "0 12px 30px rgba(0,0,0,0.8)",
      }}
    >
      {text}
    </div>
  );
};

const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardScale = spring({ frame: frame - 35, fps, config: { damping: 10 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <TechBg color="#d97757" />
      <PopHeading text="CHATGPT & GEMINI" size={52} color="#94a3b8" delay={0} />
      <div style={{ height: 25 }} />
      <PopHeading text="VS" size={90} color="#ef4444" delay={18} />
      <div style={{ height: 25 }} />
      <div
        style={{
          background: "linear-gradient(135deg, #d97757, #b45309)",
          padding: "30px 70px",
          borderRadius: 28,
          transform: `scale(${cardScale})`,
          boxShadow: "0 0 80px #d9775788",
        }}
      >
        <div
          style={{
            fontSize: 82,
            fontWeight: 900,
            color: "#fff",
            fontFamily: "sans-serif",
          }}
        >
          CLAUDE AI
        </div>
      </div>
      <div style={{ height: 40 }} />
      <PopHeading text="THE SILENT KILLER?" size={46} color="#fbbf24" delay={65} />
    </AbsoluteFill>
  );
};

const Scene2Writing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const box1 = spring({ frame: frame - 20, fps, config: { damping: 14 } });
  const box2 = spring({ frame: frame - 90, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 50 }}>
      <TechBg color="#3b82f6" />
      <PopHeading text="1. INSANO JAISI WRITING" size={58} color="#60a5fa" delay={0} />
      <div style={{ height: 50 }} />

      <div
        style={{
          width: "100%",
          background: "#1e293b",
          border: "2px solid #475569",
          borderRadius: 24,
          padding: 35,
          transform: `scale(${box1})`,
          marginBottom: 35,
        }}
      >
        <div style={{ color: "#94a3b8", fontSize: 28, fontWeight: 700, fontFamily: "sans-serif", marginBottom: 12 }}>
          🤖 OTHER AI (ROBOTIC)
        </div>
        <div style={{ color: "#e2e8f0", fontSize: 36, fontFamily: "sans-serif", lineHeight: 1.4 }}>
          "In today's fast-paced digital landscape, it is crucial to delve into..."
        </div>
      </div>

      <div
        style={{
          width: "100%",
          background: "#271a15",
          border: "3px solid #d97757",
          borderRadius: 24,
          padding: 35,
          transform: `scale(${box2})`,
          boxShadow: "0 0 50px #d9775744",
        }}
      >
        <div style={{ color: "#d97757", fontSize: 28, fontWeight: 800, fontFamily: "sans-serif", marginBottom: 12 }}>
          ✨ CLAUDE AI (NATURAL & HUMAN)
        </div>
        <div style={{ color: "#ffffff", fontSize: 38, fontWeight: 600, fontFamily: "sans-serif", lineHeight: 1.4 }}>
          "Seedhi baat: Achha content wahi hai jo padhne me asli lage."
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3Coding: React.FC = () => {
  const frame = useCurrentFrame();
  const codeText = `function buildApp() {\n  const ai = "Claude 3.7";\n  const bugs = 0;\n  return "Pro Website Ready!";\n}`;
  const charsShown = Math.floor(interpolate(frame, [20, 140], [0, codeText.length], { extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 50 }}>
      <TechBg color="#10b981" />
      <PopHeading text="2. CODING KA BAAP" size={64} color="#34d399" delay={0} />
      <div style={{ height: 45 }} />

      <div
        style={{
          width: "100%",
          background: "#0f172a",
          borderRadius: 24,
          border: "2px solid #334155",
          overflow: "hidden",
          boxShadow: "0 25px 70px rgba(0,0,0,0.9)",
        }}
      >
        <div style={{ display: "flex", gap: 14, padding: "20px 25px", background: "#1e293b" }}>
          <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#ef4444" }} />
          <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#f59e0b" }} />
          <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#10b981" }} />
          <span style={{ color: "#94a3b8", fontSize: 24, fontFamily: "monospace", marginLeft: 15 }}>app.tsx</span>
        </div>
        <pre
          style={{
            padding: 35,
            fontSize: 34,
            color: "#38bdf8",
            fontFamily: "monospace",
            lineHeight: 1.6,
            margin: 0,
            minHeight: 340,
            whiteSpace: "pre-wrap",
          }}
        >
          {codeText.slice(0, charsShown)}
          <span style={{ color: "#fbbf24" }}>|</span>
        </pre>
      </div>
      <div style={{ height: 40 }} />
      <PopHeading text="ZERO BUGS • FAST APPS" size={44} color="#e2e8f0" delay={120} />
    </AbsoluteFill>
  );
};

const Scene4Chart: React.FC = () => {
  const frame = useCurrentFrame();
  const bar1 = interpolate(frame, [15, 75], [0, 95], { extrapolateRight: "clamp" });
  const bar2 = interpolate(frame, [30, 90], [0, 92], { extrapolateRight: "clamp" });
  const bar3 = interpolate(frame, [45, 105], [0, 60], { extrapolateRight: "clamp" });

  const Row = ({ label, val, color }: { label: string; val: number; color: string }) => (
    <div style={{ width: "100%", marginBottom: 40 }}>
      <div style={{ display: "flex", justifyContent: "space-between", color: "#fff", fontSize: 36, fontWeight: 800, fontFamily: "sans-serif", marginBottom: 14 }}>
        <span>{label}</span>
        <span style={{ color }}>{Math.floor(val)}%</span>
      </div>
      <div style={{ width: "100%", height: 34, background: "#1e293b", borderRadius: 20, overflow: "hidden" }}>
        <div style={{ width: `${val}%`, height: "100%", background: color, borderRadius: 20 }} />
      </div>
    </div>
  );

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 60 }}>
      <TechBg color="#8b5cf6" />
      <PopHeading text="CLAUDE REPORT CARD" size={60} color="#c4b5fd" delay={0} />
      <div style={{ height: 60 }} />
      <Row label="CODING & LOGIC" val={bar1} color="#10b981" />
      <Row label="HUMAN WRITING" val={bar2} color="#d97757" />
      <Row label="IMAGE / LIVE WEB" val={bar3} color="#f59e0b" />
    </AbsoluteFill>
  );
};

const Scene5Outro: React.FC = () => (
  <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
    <TechBg color="#ef4444" />
    <PopHeading text="AAPKA FAVOURITE AI" size={62} color="#ffffff" delay={0} />
    <div style={{ height: 25 }} />
    <PopHeading text="KAUNSA HAI?" size={84} color="#fbbf24" delay={25} />
    <div style={{ height: 50 }} />
    <PopHeading text="COMMENT ME BATAYEIN 👇" size={48} color="#f87171" delay={60} />
  </AbsoluteFill>
);

export const MainShort: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = (frame / durationInFrames) * 100;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio src={staticFile("voice.mp3")} />

      <Sequence from={0} durationInFrames={450}><Scene1Hook /></Sequence>
      <Sequence from={450} durationInFrames={700}><Scene2Writing /></Sequence>
      <Sequence from={1150} durationInFrames={700}><Scene3Coding /></Sequence>
      <Sequence from={1850} durationInFrames={650}><Scene4Chart /></Sequence>
      <Sequence from={2500} durationInFrames={500}><Scene5Outro /></Sequence>

      <div style={{ position: "absolute", bottom: 0, left: 0, height: 14, width: `${progress}%`, backgroundColor: "#d97757" }} />
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition
    id="BitcoinStory"
    component={MainShort}
    durationInFrames={3000}
    fps={30}
    width={1080}
    height={1920}
  />
);
