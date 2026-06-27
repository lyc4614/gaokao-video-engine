import { theme } from "../../theme/theme";
import { getResponsiveFontSize } from "../../utils/text";

interface RightDirectoryProps {
  items: Array<{ id: string; name: string; subtitle?: string }>;
  activeIndex: number;
  completedCount: number;
  compact?: boolean;
}

export const RightDirectory = ({
  items,
  activeIndex,
  completedCount,
  compact = false
}: RightDirectoryProps) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: compact ? 9 : 14, height: "100%" }}>
      {items.map((item, index) => {
        const active = index === activeIndex;
        const completed = index < completedCount;
        const nameFontSize = getResponsiveFontSize(item.name, {
          maxWidth: 320,
          maxFontSize: compact ? 25 : 31,
          minFontSize: compact ? 18 : 23
        });
        return (
          <div
            key={item.id}
            style={{
              minHeight: compact ? 62 : 76,
              border: `2px solid ${active ? "rgba(255, 230, 92, 0.86)" : "rgba(255,255,255,0.18)"}`,
              borderRadius: 15,
              padding: compact ? "9px 14px" : "13px 18px",
              background: active ? "rgba(255, 230, 92, 0.08)" : "rgba(8,14,24,0.72)",
              boxShadow: active ? "0 0 22px rgba(255, 230, 92, 0.22)" : "none",
              opacity: active ? 1 : completed ? 0.72 : 0.58
            }}
          >
            <div
              style={{
                color: active ? theme.colors.primary : theme.colors.textPrimary,
                fontSize: nameFontSize,
                fontWeight: 950,
                lineHeight: 1.05
              }}
            >
              {completed ? "✓ " : ""}
              {item.name}
            </div>
            <div
              style={{
                color: theme.colors.textMuted,
                fontSize: compact ? 13 : 16,
                marginTop: compact ? 4 : 7,
                lineHeight: 1.25,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis"
              }}
            >
              {item.subtitle}
            </div>
          </div>
        );
      })}
    </div>
  );
};
