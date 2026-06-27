import { theme } from "../../theme/theme";
import { autoLineBreak } from "../../utils/text";

interface BulletListProps {
  bullets: string[];
  frame: number;
}

export const BulletList = ({ bullets, frame }: BulletListProps) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
    {bullets.map((bullet, index) => {
      const active = Math.min(Math.max(frame, 0), 90) > index * 10;
      const lines = autoLineBreak(bullet, { fontSize: 27, maxWidth: 780, maxLines: 2 });
      return (
        <div
          key={bullet}
          style={{
            borderRadius: 12,
            padding: "10px 16px",
            background: active ? "rgba(255,255,255,0.085)" : "rgba(255,255,255,0.035)",
            border: `1px solid ${active ? "rgba(255,230,92,0.48)" : theme.colors.border}`,
            boxShadow: active ? "inset 0 0 18px rgba(255,255,255,0.035)" : "none"
          }}
        >
          <div style={{ color: theme.colors.textPrimary, fontSize: 27, lineHeight: 1.16 }}>
            {lines.map((line) => (
              <div key={line}>· {line}</div>
            ))}
          </div>
        </div>
      );
    })}
  </div>
);
