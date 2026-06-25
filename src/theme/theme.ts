export const theme = {
  colors: {
    background: "#07111f",
    surface: "rgba(12, 23, 39, 0.88)",
    surfaceElevated: "rgba(20, 35, 57, 0.94)",
    border: "rgba(191, 204, 224, 0.2)",
    primary: "#ffd84d",
    primarySoft: "rgba(255, 216, 77, 0.18)",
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
    sm: 8,
    md: 12,
    lg: 16
  },
  shadow: {
    card: "0 22px 60px rgba(0, 0, 0, 0.28)"
  },
  glow: {
    primary: "0 0 32px rgba(255, 216, 77, 0.35)"
  },
  animationTiming: {
    fast: 10,
    normal: 18,
    slow: 32,
    stagger: 5
  }
} as const;
