import { theme } from "../../theme/theme";
import { autoLineBreak } from "../../utils/text";

interface BulletListProps {
  bullets: string[];
  frame: number;
}

export const BulletList = ({ bullets, frame }: BulletListProps) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
    {bullets.map((bullet, index) => {
      const active = frame % 90 > index * 10;
      const lines = autoLineBreak(bullet, { fontSize: 32, maxWidth: 780, maxLines: 2 });
      return (
        <div
          key={bullet}
          style={{
            borderRadius: 12,
            padding: "14px 18px",
            background: active ? "rgba(255,255,255,0.075)" : "rgba(255,255,255,0.035)",
            border: `1px solid ${active ? theme.colors.primarySoft : theme.colors.border}`
          }}
        >
          <div style={{ color: theme.colors.textPrimary, fontSize: 32, lineHeight: 1.22 }}>
            {lines.map((line) => (
              <div key={line}>· {line}</div>
            ))}
          </div>
        </div>
      );
    })}
  </div>
);
