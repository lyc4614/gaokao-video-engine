import type { CityRecommendationItem } from "../../schema/videoSchema";
import { theme } from "../../theme/theme";
import { autoLineBreak, getResponsiveFontSize } from "../../utils/text";
import { TagList } from "../content/TagList";
import { BulletList } from "../content/BulletList";

interface MainCardProps {
  item: CityRecommendationItem;
  frame: number;
}

export const MainCard = ({ item, frame }: MainCardProps) => {
  const titleSize = getResponsiveFontSize(item.name, {
    maxWidth: 520,
    maxFontSize: theme.fontSize.mainTitle,
    minFontSize: 46
  });
  const subtitleLines = autoLineBreak(item.subtitle, { fontSize: 30, maxWidth: 720, maxLines: 2 });

  return (
    <div
      style={{
        height: "100%",
        border: `1px solid ${theme.colors.primarySoft}`,
        borderRadius: theme.radius.lg,
        background: theme.colors.surfaceElevated,
        boxShadow: `${theme.shadow.card}, ${theme.glow.primary}`,
        padding: 42,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between"
      }}
    >
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ color: theme.colors.primary, fontSize: titleSize, fontWeight: 950 }}>
              {item.name}
            </div>
            <div style={{ marginTop: 10 }}>
              {subtitleLines.map((line) => (
                <div
                  key={line}
                  style={{ color: theme.colors.textSecondary, fontSize: 30, lineHeight: 1.25 }}
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
          <div
            style={{
              color: theme.colors.primary,
              fontSize: 34,
              fontWeight: 900,
              padding: "12px 18px",
              borderRadius: theme.radius.md,
              background: "rgba(255, 216, 77, 0.1)",
              border: `1px solid ${theme.colors.primarySoft}`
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
          gap: 18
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
      border: `1px solid ${tone === "warning" ? "rgba(255,159,67,0.38)" : theme.colors.border}`,
      background: tone === "warning" ? "rgba(255,159,67,0.1)" : "rgba(255,255,255,0.05)",
      padding: 18
    }}
  >
    <div
      style={{
        color: tone === "warning" ? theme.colors.warning : theme.colors.textMuted,
        fontSize: 20,
        fontWeight: 800
      }}
    >
      {title}
    </div>
    <div
      style={{ color: theme.colors.textSecondary, fontSize: 24, lineHeight: 1.32, marginTop: 8 }}
    >
      {text}
    </div>
  </div>
);
