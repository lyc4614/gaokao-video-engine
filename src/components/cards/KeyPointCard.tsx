import { theme } from "../../theme/theme";
import { autoLineBreak } from "../../utils/text";

interface KeyPointCardProps {
  text: string;
}

export const KeyPointCard = ({ text }: KeyPointCardProps) => {
  const lines = autoLineBreak(text, {
    fontSize: theme.fontSize.keyPoint,
    maxWidth: 1500,
    maxLines: 3
  });

  return (
    <div
      style={{
        height: "100%",
        borderRadius: theme.radius.lg,
        background: "rgba(255, 216, 77, 0.11)",
        border: `1px solid ${theme.colors.primarySoft}`,
        boxShadow: theme.glow.primary,
        padding: "24px 34px",
        display: "flex",
        alignItems: "center"
      }}
    >
      <div style={{ color: theme.colors.primary, fontSize: 28, fontWeight: 900, marginRight: 28 }}>
        核心观点
      </div>
      <div
        style={{
          color: theme.colors.textPrimary,
          fontSize: theme.fontSize.keyPoint,
          lineHeight: 1.26
        }}
      >
        {lines.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>
    </div>
  );
};
