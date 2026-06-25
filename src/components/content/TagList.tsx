import { theme } from "../../theme/theme";

interface TagListProps {
  tags: string[];
}

export const TagList = ({ tags }: TagListProps) => (
  <div style={{ display: "flex", gap: 9, flexWrap: "wrap", marginTop: 18 }}>
    {tags.map((tag, index) => (
      <span
        key={tag}
        style={{
          fontSize: 20,
          fontWeight: 850,
          padding: "7px 13px",
          borderRadius: 999,
          border: "1px solid rgba(255,255,255,0.3)",
          background:
            index === 0
              ? "linear-gradient(180deg, rgba(255,230,92,0.95), rgba(255,204,62,0.82))"
              : "rgba(255,255,255,0.12)",
          color: index === 0 ? "#10141c" : theme.colors.textPrimary,
          boxShadow: index === 0 ? "0 0 16px rgba(255,230,92,0.28)" : "none"
        }}
      >
        {tag}
      </span>
    ))}
  </div>
);
