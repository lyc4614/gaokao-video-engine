import { AbsoluteFill } from "remotion";
import { theme } from "../../theme/theme";

export const Background = () => {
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
