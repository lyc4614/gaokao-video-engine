import { theme } from "../../theme/theme";

interface TagListProps {
  tags: string[];
}

export const TagList = ({ tags }: TagListProps) => (
  <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 24 }}>
    {tags.map((tag) => (
      <span
        key={tag}
        style={{
          color: theme.colors.textPrimary,
          fontSize: 22,
          fontWeight: 800,
          padding: "8px 12px",
          borderRadius: 10,
          border: `1px solid ${theme.colors.border}`,
          background: "rgba(255,255,255,0.06)"
        }}
      >
        {tag}
      </span>
    ))}
  </div>
);
