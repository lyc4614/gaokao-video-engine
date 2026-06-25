import type { CanvasPresetName } from "../schema/videoSchema";

export interface CanvasConfig {
  name: CanvasPresetName;
  width: number;
  height: number;
  aspectRatio: number;
  safeArea: number;
}

export interface FrameLayout {
  canvas: CanvasConfig;
  left: React.CSSProperties;
  center: React.CSSProperties;
  right: React.CSSProperties;
  bottom: React.CSSProperties;
}

const presets: Record<CanvasPresetName, Omit<CanvasConfig, "aspectRatio">> = {
  vertical: { name: "vertical", width: 1080, height: 1920, safeArea: 64 },
  horizontal: { name: "horizontal", width: 1920, height: 1080, safeArea: 56 },
  square: { name: "square", width: 1080, height: 1080, safeArea: 48 },
  classic: { name: "classic", width: 1440, height: 1080, safeArea: 52 }
};

export const getCanvasConfig = (
  preset: CanvasPresetName = "horizontal",
  overrides?: Partial<Pick<CanvasConfig, "width" | "height" | "safeArea">>
): CanvasConfig => {
  const base = { ...presets[preset], ...overrides };
  return { ...base, aspectRatio: base.width / base.height };
};

export const getFrameLayout = (canvas: CanvasConfig): FrameLayout => {
  const s = canvas.safeArea;
  const bottomHeight = Math.round(canvas.height * 0.16);
  const contentTop = s + Math.round(canvas.height * 0.08);
  const contentHeight = canvas.height - contentTop - bottomHeight - s * 1.2;
  const isWide = canvas.aspectRatio >= 1.4;
  const leftWidth = isWide ? Math.round(canvas.width * 0.15) : Math.round(canvas.width * 0.2);
  const rightWidth = isWide ? Math.round(canvas.width * 0.2) : Math.round(canvas.width * 0.23);
  const gap = Math.round(canvas.width * 0.018);
  const centerLeft = s + leftWidth + gap;
  const centerWidth = canvas.width - centerLeft - rightWidth - gap - s;

  return {
    canvas,
    left: { left: s, top: contentTop, width: leftWidth, height: contentHeight },
    center: { left: centerLeft, top: contentTop, width: centerWidth, height: contentHeight },
    right: {
      right: s,
      top: contentTop,
      width: rightWidth,
      height: contentHeight
    },
    bottom: {
      left: s,
      right: s,
      bottom: s,
      height: bottomHeight
    }
  };
};
