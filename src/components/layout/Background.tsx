import { AbsoluteFill } from "remotion";
import { theme } from "../../theme/theme";

export const Background = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 22% 18%, rgba(255, 216, 77, 0.16), transparent 28%), radial-gradient(circle at 78% 32%, rgba(57, 190, 255, 0.13), transparent 30%), linear-gradient(135deg, #07111f 0%, #0a1729 48%, #07111f 100%)",
        overflow: "hidden"
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.22,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px"
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "7%",
          right: "7%",
          top: "9%",
          height: 1,
          background: `linear-gradient(90deg, transparent, ${theme.colors.primarySoft}, transparent)`
        }}
      />
    </AbsoluteFill>
  );
};
