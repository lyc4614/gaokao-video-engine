import { theme } from "../../theme/theme";
import { getResponsiveFontSize } from "../../utils/text";

interface LeftNavigatorProps {
  sections: Array<{ id: string; label: string; title: string }>;
  activeIndex: number;
  completedCount: number;
}

const levelColors = [
  "linear-gradient(135deg, #8b4fc4, #744a7d)",
  "linear-gradient(135deg, #8c3945, #482434)",
  "linear-gradient(135deg, #a98b55, #4f432f)",
  "linear-gradient(135deg, #fff1a4, #b79e52)",
  "linear-gradient(135deg, #8bd4ff, #4b8bb1)",
  "linear-gradient(135deg, #f0f4ff, #a7afbf)"
];

export const getNavigatorTitleFontSize = (title: string) =>
  getResponsiveFontSize(title, {
    maxWidth: 286,
    maxFontSize: 24,
    minFontSize: 18
  });

export const LeftNavigator = ({ sections, activeIndex, completedCount }: LeftNavigatorProps) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, height: "100%" }}>
      {sections.map((section, index) => {
        const active = index === activeIndex;
        const completed = index < completedCount;
        const titleFontSize = getNavigatorTitleFontSize(section.title);

        return (
          <div
            key={section.id}
            style={{
              display: "grid",
              gridTemplateColumns: "86px 1fr",
              alignItems: "stretch",
              minHeight: 90,
              borderRadius: 18,
              padding: 7,
              border: active
                ? "2px solid rgba(255, 230, 92, 0.88)"
                : "1px solid rgba(255,255,255,0.12)",
              background: active
                ? "linear-gradient(120deg, rgba(255,230,92,0.11), rgba(9,16,28,0.76))"
                : "rgba(9,16,28,0.6)",
              boxShadow: active
                ? "0 0 26px rgba(255, 230, 92, 0.34), inset 0 0 20px rgba(255, 230, 92, 0.045)"
                : "inset 0 0 18px rgba(255,255,255,0.025)",
              opacity: active ? 1 : completed ? 0.72 : 0.5
            }}
          >
            <div
              style={{
                borderRadius: 13,
                background: levelColors[index % levelColors.length],
                border: active
                  ? "1px solid rgba(255,255,255,0.82)"
                  : "1px solid rgba(255,255,255,0.1)",
                boxShadow: active ? "0 0 18px rgba(255,255,255,0.2)" : "none",
                color: "#07101b",
                fontSize: section.label.length > 2 ? 21 : 25,
                fontWeight: 950,
                whiteSpace: "nowrap",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center"
              }}
            >
              {section.label}
            </div>
            <div
              style={{
                padding: "12px 16px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                minWidth: 0
              }}
            >
              <div
                style={{
                  color: active ? theme.colors.textPrimary : theme.colors.textSecondary,
                  fontSize: titleFontSize,
                  fontWeight: 900,
                  whiteSpace: "nowrap",
                  overflow: "visible"
                }}
              >
                {section.title}
              </div>
              <div
                style={{
                  color: active ? theme.colors.primary : theme.colors.textMuted,
                  fontSize: 16,
                  fontWeight: 800,
                  marginTop: 5
                }}
              >
                {completed ? "已讲解" : active ? "正在讲解" : "等待讲解"}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
