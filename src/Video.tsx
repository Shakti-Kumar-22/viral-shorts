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

const GridBg: React.FC<{ accent?: string }> = ({ accent = "#ef4444" }) => {
  const frame = useCurrentFrame();
  const moveY = (frame * 1.5) % 80;
  return (
    <AbsoluteFill style={{ backgroundColor: "#06070d", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -100,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
          transform: `translateY(${moveY}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
          transform: "translateX(-50%)",
        }}
      />
    </AbsoluteFill>
  );
};

const PopText: React.FC<{ text: string; size?: number; color?: string; delay?: number }> = ({
  text,
  size = 75,
  color = "#ffffff",
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 180 } });
  const opacity = interpolate(frame - delay, [0, 8], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        fontSize: size,
        fontWeight: 900,
        color,
        textAlign: "center",
        fontFamily: "sans-serif",
        textTransform: "uppercase",
        lineHeight: 1.15,
        transform: `scale(${scale})`,
        opacity,
        textShadow: "0 15px 40px rgba(0,0,0,0.9)",
        padding: "0 50px",
      }}
    >
      {text}
    </div>
  );
};

const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const count = Math.floor(interpolate(frame, [15, 90], [0, 6000], { extrapolateRight: "clamp" }));
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <GridBg accent="#ef4444" />
      <PopText text="DUNIYA KI SABSE BADI GALTI" size={44} color="#f87171" delay={0} />
      <div style={{ height: 30 }} />
      <div style={{ fontSize: 130, fontWeight: 900, color: "#fbbf24", fontFamily: "sans-serif", textShadow: "0 0 60px #fbbf2466" }}>
        ₹{count} CR
      </div>
      <div style={{ height: 20 }} />
      <PopText text="KACHRE ME FENK DIYE!" size={64} color="#ffffff" delay={45} />
    </AbsoluteFill>
  );
};

const Scene2Year: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 240], [1, 1.12]);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", transform: `scale(${zoom})` }}>
      <GridBg accent="#3b82f6" />
      <div style={{ border: "4px solid #3b82f6", padding: "12px 40px", borderRadius: 16, marginBottom: 40 }}>
        <PopText text="YEAR: 2013 • UK" size={46} color="#60a5fa" delay={0} />
      </div>
      <PopText text="JAMES HOWELLS" size={85} color="#ffffff" delay={20} />
      <div style={{ height: 30 }} />
      <PopText text="2 HARD DRIVES... EK KHALI, EK ME 8,000 BITCOINS" size={50} color="#cbd5e1" delay={70} />
    </AbsoluteFill>
  );
};

const Scene3Mistake: React.FC = () => (
  <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
    <GridBg accent="#dc2626" />
    <div style={{ fontSize: 150, marginBottom: 30 }}>🗑️</div>
    <PopText text="GALTI SE BITCOIN DRIVE" size={66} color="#ffffff" delay={10} />
    <div style={{ height: 20 }} />
    <PopText text="KACHRE ME CHALI GAYI" size={72} color="#ef4444" delay={40} />
  </AbsoluteFill>
);

const Scene4Value: React.FC = () => {
  const frame = useCurrentFrame();
  const barHeight = interpolate(frame, [20, 120], [50, 500], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <GridBg accent="#10b981" />
      <PopText text="AAJ USKI KEEMAT" size={50} color="#34d399" delay={0} />
      <div style={{ height: 40 }} />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 40, height: 520 }}>
        <div style={{ width: 120, height: 60, background: "#475569", borderRadius: 12 }} />
        <div style={{ width: 120, height: barHeight, background: "linear-gradient(180deg, #fbbf24, #10b981)", borderRadius: 12, boxShadow: "0 0 50px #10b98188" }} />
      </div>
      <div style={{ height: 40 }} />
      <PopText text="₹6,000+ CRORE" size={95} color="#fbbf24" delay={50} />
    </AbsoluteFill>
  );
};

const Scene5Outro: React.FC = () => (
  <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
    <GridBg accent="#8b5cf6" />
    <PopText text="SARKAR NE KHODNE SE MANA KAR DIYA" size={58} color="#f87171" delay={10} />
    <div style={{ height: 50 }} />
    <PopText text="KYA AAP USE DHUNDHTE?" size={75} color="#ffffff" delay={90} />
    <div style={{ height: 30 }} />
    <PopText text="COMMENT ME BATAYEIN 👇" size={46} color="#a78bfa" delay={140} />
  </AbsoluteFill>
);

export const BitcoinStory: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = (frame / durationInFrames) * 100;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio src={staticFile("voice.mp3")} />
      <Sequence from={0} durationInFrames={180}><Scene1Hook /></Sequence>
      <Sequence from={180} durationInFrames={300}><Scene2Year /></Sequence>
      <Sequence from={480} durationInFrames={240}><Scene3Mistake /></Sequence>
      <Sequence from={720} durationInFrames={270}><Scene4Value /></Sequence>
      <Sequence from={990} durationInFrames={270}><Scene5Outro /></Sequence>

      {/* Bottom Progress Bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, height: 14, width: `${progress}%`, backgroundColor: "#fbbf24" }} />
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition
    id="BitcoinStory"
    component={BitcoinStory}
    durationInFrames={1260} // 42 seconds at 30fps
    fps={30}
    width={1080}
    height={1920}
  />
);
