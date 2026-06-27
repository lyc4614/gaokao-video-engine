import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../../theme/theme";

interface BackgroundProps {
  motionFrame?: number;
}

const particles = [
  { left: "9%", top: "18%", size: 4, delay: 0 },
  { left: "18%", top: "76%", size: 3, delay: 11 },
  { left: "36%", top: "22%", size: 3, delay: 19 },
  { left: "64%", top: "80%", size: 4, delay: 7 },
  { left: "82%", top: "43%", size: 3, delay: 25 },
  { left: "92%", top: "73%", size: 4, delay: 15 }
];

export const Background = ({ motionFrame }: BackgroundProps) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, motionFrame ?? currentFrame);
  const settleFrames = fps * 4;
  const motionProgress = interpolate(localFrame, [0, settleFrames], [0, 1], {
    easing: Easing.bezier(0.45, 0, 0.55, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 88% 6%, rgba(139, 55, 175, 0.34), transparent 28%), radial-gradient(circle at 70% 34%, rgba(255, 216, 77, 0.08), transparent 26%), radial-gradient(circle at 18% 92%, rgba(57, 190, 255, 0.1), transparent 26%), linear-gradient(135deg, #07101b 0%, #091423 42%, #0c1420 100%)",
        overflow: "hidden"
      }}
    >
      <div
        style={{
          position: "absolute",
          width: "54%",
          height: "82%",
          left: `${interpolate(motionProgress, [0, 1], ["-24%", "-16%"])}`,
          top: `${interpolate(motionProgress, [0, 1], ["20%", "12%"])}`,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(55, 190, 255, 0.12), transparent 68%)",
          filter: "blur(20px)"
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "48%",
          height: "72%",
          right: `${interpolate(motionProgress, [0, 1], ["-14%", "-6%"])}`,
          top: `${interpolate(motionProgress, [0, 1], ["-28%", "-17%"])}`,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(167, 73, 210, 0.16), transparent 68%)",
          filter: "blur(24px)"
        }}
      />
      {particles.map((particle) => {
        const particleProgress = interpolate(
          Math.max(0, localFrame - particle.delay),
          [0, settleFrames * 0.72],
          [0, 1],
          {
            easing: Easing.bezier(0.45, 0, 0.55, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          }
        );
        return (
          <div
            key={`${particle.left}-${particle.top}`}
            style={{
              position: "absolute",
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              borderRadius: "50%",
              background: "rgba(219, 240, 255, 0.72)",
              boxShadow: "0 0 10px rgba(125, 211, 252, 0.45)",
              opacity: interpolate(particleProgress, [0, 0.25, 1], [0, 0.45, 0.2]),
              transform: `translate(${interpolate(particleProgress, [0, 1], [0, 18])}px, ${interpolate(particleProgress, [0, 1], [10, -18])}px)`
            }}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.18,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.075) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.075) 1px, transparent 1px)",
          backgroundSize: "42px 42px"
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(255,255,255,0.035), transparent 16%, transparent 84%, rgba(255,255,255,0.025))"
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "26%",
          right: "26%",
          top: "15%",
          height: 2,
          background: `linear-gradient(90deg, transparent, ${theme.colors.primarySoft}, transparent)`,
          filter: "blur(1px)"
        }}
      />
    </AbsoluteFill>
  );
};
