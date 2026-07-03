import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CaptionSafeArea } from "../components/layout/CaptionSafeArea";
import { ProgressBar } from "../components/layout/ProgressBar";
import type { AdmissionKnowledgeVideo } from "../schema/videoSchema";
import { theme } from "../theme/theme";
import { getCanvasConfig } from "../utils/canvas";
import { autoLineBreak, getResponsiveFontSize } from "../utils/text";
import type { ComputedTimeline } from "../utils/timeline";
import { getActiveTimelineState } from "../utils/timeline";

type KnowledgeSection = AdmissionKnowledgeVideo["sections"][number];
type KnowledgeItem = KnowledgeSection["items"][number];

interface AdmissionKnowledgeTemplateProps {
  video: AdmissionKnowledgeVideo;
  timeline: ComputedTimeline;
}

export const AdmissionKnowledgeTemplate = ({
  video,
  timeline
}: AdmissionKnowledgeTemplateProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const state = getActiveTimelineState(timeline, frame);
  const section = video.sections[state.activeSectionIndex];
  const item = section.items[state.activeItemIndex];
  const sectionTimeline = timeline.sections[state.activeSectionIndex];
  const itemTimeline = sectionTimeline.items[state.activeItemIndex];
  const localFrame = Math.max(0, frame - itemTimeline.startFrame);
  const canvas = getCanvasConfig(video.canvas.preset, video.canvas);
  const safe = canvas.safeArea;
  const headerHeight = 118;
  const captionHeight = Math.round(canvas.height * 0.1);
  const contentTop = safe + headerHeight;
  const contentHeight = canvas.height - contentTop - safe - captionHeight;
  const leftWidth = Math.round(canvas.width * 0.22);
  const rightWidth = Math.round(canvas.width * 0.24);
  const gap = 28;
  const boardWidth = canvas.width - safe * 2 - leftWidth - rightWidth - gap * 2;
  const enter = interpolate(localFrame, [0, fps * 0.45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1)
  });

  return (
    <AbsoluteFill style={{ fontFamily: '"Microsoft YaHei", "Noto Sans SC", sans-serif' }}>
      <LectureBackground frame={frame} />
      <LectureHeader title={video.metadata.title} subtitle={video.metadata.subtitle} />
      <div
        style={{
          position: "absolute",
          left: safe,
          top: contentTop,
          width: leftWidth,
          height: contentHeight
        }}
      >
        <StepNavigator
          sections={video.sections}
          activeSectionIndex={state.activeSectionIndex}
          activeItemIndex={state.activeItemIndex}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: safe + leftWidth + gap,
          top: contentTop,
          width: boardWidth,
          height: contentHeight,
          opacity: enter,
          transform: `translateY(${(1 - enter) * 16}px)`
        }}
      >
        <LectureBoard section={section} item={item} frame={localFrame} />
      </div>
      <div
        style={{
          position: "absolute",
          right: safe,
          top: contentTop,
          width: rightWidth,
          height: contentHeight
        }}
      >
        <SideNotes section={section} item={item} frame={localFrame} conversion={video.conversion} />
      </div>
      <div
        style={{
          position: "absolute",
          left: safe + leftWidth + gap + Math.round(boardWidth * 0.08),
          width: Math.round(boardWidth * 0.84),
          bottom: Math.round(safe * 0.5),
          height: 48
        }}
      >
        <CaptionSafeArea />
      </div>
      <ProgressBar progress={frame / timeline.totalFrames} />
    </AbsoluteFill>
  );
};

const LectureBackground = ({ frame }: { frame: number }) => {
  const drift = interpolate(frame % 180, [0, 180], [0, 36], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 84% 10%, rgba(69,212,131,0.18), transparent 28%), linear-gradient(135deg, #05070b 0%, #0a0e14 52%, #10141b 100%)",
        overflow: "hidden"
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.22,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "38px 38px",
          transform: `translate(${drift * -0.25}px, ${drift * -0.18}px)`
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "4%",
          top: "12%",
          color: "rgba(255,255,255,0.04)",
          fontSize: 210,
          fontWeight: 1000,
          letterSpacing: 0
        }}
      >
        PLAN
      </div>
    </AbsoluteFill>
  );
};

const LectureHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div
    style={{
      position: "absolute",
      left: 56,
      right: 56,
      top: 34,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start"
    }}
  >
    <div>
      <div
        style={{
          color: theme.colors.success,
          fontSize: 22,
          fontWeight: 950,
          letterSpacing: 4
        }}
      >
        PLANNING LESSON
      </div>
      <div
        style={{
          color: "#ffffff",
          fontSize: getResponsiveFontSize(title, {
            maxWidth: 980,
            maxFontSize: 54,
            minFontSize: 38
          }),
          fontWeight: 1000,
          marginTop: 8
        }}
      >
        {title}
      </div>
    </div>
    <div
      style={{
        color: "rgba(255,255,255,0.58)",
        fontSize: 24,
        maxWidth: 520,
        lineHeight: 1.35,
        textAlign: "right"
      }}
    >
      {subtitle ?? "判断标准 / 案例坑点 / 承接动作"}
    </div>
  </div>
);

const StepNavigator = ({
  sections,
  activeSectionIndex,
  activeItemIndex
}: {
  sections: KnowledgeSection[];
  activeSectionIndex: number;
  activeItemIndex: number;
}) => (
  <div
    style={{
      height: "100%",
      borderRadius: 22,
      background: "rgba(255,255,255,0.055)",
      border: "1px solid rgba(255,255,255,0.15)",
      padding: 22
    }}
  >
    <div style={{ color: theme.colors.success, fontSize: 22, fontWeight: 950, marginBottom: 18 }}>
      Lesson Flow
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {sections.map((section, index) => {
        const active = index === activeSectionIndex;
        return (
          <div
            key={section.id}
            style={{
              borderRadius: 16,
              padding: "15px 16px",
              background: active ? "rgba(69,212,131,0.15)" : "rgba(255,255,255,0.055)",
              border: `1px solid ${
                active ? "rgba(69,212,131,0.6)" : "rgba(255,255,255,0.13)"
              }`,
              opacity: index < activeSectionIndex ? 0.58 : 1
            }}
          >
            <div style={{ color: active ? "#ffffff" : theme.colors.textSecondary, fontSize: 24, fontWeight: 950 }}>
              {section.step}
            </div>
            <div style={{ color: theme.colors.textMuted, fontSize: 17, marginTop: 5 }}>
              {active ? `${activeItemIndex + 1}/${section.items.length}` : section.label}
            </div>
            <div style={{ color: theme.colors.textSecondary, fontSize: 19, lineHeight: 1.25, marginTop: 8 }}>
              {section.title}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

const LectureBoard = ({
  section,
  item,
  frame
}: {
  section: KnowledgeSection;
  item: KnowledgeItem;
  frame: number;
}) => {
  const titleSize = getResponsiveFontSize(item.title, {
    maxWidth: 760,
    maxFontSize: 64,
    minFontSize: 38
  });
  const descriptionLines = autoLineBreak(section.description ?? "", {
    fontSize: 24,
    maxWidth: 760,
    maxLines: 2
  });

  return (
    <div
      style={{
        height: "100%",
        borderRadius: 24,
        background: "#f6f7f2",
        border: "2px solid rgba(255,255,255,0.92)",
        boxShadow: "0 32px 80px rgba(0,0,0,0.36)",
        padding: "34px 42px",
        color: "#12161d",
        position: "relative",
        overflow: "hidden"
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(rgba(18,22,29,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(18,22,29,0.045) 1px, transparent 1px)",
          backgroundSize: "34px 34px"
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ color: "#ef5b46", fontSize: 23, fontWeight: 1000, letterSpacing: 3 }}>
          {section.step} / {section.label}
        </div>
        <div
          style={{
            color: "#11151d",
            fontSize: titleSize,
            fontWeight: 1000,
            lineHeight: 1.06,
            marginTop: 9
          }}
        >
          {item.title}
        </div>
        <div style={{ marginTop: 9 }}>
          {descriptionLines.map((line) => (
            <div key={line} style={{ color: "#515a68", fontSize: 24, lineHeight: 1.3 }}>
              {line}
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1.08fr 0.92fr", gap: 22, marginTop: 28 }}>
          <Checklist criteria={item.criteria} frame={frame} />
          <MiniCase examples={item.examples ?? []} pitfalls={item.pitfalls ?? []} frame={frame} />
        </div>
        <BulletNote bullets={item.bullets} frame={frame} />
      </div>
    </div>
  );
};

const Checklist = ({ criteria, frame }: { criteria: string[]; frame: number }) => (
  <div>
    <div style={{ color: "#11151d", fontSize: 25, fontWeight: 1000, marginBottom: 14 }}>
      判断清单
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {criteria.map((criterion, index) => {
        const active = frame > 10 + index * 11;
        return (
          <div
            key={criterion}
            style={{
              borderRadius: 16,
              border: `2px solid ${active ? "#10141c" : "rgba(17,21,29,0.16)"}`,
              background: active ? "#ffffff" : "rgba(255,255,255,0.58)",
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              gap: 14
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 8,
                background: active ? theme.colors.success : "transparent",
                border: `2px solid ${active ? theme.colors.success : "rgba(17,21,29,0.26)"}`,
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 19,
                fontWeight: 1000
              }}
            >
              {active ? "✓" : ""}
            </div>
            <div style={{ color: "#11151d", fontSize: 27, fontWeight: 900, lineHeight: 1.18 }}>
              {criterion}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

export type MiniCaseRow = {
  text: string;
  type: "example" | "pitfall";
};

export const buildMiniCaseRows = (examples: string[], pitfalls: string[]): MiniCaseRow[] => [
  ...examples.slice(0, 2).map((text) => ({ text, type: "example" as const })),
  ...pitfalls.slice(0, 2).map((text) => ({ text, type: "pitfall" as const }))
];

const MiniCase = ({
  examples,
  pitfalls,
  frame
}: {
  examples: string[];
  pitfalls: string[];
  frame: number;
}) => {
  const active = frame > 38;
  const rows = buildMiniCaseRows(examples, pitfalls);

  return (
    <div
      style={{
        borderRadius: 20,
        background: "#11151d",
        color: "#ffffff",
        padding: "22px 22px",
        minHeight: 250,
        opacity: active ? 1 : 0.72
      }}
    >
      <div style={{ color: "#ef5b46", fontSize: 20, fontWeight: 1000, letterSpacing: 2 }}>
        案例 / 坑点
      </div>
      <div style={{ marginTop: 16 }}>
        {rows.map((row, index) => (
          <div
            key={`${row.text}-${index}`}
            style={{
              borderTop: index === 0 ? "none" : "1px solid rgba(255,255,255,0.13)",
              paddingTop: index === 0 ? 0 : 11,
              marginTop: index === 0 ? 0 : 11,
              color: row.type === "example" ? theme.colors.textPrimary : theme.colors.warning,
              fontSize: 23,
              fontWeight: 850,
              lineHeight: 1.24
            }}
          >
            {row.text}
          </div>
        ))}
      </div>
    </div>
  );
};

const BulletNote = ({ bullets, frame }: { bullets: string[]; frame: number }) => {
  if (bullets.length === 0) {
    return null;
  }

  return (
    <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
      {bullets.slice(0, 4).map((bullet, index) => {
        const active = frame > 54 + index * 8;
        return (
          <div
            key={bullet}
            style={{
              borderRadius: 14,
              padding: "12px 15px",
              background: active ? "rgba(239,91,70,0.1)" : "rgba(17,21,29,0.045)",
              border: `1px solid ${active ? "rgba(239,91,70,0.36)" : "rgba(17,21,29,0.14)"}`,
              color: "#11151d",
              fontSize: 22,
              fontWeight: 850,
              lineHeight: 1.22
            }}
          >
            {bullet}
          </div>
        );
      })}
    </div>
  );
};

const SideNotes = ({
  section,
  item,
  frame,
  conversion
}: {
  section: KnowledgeSection;
  item: KnowledgeItem;
  frame: number;
  conversion?: AdmissionKnowledgeVideo["conversion"];
}) => {
  const lines = autoLineBreak(item.keyPoint || section.keyPoint || "", {
    fontSize: 25,
    maxWidth: 380,
    maxLines: 4
  });
  const reveal = interpolate(frame, [18, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <div
      style={{
        height: "100%",
        borderRadius: 22,
        background: "rgba(255,255,255,0.055)",
        border: "1px solid rgba(255,255,255,0.15)",
        padding: 24,
        opacity: reveal
      }}
    >
      <div
        style={{
          borderRadius: 18,
          background: "rgba(69,212,131,0.12)",
          border: "1px solid rgba(69,212,131,0.5)",
          padding: "18px 18px"
        }}
      >
        <div style={{ color: theme.colors.success, fontSize: 18, fontWeight: 1000 }}>
          核心结论
        </div>
        <div style={{ marginTop: 12 }}>
          {lines.map((line) => (
            <div
              key={line}
              style={{ color: "#ffffff", fontSize: 25, fontWeight: 950, lineHeight: 1.22 }}
            >
              {line}
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          borderRadius: 18,
          background: "rgba(255,255,255,0.055)",
          border: "1px solid rgba(255,255,255,0.12)",
          padding: "18px 18px",
          marginTop: 16
        }}
      >
        <div style={{ color: "#8fd9ff", fontSize: 18, fontWeight: 1000 }}>
          私域承接
        </div>
        <div style={{ color: theme.colors.textSecondary, fontSize: 22, lineHeight: 1.3, marginTop: 11 }}>
          {conversion
            ? `评论区回复「${conversion.keyword}」，${conversion.privateAction}，${conversion.softwareEntry}。`
            : "评论区回复关键词，领取同主题资料，再进入软件做个人版本。"}
        </div>
        <div style={{ display: "none" }}>
          评论区回复关键词，领取同主题规划表，再进入软件做个人版本。
        </div>
      </div>
    </div>
  );
};
