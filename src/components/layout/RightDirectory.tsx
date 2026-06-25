import { theme } from "../../theme/theme";
import { listItemActivate } from "../../animation/animationApi";
import { getResponsiveFontSize } from "../../utils/text";

interface RightDirectoryProps {
  items: Array<{ id: string; name: string; subtitle?: string }>;
  activeIndex: number;
  completedCount: number;
}

export const RightDirectory = ({ items, activeIndex, completedCount }: RightDirectoryProps) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, height: "100%" }}>
      <div style={{ color: theme.colors.textMuted, fontSize: 22, fontWeight: 700 }}>当前列表</div>
      {items.map((item, index) => {
        const active = index === activeIndex;
        const completed = index < completedCount;
        const nameFontSize = getResponsiveFontSize(item.name, {
          maxWidth: 220,
          maxFontSize: 30,
          minFontSize: 22
        });
        return (
          <div
            key={item.id}
            style={{
              ...listItemActivate(active, completed),
              border: `1px solid ${active ? theme.colors.primary : theme.colors.border}`,
              borderRadius: theme.radius.md,
              padding: "14px 16px",
              background: active ? "rgba(255, 216, 77, 0.12)" : "rgba(255,255,255,0.045)"
            }}
          >
            <div
              style={{
                color: active ? theme.colors.primary : theme.colors.textSecondary,
                fontSize: nameFontSize,
                fontWeight: 900
              }}
            >
              {completed ? "✓ " : ""}
              {item.name}
            </div>
            <div
              style={{
                color: theme.colors.textMuted,
                fontSize: 17,
                marginTop: 5,
                lineHeight: 1.25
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
