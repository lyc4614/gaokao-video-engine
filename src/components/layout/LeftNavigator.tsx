import { theme } from "../../theme/theme";
import { highlightSwitch } from "../../animation/animationApi";

interface LeftNavigatorProps {
  sections: Array<{ id: string; label: string; title: string }>;
  activeIndex: number;
  completedCount: number;
}

export const LeftNavigator = ({ sections, activeIndex, completedCount }: LeftNavigatorProps) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, height: "100%" }}>
      <div style={{ color: theme.colors.textMuted, fontSize: 22, fontWeight: 700 }}>城市目录</div>
      {sections.map((section, index) => {
        const active = index === activeIndex;
        const completed = index < completedCount;
        return (
          <div
            key={section.id}
            style={{
              ...highlightSwitch(active),
              padding: "18px 18px",
              border: "1px solid",
              borderRadius: theme.radius.md,
              background: active ? theme.colors.primarySoft : "rgba(255,255,255,0.04)"
            }}
          >
            <div
              style={{
                color: active ? theme.colors.primary : theme.colors.textSecondary,
                fontSize: 28,
                fontWeight: 800
              }}
            >
              {section.label}
            </div>
            <div style={{ color: theme.colors.textMuted, fontSize: 18, marginTop: 6 }}>
              {completed ? "已讲解" : active ? "正在讲解" : section.title}
            </div>
          </div>
        );
      })}
    </div>
  );
};
