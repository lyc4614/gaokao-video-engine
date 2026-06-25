import { interpolate, spring } from "remotion";

export const fadeIn = (frame: number, startFrame: number, durationFrames: number) =>
  interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

export const slideIn = (
  frame: number,
  startFrame: number,
  durationFrames: number,
  distance = 36
) => {
  const progress = fadeIn(frame, startFrame, durationFrames);
  return {
    opacity: progress,
    transform: `translateY(${(1 - progress) * distance}px)`
  };
};

export const springScale = (frame: number, startFrame: number, fps: number) =>
  spring({ frame: frame - startFrame, fps, config: { damping: 18, stiffness: 130 } });

export const cardEnter = (frame: number, startFrame: number, fps: number) => {
  const scale = 0.96 + springScale(frame, startFrame, fps) * 0.04;
  return {
    ...slideIn(frame, startFrame, 18, 28),
    transform: `translateY(${(1 - fadeIn(frame, startFrame, 18)) * 28}px) scale(${scale})`
  };
};

export const glowPulse = (frame: number, intensity = 1) => {
  const pulse = (Math.sin(frame / 12) + 1) / 2;
  return `0 0 ${18 + pulse * 18}px rgba(255, 216, 77, ${0.18 + 0.18 * intensity})`;
};

export const highlightSwitch = (active: boolean) => ({
  opacity: active ? 1 : 0.48,
  borderColor: active ? "#ffd84d" : "rgba(191, 204, 224, 0.18)",
  boxShadow: active ? "0 0 22px rgba(255, 216, 77, 0.22)" : "none"
});

export const listItemActivate = (active: boolean, completed: boolean) => ({
  opacity: active ? 1 : completed ? 0.62 : 0.42,
  transform: active ? "translateX(0) scale(1)" : "translateX(0) scale(0.98)"
});

export const completedState = (completed: boolean) => ({
  filter: completed ? "saturate(0.8)" : "none"
});

export const textReveal = (frame: number, startFrame: number, durationFrames: number) => ({
  opacity: fadeIn(frame, startFrame, durationFrames)
});
