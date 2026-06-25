import { theme } from "../../theme/theme";

interface ProgressBarProps {
  progress: number;
}

export const ProgressBar = ({ progress }: ProgressBarProps) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height: 5,
      background: "rgba(255,255,255,0.08)"
    }}
  >
    <div
      style={{
        width: `${Math.max(0, Math.min(1, progress)) * 100}%`,
        height: "100%",
        background: theme.colors.primary
      }}
    />
  </div>
);
