import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BulletList } from "../components/content/BulletList";
import { TagList } from "../components/content/TagList";
import { Background } from "../components/layout/Background";
import { CaptionSafeArea } from "../components/layout/CaptionSafeArea";
import type { SchoolSpotlightVideo, UniversityReviewItem } from "../schema/videoSchema";
import { theme } from "../theme/theme";
import { getCanvasConfig } from "../utils/canvas";
import { autoLineBreak, estimateTextWidth, getResponsiveFontSize } from "../utils/text";
import { getActiveTimelineState, type ComputedTimeline } from "../utils/timeline";

interface SchoolSpotlightTemplateProps {
  video: SchoolSpotlightVideo;
  timeline: ComputedTimeline;
}

interface SchoolEntry {
  id: string;
  sectionIndex: number;
  itemIndex: number;
  globalIndex: number;
  sectionLabel: string;
  item: UniversityReviewItem;
}

export const getSchoolSpotlightEntries = (video: SchoolSpotlightVideo): SchoolEntry[] =>
  video.sections.flatMap((section, sectionIndex) =>
    section.items.map((item, itemIndex) => ({
      id: item.id,
      sectionIndex,
      itemIndex,
      globalIndex:
        video.sections.slice(0, sectionIndex).reduce((count, current) => count + current.items.length, 0) +
        itemIndex,
      sectionLabel: section.label,
      item
    }))
  );

export const getSchoolSpotlightKeyPointTextLayout = (text: string, maxWidth: number) => {
  const fontSize = getResponsiveFontSize(text, {
    maxWidth,
    maxFontSize: 34,
    minFontSize: 24
  });

  if (estimateTextWidth(text, fontSize) <= maxWidth) {
    return { fontSize, lines: [text] };
  }

  return {
    fontSize,
    lines: autoLineBreak(text, {
      fontSize,
      maxWidth,
      maxLines: 2,
      balanceLines: true
    })
  };
};

export const SchoolSpotlightTemplate = ({ video, timeline }: SchoolSpotlightTemplateProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const state = getActiveTimelineState(timeline, frame);
  const section = video.sections[state.activeSectionIndex];
  const item = section.items[state.activeItemIndex];
  const sectionTimeline = timeline.sections[state.activeSectionIndex];
  const itemTimeline = sectionTimeline.items[state.activeItemIndex];
  const localFrame = Math.min(
    Math.max(0, frame - itemTimeline.startFrame),
    itemTimeline.contentEndFrame - itemTimeline.startFrame
  );
  const canvas = getCanvasConfig(video.canvas.preset, video.canvas);
  const safe = canvas.safeArea;
  const headerTop = Math.round(safe * 0.62);
  const contentTop = Math.round(canvas.height * 0.117);
  const captionHeight = Math.round(canvas.height * 0.139);
  const contentBottom = safe + captionHeight;
  const contentHeight = canvas.height - contentTop - contentBottom;
  const leftWidth = Math.round(canvas.width * 0.224);
  const gap = Math.round(canvas.width * 0.019);
  const rightLeft = safe + leftWidth + gap;
  const rightWidth = canvas.width - rightLeft - safe;
  const entries = getSchoolSpotlightEntries(video);
  const activeGlobalIndex = entries.findIndex(
    (entry) => entry.sectionIndex === state.activeSectionIndex && entry.itemIndex === state.activeItemIndex
  );
  const enter = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 145, mass: 0.7 } });

  return (
    <AbsoluteFill style={{ fontFamily: '"Microsoft YaHei", "Noto Sans SC", sans-serif' }}>
      <Background motionFrame={localFrame} />
      <div
        style={{
          position: "absolute",
          left: safe,
          right: safe,
          top: headerTop,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <div style={{ color: theme.colors.textPrimary, fontSize: 42, fontWeight: 950 }}>
          {video.metadata.title}
        </div>
        <div style={{ color: theme.colors.textMuted, fontSize: 22 }}>
          {section.region} / {item.name}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: safe,
          top: contentTop,
          width: leftWidth,
          height: contentHeight
        }}
      >
        <SchoolNavigator entries={entries} activeIndex={activeGlobalIndex} />
      </div>

      <div
        style={{
          position: "absolute",
          left: rightLeft,
          top: contentTop,
          width: rightWidth,
          height: contentHeight,
          opacity: interpolate(enter, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px)`
        }}
      >
        <SchoolMainPanel item={item} panelWidth={rightWidth} frame={localFrame} />
      </div>

      <div
        style={{
          position: "absolute",
          left: rightLeft + Math.round(rightWidth * 0.08),
          width: Math.round(rightWidth * 0.84),
          bottom: Math.round(safe * 0.55),
          height: 96
        }}
      >
        <CaptionSafeArea />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 4,
          background: `linear-gradient(90deg, ${theme.colors.primary}, transparent ${Math.round(
            (frame / timeline.totalFrames) * 100
          )}%)`
        }}
      />
    </AbsoluteFill>
  );
};

const SchoolNavigator = ({ entries, activeIndex }: { entries: SchoolEntry[]; activeIndex: number }) => (
  <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 14 }}>
    {entries.map((entry, index) => {
      const active = index === activeIndex;
      const completed = index < activeIndex;
      return (
        <div
          key={entry.id}
          style={{
            minHeight: 118,
            borderRadius: 18,
            border: active ? "2px solid rgba(255,230,92,0.9)" : "1px solid rgba(255,255,255,0.12)",
            background: active
              ? "linear-gradient(120deg, rgba(255,230,92,0.12), rgba(11,18,31,0.88))"
              : "rgba(9,16,28,0.58)",
            boxShadow: active ? "0 0 24px rgba(255,230,92,0.28)" : "inset 0 0 18px rgba(255,255,255,0.025)",
            opacity: active ? 1 : completed ? 0.72 : 0.46,
            padding: 14,
            display: "grid",
            gridTemplateColumns: "62px 1fr",
            gap: 14,
            alignItems: "center"
          }}
        >
          <div
            style={{
              height: 62,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: active
                ? "linear-gradient(135deg, #fff1a4, #b89b41)"
                : "linear-gradient(135deg, rgba(139,79,196,0.82), rgba(99,55,126,0.68))",
              color: "#07101b",
              fontSize: 24,
              fontWeight: 950
            }}
          >
            {index + 1}
          </div>
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                color: active ? theme.colors.textPrimary : theme.colors.textSecondary,
                fontSize: getResponsiveFontSize(entry.item.name, {
                  maxWidth: 250,
                  maxFontSize: 28,
                  minFontSize: 20
                }),
                fontWeight: 950,
                whiteSpace: "nowrap"
              }}
            >
              {entry.item.name}
            </div>
            <div style={{ color: active ? theme.colors.primary : theme.colors.textMuted, fontSize: 17, marginTop: 6 }}>
              {entry.sectionLabel} / {entry.item.scoreBand ?? entry.item.city}
            </div>
          </div>
        </div>
      );
    })}
  </div>
);

const SchoolMainPanel = ({
  item,
  panelWidth,
  frame
}: {
  item: UniversityReviewItem;
  panelWidth: number;
  frame: number;
}) => {
  const titleSize = getResponsiveFontSize(item.name, {
    maxWidth: 720,
    maxFontSize: 72,
    minFontSize: 44
  });
  const subtitleLines = autoLineBreak(item.subtitle ?? "", {
    fontSize: 28,
    maxWidth: 940,
    maxLines: 2
  });
  const keyPointTextWidth = Math.max(620, panelWidth - 246);
  const keyPointLayout = getSchoolSpotlightKeyPointTextLayout(item.keyPoint, keyPointTextWidth);

  return (
    <div
      style={{
        height: "100%",
        display: "grid",
        gridTemplateRows: "1fr 130px 112px",
        gap: 14
      }}
    >
      <div
        style={{
          position: "relative",
          borderRadius: 22,
          border: "2px solid rgba(255,230,92,0.86)",
          background: "linear-gradient(145deg, rgba(9,16,28,0.96), rgba(11,19,33,0.88))",
          boxShadow: `${theme.shadow.card}, ${theme.glow.primary}`,
          padding: "34px 42px",
          overflow: "hidden"
        }}
      >
        <div style={{ color: "#8fd9ff", fontSize: 22, fontWeight: 900, letterSpacing: 4 }}>
          SCHOOL / SPOTLIGHT
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 30, alignItems: "flex-start" }}>
          <div>
            <div
              style={{
                color: theme.colors.primary,
                fontSize: titleSize,
                fontWeight: 950,
                lineHeight: 1.02,
                marginTop: 10,
                textShadow: "0 0 20px rgba(255,230,92,0.32)"
              }}
            >
              {item.name}
            </div>
            <div style={{ color: theme.colors.textSecondary, fontSize: 28, marginTop: 14, lineHeight: 1.22 }}>
              {subtitleLines.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
          </div>
          <div
            style={{
              color: theme.colors.primary,
              fontSize: 28,
              fontWeight: 950,
              padding: "15px 20px",
              borderRadius: 16,
              border: "1px solid rgba(255,230,92,0.75)",
              background: "rgba(255,230,92,0.09)",
              transform: "rotate(-4deg)",
              boxShadow: "0 0 18px rgba(255,230,92,0.2)",
              whiteSpace: "nowrap"
            }}
          >
            {item.scoreBand ?? item.city}
          </div>
        </div>
        <div style={{ marginTop: 18 }}>
          <TagList tags={item.tags} />
        </div>
        <div style={{ marginTop: 18 }}>
          <BulletList bullets={item.bullets} frame={frame} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <WideInfoCard title="王牌专业" value={item.aceMajors.join(" / ")} accent="primary" />
        <WideInfoCard title="就业方向" value={item.employment.join(" / ")} accent="normal" />
      </div>

      <div
        style={{
          borderRadius: 20,
          border: "2px solid rgba(255,230,92,0.74)",
          background: "linear-gradient(120deg, rgba(255,230,92,0.08), rgba(9,16,28,0.88))",
          boxShadow: "0 0 22px rgba(255,230,92,0.18)",
          padding: "18px 30px",
          display: "grid",
          gridTemplateColumns: "126px 1fr",
          alignItems: "center",
          gap: 20
        }}
      >
        <div>
          <div style={{ color: theme.colors.primary, fontSize: 20, fontWeight: 950 }}>核心观点</div>
        </div>
        <div
          style={{
            color: theme.colors.textPrimary,
            fontSize: keyPointLayout.fontSize,
            fontWeight: 930,
            lineHeight: 1.12
          }}
        >
          {keyPointLayout.lines.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

const WideInfoCard = ({
  title,
  value,
  accent
}: {
  title: string;
  value: string;
  accent: "primary" | "normal";
}) => (
  <div
    style={{
      borderRadius: 20,
      border: `1px solid ${accent === "primary" ? "rgba(255,230,92,0.52)" : "rgba(255,255,255,0.18)"}`,
      background: accent === "primary" ? "rgba(255,230,92,0.07)" : "rgba(255,255,255,0.045)",
          padding: "18px 26px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      minWidth: 0
    }}
  >
    <div style={{ color: accent === "primary" ? theme.colors.primary : "#8fd9ff", fontSize: 20, fontWeight: 950 }}>
      {title}
    </div>
    <div style={{ color: theme.colors.textSecondary, fontSize: 26, fontWeight: 850, lineHeight: 1.16, marginTop: 8 }}>
      {value}
    </div>
  </div>
);
