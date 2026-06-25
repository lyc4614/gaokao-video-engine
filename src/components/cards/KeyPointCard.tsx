import { theme } from "../../theme/theme";
import { autoLineBreak } from "../../utils/text";

interface KeyPointCardProps {
  text: string;
  width: number;
}

export const KeyPointCard = ({ text, width }: KeyPointCardProps) => {
  const contentWidth = Math.max(360, width - 56);
  const lines = autoLineBreak(text, {
    fontSize: 30,
    maxWidth: contentWidth,
    maxLines: 2,
    balanceLines: true
  });

  return (
    <div
      style={{
        height: "100%",
        position: "relative",
        borderRadius: 18,
        background: "linear-gradient(160deg, rgba(9,16,27,0.92), rgba(10,15,25,0.78))",
        border: "2px solid rgba(255, 230, 92, 0.76)",
        boxShadow: "0 0 26px rgba(255, 230, 92, 0.22), inset 0 0 24px rgba(255,230,92,0.045)",
        padding: "14px 28px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        overflow: "hidden"
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 7,
          borderRadius: 13,
          border: "1px solid rgba(255,255,255,0.055)"
        }}
      />
      <div style={{ color: theme.colors.primary, fontSize: 18, fontWeight: 900, marginBottom: 4 }}>
        核心观点
      </div>
      <div
        style={{
          color: theme.colors.textPrimary,
          fontSize: 30,
          fontWeight: 900,
          lineHeight: 1.13,
          textShadow: "0 0 14px rgba(255,255,255,0.18)"
        }}
      >
        {lines.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>
    </div>
  );
};
