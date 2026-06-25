import type { CityRecommendationItem } from "../../schema/videoSchema";
import { theme } from "../../theme/theme";
import { autoLineBreak, getResponsiveFontSize } from "../../utils/text";
import { BulletList } from "../content/BulletList";
import { TagList } from "../content/TagList";

interface MainCardProps {
  item: CityRecommendationItem;
  frame: number;
}

export const MainCard = ({ item, frame }: MainCardProps) => {
  const titleSize = getResponsiveFontSize(item.name, {
    maxWidth: 520,
    maxFontSize: 66,
    minFontSize: 42
  });
  const subtitleLines = autoLineBreak(item.subtitle, { fontSize: 27, maxWidth: 720, maxLines: 2 });

  return (
    <div
      style={{
        height: "100%",
        position: "relative",
        border: "2px solid rgba(255, 230, 92, 0.86)",
        borderRadius: theme.radius.lg,
        background:
          "linear-gradient(160deg, rgba(10,18,31,0.96), rgba(8,13,23,0.91) 58%, rgba(13,20,31,0.84))",
        boxShadow: `${theme.shadow.card}, ${theme.glow.primary}`,
        padding: "30px 42px 26px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden"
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
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div
              style={{
                color: "#8fd9ff",
                fontSize: 24,
                fontWeight: 900,
                letterSpacing: 4,
                marginBottom: 5
              }}
            >
              CITY / LEVEL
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
                <div
                  key={line}
                  style={{ color: theme.colors.textSecondary, fontSize: 27, lineHeight: 1.22 }}
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
          <div
            style={{
              color: theme.colors.primary,
              fontSize: 29,
              fontWeight: 900,
              padding: "12px 18px",
              borderRadius: 16,
              background: "rgba(255, 230, 92, 0.09)",
              border: "1px solid rgba(255, 230, 92, 0.7)",
              transform: "rotate(-4deg)",
              boxShadow: "0 0 18px rgba(255, 230, 92, 0.18)"
            }}
          >
            {item.score}
          </div>
        </div>
        <TagList tags={item.tags} />
      </div>

      <BulletList bullets={item.bullets} frame={frame} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.4fr",
          gap: 14,
          marginTop: 4
        }}
      >
        <InfoBlock title="风险提醒" tone="warning" text={item.risk} />
        <InfoBlock title="适合人群" tone="normal" text={item.fitFor} />
      </div>
    </div>
  );
};

const InfoBlock = ({
  title,
  text,
  tone
}: {
  title: string;
  text: string;
  tone: "warning" | "normal";
}) => (
  <div
    style={{
      borderRadius: 12,
      border: `1px solid ${
        tone === "warning" ? "rgba(255,159,67,0.42)" : "rgba(255,255,255,0.18)"
      }`,
      background: tone === "warning" ? "rgba(255,159,67,0.09)" : "rgba(255,255,255,0.045)",
      padding: "11px 14px"
    }}
  >
    <div
      style={{
        color: tone === "warning" ? theme.colors.warning : theme.colors.textMuted,
        fontSize: 16,
        fontWeight: 800
      }}
    >
      {title}
    </div>
    <div
      style={{ color: theme.colors.textSecondary, fontSize: 18, lineHeight: 1.24, marginTop: 5 }}
    >
      {text}
    </div>
  </div>
);
