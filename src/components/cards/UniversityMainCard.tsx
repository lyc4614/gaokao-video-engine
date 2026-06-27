import { interpolate, spring, useVideoConfig } from "remotion";
import type { UniversityReviewItem } from "../../schema/videoSchema";
import { theme } from "../../theme/theme";
import { autoLineBreak, getResponsiveFontSize } from "../../utils/text";
import { BulletList } from "../content/BulletList";
import { TagList } from "../content/TagList";

interface UniversityMainCardProps {
  item: UniversityReviewItem;
  frame: number;
}

export const UniversityMainCard = ({ item, frame }: UniversityMainCardProps) => {
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 150, mass: 0.65 } });
  const titleSize = getResponsiveFontSize(item.name, {
    maxWidth: 620,
    maxFontSize: 58,
    minFontSize: 34
  });
  const subtitleLines = autoLineBreak(item.subtitle ?? "", {
    fontSize: 25,
    maxWidth: 710,
    maxLines: 2
  });

  return (
    <div
      style={{
        height: "100%",
        position: "relative",
        border: "2px solid rgba(255, 230, 92, 0.86)",
        borderRadius: theme.radius.lg,
        background:
          "linear-gradient(160deg, rgba(10,18,31,0.97), rgba(8,13,23,0.92) 60%, rgba(13,20,31,0.86))",
        boxShadow: `${theme.shadow.card}, ${theme.glow.primary}`,
        padding: "30px 42px 26px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
        opacity: interpolate(enter, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(enter, [0, 1], [22, 0])}px) scale(${interpolate(enter, [0, 1], [0.98, 1])})`
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 8,
          borderRadius: 18,
          border: "1px solid rgba(255,255,255,0.055)",
          pointerEvents: "none"
        }}
      />
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20 }}>
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                color: "#8fd9ff",
                fontSize: 23,
                fontWeight: 900,
                letterSpacing: 4,
                marginBottom: 5
              }}
            >
              SCORE / UNIVERSITY
            </div>
            <div
              style={{
                color: theme.colors.primary,
                fontSize: titleSize,
                fontWeight: 950,
                textShadow: "0 0 18px rgba(255, 230, 92, 0.35)"
              }}
            >
              {item.name}
            </div>
            <div style={{ marginTop: 8 }}>
              {subtitleLines.map((line) => (
                <div key={line} style={{ color: theme.colors.textSecondary, fontSize: 25, lineHeight: 1.22 }}>
                  {line}
                </div>
              ))}
            </div>
          </div>
          <div
            style={{
              flex: "0 0 auto",
              color: theme.colors.primary,
              fontSize: 23,
              fontWeight: 900,
              padding: "11px 15px",
              borderRadius: 14,
              background: "rgba(255, 230, 92, 0.09)",
              border: "1px solid rgba(255, 230, 92, 0.7)",
              transform: "rotate(-4deg)",
              boxShadow: "0 0 18px rgba(255, 230, 92, 0.18)"
            }}
          >
            {item.scoreBand ?? item.city}
          </div>
        </div>
        <TagList tags={item.tags} />
      </div>

      <BulletList bullets={item.bullets} frame={frame} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 4 }}>
        <InfoBlock title="王牌专业" text={item.aceMajors.join(" / ")} tone="primary" />
        <InfoBlock title="就业方向" text={item.employment.join(" / ")} tone="normal" />
      </div>
      <div
        style={{
          color: theme.colors.textSecondary,
          fontSize: 18,
          lineHeight: 1.3,
          paddingTop: 8,
          borderTop: "1px solid rgba(255,255,255,0.12)"
        }}
      >
        <span style={{ color: theme.colors.primary, fontWeight: 900 }}>适合人群：</span>
        {item.fitFor}
      </div>
    </div>
  );
};

const InfoBlock = ({ title, text, tone }: { title: string; text: string; tone: "primary" | "normal" }) => (
  <div
    style={{
      borderRadius: 12,
      border: `1px solid ${tone === "primary" ? "rgba(255,230,92,0.42)" : "rgba(255,255,255,0.18)"}`,
      background: tone === "primary" ? "rgba(255,230,92,0.07)" : "rgba(255,255,255,0.045)",
      padding: "10px 13px"
    }}
  >
    <div style={{ color: tone === "primary" ? theme.colors.primary : theme.colors.textMuted, fontSize: 16, fontWeight: 800 }}>
      {title}
    </div>
    <div style={{ color: theme.colors.textSecondary, fontSize: 18, lineHeight: 1.24, marginTop: 5 }}>{text}</div>
  </div>
);
