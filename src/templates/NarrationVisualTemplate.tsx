import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { NarrationVisualItem, NarrationVisualVideo } from "../schema/videoSchema";
import type { ComputedTimeline } from "../utils/timeline";
import { getActiveTimelineState } from "../utils/timeline";
import { autoLineBreak, getResponsiveFontSize } from "../utils/text";

interface NarrationVisualTemplateProps {
  video: NarrationVisualVideo;
  timeline: ComputedTimeline;
}

const accentByEmphasis: Record<NarrationVisualItem["emphasis"], string> = {
  neutral: "#c8f35d",
  warning: "#ffd95f",
  positive: "#77f2a1",
  critical: "#ff6b6b"
};

export const NarrationVisualTemplate = ({ video, timeline }: NarrationVisualTemplateProps) => {
  const frame = useCurrentFrame();
  const state = getActiveTimelineState(timeline, frame);
  const section = video.sections[state.activeSectionIndex];
  const item = section.items[state.activeItemIndex];
  const itemTimeline = timeline.sections[state.activeSectionIndex].items[state.activeItemIndex];
  const localFrame = Math.max(0, frame - itemTimeline.startFrame);
  const accent = accentByEmphasis[item.emphasis];

  return (
    <AbsoluteFill
      style={{
        background: "#050505",
        color: "#ffffff",
        fontFamily: '"Microsoft YaHei", "Noto Sans SC", sans-serif',
        overflow: "hidden"
      }}
    >
      <MinimalTextureBackground frame={frame} accent={accent} />
      <TopMeta title={video.metadata.title} label={section.sceneGroup ?? section.label} />
      <VisualStage item={item} frame={localFrame} accent={accent} />
      <NarrationCaption text={item.narration} keywords={item.keywords} frame={localFrame} accent={accent} />
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: `${(frame / timeline.totalFrames) * 100}%`,
          height: 5,
          background: accent,
          boxShadow: `0 0 18px ${accent}`
        }}
      />
    </AbsoluteFill>
  );
};

const MinimalTextureBackground = ({ frame, accent }: { frame: number; accent: string }) => {
  const drift = interpolate(frame, [0, 240], [0, 1], {
    extrapolateRight: "extend",
    extrapolateLeft: "clamp"
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 76% 18%, rgba(255,255,255,0.18), transparent 25%), radial-gradient(circle at 22% 66%, rgba(255,255,255,0.12), transparent 28%), linear-gradient(120deg, #030303 0%, #111 52%, #060606 100%)",
          transform: `scale(1.06) translate(${Math.sin(drift) * 14}px, ${Math.cos(drift * 0.8) * 10}px)`
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.18,
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.34) 0.7px, transparent 0.7px), radial-gradient(rgba(255,255,255,0.18) 0.8px, transparent 0.8px)",
          backgroundPosition: `${frame * -0.18}px ${frame * 0.08}px, ${frame * 0.12}px ${frame * -0.14}px`,
          backgroundSize: "7px 7px, 13px 13px",
          mixBlendMode: "screen"
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 50%, transparent 0%, transparent 42%, rgba(0,0,0,0.72) 100%), radial-gradient(circle at 46% 46%, ${accent}18, transparent 24%)`
        }}
      />
    </AbsoluteFill>
  );
};

const TopMeta = ({ title, label }: { title: string; label: string }) => (
  <div
    style={{
      position: "absolute",
      left: 54,
      top: 28,
      right: 54,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      color: "rgba(255,255,255,0.58)",
      fontSize: 18,
      fontWeight: 700,
      letterSpacing: 0
    }}
  >
    <span>{title}</span>
    <span>{label}</span>
  </div>
);

const VisualStage = ({
  item,
  frame,
  accent
}: {
  item: NarrationVisualItem;
  frame: number;
  accent: string;
}) => {
  return (
    <div
      style={{
        position: "absolute",
        left: 74,
        right: 74,
        top: 74,
        height: 360
      }}
    >
      {item.visualType === "dot" && <DotVisual frame={frame} />}
      {item.visualType === "bar-chart" && <BarChartVisual frame={frame} accent={accent} />}
      {item.visualType === "pill" && <PillVisual frame={frame} />}
      {item.visualType === "keyword" && <KeywordVisual item={item} frame={frame} accent={accent} />}
      {item.visualType === "comparison" && <ComparisonVisual item={item} frame={frame} accent={accent} />}
    </div>
  );
};

const DotVisual = ({ frame }: { frame: number }) => {
  const { fps } = useVideoConfig();
  const scale = spring({ frame, fps, config: { damping: 18, stiffness: 90 } });

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: 100,
        height: 100,
        marginLeft: -50,
        marginTop: -50,
        borderRadius: "50%",
        background: "#fff",
        transform: `scale(${scale})`,
        boxShadow: "0 0 46px rgba(255,255,255,0.18)"
      }}
    />
  );
};

const BarChartVisual = ({ frame, accent }: { frame: number; accent: string }) => {
  const bars = [0.78, 0.8, 0.7, 0.54];
  const axisOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp"
  });

  return (
    <div style={{ position: "absolute", left: 50, right: 70, top: 42, bottom: 20 }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: "88%",
          height: 2,
          background: "rgba(255,255,255,0.82)",
          opacity: axisOpacity
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: 2,
          height: "88%",
          background: "rgba(255,255,255,0.82)",
          opacity: axisOpacity
        }}
      />
      {bars.map((height, index) => {
        const progress = interpolate(frame - index * 7, [8, 30], [0, 1], {
          easing: Easing.bezier(0.16, 1, 0.3, 1),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp"
        });

        return (
          <div
            key={height}
            style={{
              position: "absolute",
              left: 64 + index * 150,
              bottom: 2,
              width: 74,
              height: `${height * 78 * progress}%`,
              borderRadius: 8,
              background: accent,
              boxShadow: `0 0 22px ${accent}55`
            }}
          />
        );
      })}
    </div>
  );
};

const PillVisual = ({ frame }: { frame: number }) => {
  const width = interpolate(frame, [0, 24], [0, 410], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 18,
        top: 158,
        width,
        height: 108,
        borderRadius: 999,
        background: "#ffffff",
        boxShadow: "0 0 32px rgba(255,255,255,0.14)"
      }}
    />
  );
};

const KeywordVisual = ({
  item,
  frame,
  accent
}: {
  item: NarrationVisualItem;
  frame: number;
  accent: string;
}) => {
  const keyword = item.keywords[0] ?? item.title ?? item.narration.slice(0, 8);
  const fontSize = getResponsiveFontSize(keyword, {
    maxWidth: 760,
    maxFontSize: 92,
    minFontSize: 54
  });
  const opacity = interpolate(frame, [0, 16], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp"
  });
  const y = interpolate(frame, [0, 24], [28, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 112,
        textAlign: "center",
        fontSize,
        fontWeight: 950,
        opacity,
        transform: `translateY(${y}px)`,
        textShadow: `0 0 28px ${accent}66`
      }}
    >
      {keyword}
    </div>
  );
};

const ComparisonVisual = ({
  item,
  frame,
  accent
}: {
  item: NarrationVisualItem;
  frame: number;
  accent: string;
}) => {
  const left = item.keywords[0] ?? "现在";
  const right = item.keywords[1] ?? "未来";
  const reveal = interpolate(frame, [0, 24], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 120,
        right: 120,
        top: 120,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 34,
        opacity: reveal
      }}
    >
      {[left, right].map((text, index) => (
        <div
          key={text}
          style={{
            height: 132,
            border: `3px solid ${index === 1 ? accent : "rgba(255,255,255,0.86)"}`,
            borderRadius: 999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: index === 1 ? accent : "#fff",
            fontSize: 46,
            fontWeight: 950,
            transform: `translateY(${(1 - reveal) * (index === 0 ? 26 : -26)}px)`
          }}
        >
          {text}
        </div>
      ))}
    </div>
  );
};

const NarrationCaption = ({
  text,
  keywords,
  frame,
  accent
}: {
  text: string;
  keywords: string[];
  frame: number;
  accent: string;
}) => {
  const visibleLength = Math.min(text.length, Math.ceil(frame / 1.6));
  const visibleText = text.slice(0, visibleLength);
  const fontSize = getResponsiveFontSize(text, {
    maxWidth: 760,
    maxFontSize: 43,
    minFontSize: 32
  });
  const lines = autoLineBreak(visibleText, {
    fontSize,
    maxWidth: 760,
    maxLines: 2,
    balanceLines: true
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 64,
        bottom: 14,
        minHeight: 112,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        fontSize,
        lineHeight: 1.18,
        fontWeight: 950,
        textShadow: "0 3px 6px rgba(0,0,0,0.9), 0 0 10px rgba(0,0,0,0.95)"
      }}
    >
      {lines.map((line) => (
        <div key={line}>
          <HighlightedLine line={line} keywords={keywords} accent={accent} />
        </div>
      ))}
    </div>
  );
};

const HighlightedLine = ({
  line,
  keywords,
  accent
}: {
  line: string;
  keywords: string[];
  accent: string;
}) => {
  const keyword = keywords.find((candidate) => line.includes(candidate));
  if (!keyword) {
    return <>{line}</>;
  }

  const [before, ...afterParts] = line.split(keyword);
  const after = afterParts.join(keyword);
  return (
    <>
      {before}
      <span style={{ color: accent, textShadow: `0 0 14px ${accent}88` }}>{keyword}</span>
      {after}
    </>
  );
};
