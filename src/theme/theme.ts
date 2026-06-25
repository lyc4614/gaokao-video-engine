export const theme = {
  colors: {
    background: "#07101b",
    surface: "rgba(8, 15, 26, 0.72)",
    surfaceElevated: "rgba(9, 17, 30, 0.9)",
    border: "rgba(207, 221, 244, 0.2)",
    primary: "#ffe65c",
    primarySoft: "rgba(255, 230, 92, 0.22)",
    textPrimary: "#f7fbff",
    textSecondary: "#cbd7e6",
    textMuted: "#7f8fa5",
    success: "#45d483",
    warning: "#ff9f43",
    danger: "#ff5c7a"
  },
  fontSize: {
    title: 56,
    mainTitle: 68,
    subtitle: 30,
    body: 34,
    small: 24,
    keyPoint: 38
  },
  spacing: {
    xs: 8,
    sm: 12,
    md: 20,
    lg: 32,
    xl: 48
  },
  radius: {
    sm: 10,
    md: 16,
    lg: 24
  },
  shadow: {
    card: "0 28px 72px rgba(0, 0, 0, 0.34)"
  },
  glow: {
    primary: "0 0 26px rgba(255, 230, 92, 0.34), inset 0 0 28px rgba(255, 230, 92, 0.055)"
  },
  animationTiming: {
    fast: 10,
    normal: 18,
    slow: 32,
    stagger: 5
  }
} as const;
