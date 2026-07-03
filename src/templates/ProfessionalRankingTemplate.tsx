import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Background } from "../components/layout/Background";
import { CaptionSafeArea } from "../components/layout/CaptionSafeArea";
import { ProgressBar } from "../components/layout/ProgressBar";
import type { ProfessionalRankingVideo } from "../schema/videoSchema";
import { theme } from "../theme/theme";
import { getCanvasConfig } from "../utils/canvas";
import { autoLineBreak, getResponsiveFontSize } from "../utils/text";
import type { ComputedTimeline } from "../utils/timeline";
import { getActiveTimelineState } from "../utils/timeline";

type RankingSection = ProfessionalRankingVideo["sections"][number];
type RankingItem = RankingSection["items"][number];

interface ProfessionalRankingTemplateProps {
  video: ProfessionalRankingVideo;
  timeline: ComputedTimeline;
}

export const ProfessionalRankingTemplate = ({
  video,
  timeline
}: ProfessionalRankingTemplateProps) => {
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
  const headerHeight = 108;
  const captionHeight = Math.round(canvas.height * 0.1);
  const keyStripHeight = 82;
  const keyStripGap = 18;
  const contentTop = safe + headerHeight;
  const contentBottom = safe + captionHeight + keyStripHeight + keyStripGap;
  const contentHeight = canvas.height - contentTop - contentBottom;
  const leftWidth = Math.round(canvas.width * 0.25);
  const rightWidth = Math.round(canvas.width * 0.24);
  const gap = 28;
  const centerWidth = canvas.width - safe * 2 - leftWidth - rightWidth - gap * 2;
  const progress = interpolate(localFrame, [0, fps * 0.55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1)
  });

  return (
    <AbsoluteFill style={{ fontFamily: '"Microsoft YaHei", "Noto Sans SC", sans-serif' }}>
      <Background motionFrame={frame} />
      <Header title={video.metadata.title} subtitle={video.metadata.subtitle} />
      <div
        style={{
          position: "absolute",
          left: safe,
          top: contentTop,
          width: leftWidth,
          height: contentHeight
        }}
      >
        <TierRail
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
          width: centerWidth,
          height: contentHeight
        }}
      >
        <RankingBoard section={section} item={item} frame={localFrame} progress={progress} />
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
        <DecisionPanel section={section} item={item} frame={localFrame} conversion={video.conversion} />
      </div>
      <div
        style={{
          position: "absolute",
          left: safe + leftWidth + gap,
          width: centerWidth,
          bottom: safe + captionHeight + keyStripGap,
          height: keyStripHeight
        }}
      >
        <KeyPointStrip text={item.keyPoint} />
      </div>
      <div
        style={{
          position: "absolute",
          left: safe + leftWidth + gap + Math.round(centerWidth * 0.08),
          width: Math.round(centerWidth * 0.84),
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

const Header = ({ title, subtitle }: { title: string; subtitle?: string }) => (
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
          color: "#8fd9ff",
          fontSize: 22,
          fontWeight: 900,
          letterSpacing: 4
        }}
      >
        路径分层榜
      </div>
      <div
        style={{
          color: theme.colors.textPrimary,
          fontSize: getResponsiveFontSize(title, {
            maxWidth: 980,
            maxFontSize: 54,
            minFontSize: 38
          }),
          fontWeight: 950,
          marginTop: 6,
          textShadow: "0 0 18px rgba(255,255,255,0.18)"
        }}
      >
        {title}
      </div>
    </div>
    <div
      style={{
        color: theme.colors.textMuted,
        fontSize: 24,
        lineHeight: 1.35,
        maxWidth: 520,
        textAlign: "right"
      }}
    >
      {subtitle ?? "专业 / 路径 / 风险"}
    </div>
  </div>
);

const TierRail = ({
  sections,
  activeSectionIndex,
  activeItemIndex
}: {
  sections: RankingSection[];
  activeSectionIndex: number;
  activeItemIndex: number;
}) => (
  <div
    style={{
      height: "100%",
      borderRadius: 24,
      padding: 22,
      background: "rgba(6, 12, 22, 0.72)",
      border: "1px solid rgba(255,255,255,0.13)",
      boxShadow: "inset 0 0 38px rgba(255,255,255,0.035)"
    }}
  >
    <div
      style={{
        color: theme.colors.primary,
        fontSize: 22,
        fontWeight: 950,
        marginBottom: 18
      }}
    >
      分层地图
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
      {sections.map((section, sectionIndex) => {
        const active = sectionIndex === activeSectionIndex;
        return (
          <div
            key={section.id}
            style={{
              borderRadius: 18,
              padding: "14px 15px",
              background: active ? "rgba(255,230,92,0.14)" : "rgba(255,255,255,0.045)",
              border: `1px solid ${
                active ? "rgba(255,230,92,0.72)" : "rgba(255,255,255,0.12)"
              }`,
              opacity: sectionIndex < activeSectionIndex ? 0.62 : 1
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 14,
                  background: active ? theme.colors.primary : "rgba(255,255,255,0.1)",
                  color: active ? "#11151d" : theme.colors.textSecondary,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 24,
                  fontWeight: 950
                }}
              >
                {section.level}
              </div>
              <div>
                <div
                  style={{
                    color: active ? theme.colors.textPrimary : theme.colors.textSecondary,
                    fontSize: 24,
                    fontWeight: 930
                  }}
                >
                  {section.levelName}
                </div>
                <div style={{ color: theme.colors.textMuted, fontSize: 17, marginTop: 2 }}>
                  {active ? `${activeItemIndex + 1}/${section.items.length}` : section.label}
                </div>
              </div>
            </div>
            <div
              style={{
                color: theme.colors.textMuted,
                fontSize: 17,
                lineHeight: 1.28,
                marginTop: 9
              }}
            >
              {section.title}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

const RankingBoard = ({
  section,
  item,
  frame,
  progress
}: {
  section: RankingSection;
  item: RankingItem;
  frame: number;
  progress: number;
}) => {
  const titleSize = getResponsiveFontSize(item.name, {
    maxWidth: 640,
    maxFontSize: 68,
    minFontSize: 42
  });
  const subtitleLines = autoLineBreak(item.subtitle ?? section.description ?? "", {
    fontSize: 25,
    maxWidth: 720,
    maxLines: 2
  });

  return (
    <div
      style={{
        height: "100%",
        borderRadius: 26,
        background:
          "linear-gradient(160deg, rgba(10,18,31,0.97), rgba(7,13,22,0.94) 58%, rgba(16,21,30,0.9))",
        border: "2px solid rgba(255,230,92,0.86)",
        boxShadow: `${theme.shadow.card}, ${theme.glow.primary}`,
        padding: "34px 42px",
        position: "relative",
        overflow: "hidden",
        opacity: progress,
        transform: `translateY(${(1 - progress) * 18}px) scale(${0.985 + progress * 0.015})`
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -36,
          top: -38,
          width: 220,
          height: 220,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,230,92,0.18), transparent 67%)"
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 24 }}>
          <div
            style={{
              width: 94,
              height: 94,
              borderRadius: 24,
              background: "linear-gradient(180deg, #ffe65c, #ffbf3c)",
              color: "#10141c",
              fontSize: 52,
              fontWeight: 1000,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 28px rgba(255,230,92,0.35)"
            }}
          >
            {section.level}
          </div>
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                color: "#8fd9ff",
                fontSize: 22,
                fontWeight: 950,
                letterSpacing: 3,
                marginBottom: 4
              }}
            >
              {section.levelName}
            </div>
            <div
              style={{
                color: theme.colors.primary,
                fontSize: titleSize,
                fontWeight: 1000,
                lineHeight: 1,
                textShadow: "0 0 20px rgba(255,230,92,0.28)"
              }}
            >
              {item.name}
            </div>
            <div style={{ marginTop: 10 }}>
              {subtitleLines.map((line) => (
                <div
                  key={line}
                  style={{ color: theme.colors.textSecondary, fontSize: 25, lineHeight: 1.25 }}
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
        <TagRow tags={item.tags} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 26 }}>
          {item.bullets.map((bullet, index) => {
            const active = frame > 12 + index * 9;
            const lines = autoLineBreak(bullet, { fontSize: 26, maxWidth: 360, maxLines: 2 });
            return (
              <div
                key={bullet}
                style={{
                  minHeight: 86,
                  borderRadius: 18,
                  border: `1px solid ${
                    active ? "rgba(255,230,92,0.6)" : "rgba(255,255,255,0.14)"
                  }`,
                  background: active ? "rgba(255,230,92,0.095)" : "rgba(255,255,255,0.045)",
                  padding: "16px 18px",
                  opacity: active ? 1 : 0.52
                }}
              >
                {lines.map((line) => (
                  <div
                    key={line}
                    style={{
                      color: theme.colors.textPrimary,
                      fontSize: 26,
                      fontWeight: 850,
                      lineHeight: 1.2
                    }}
                  >
                    {line}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
        <PathRow paths={item.careerPaths ?? []} />
      </div>
    </div>
  );
};

const DecisionPanel = ({
  section,
  item,
  frame,
  conversion
}: {
  section: RankingSection;
  item: RankingItem;
  frame: number;
  conversion?: ProfessionalRankingVideo["conversion"];
}) => {
  const reveal = interpolate(frame, [8, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <div
      style={{
        height: "100%",
        borderRadius: 24,
        padding: 24,
        background: "rgba(6, 12, 22, 0.76)",
        border: "1px solid rgba(255,255,255,0.14)",
        opacity: reveal
      }}
    >
      <PanelBlock label="当前逻辑" title={section.title} text={section.description ?? ""} />
      <PanelBlock
        label="风险提醒"
        title={item.riskLevel ?? "需要核验"}
        text="先确认孩子能力、家庭预算和长期路径，避免只按热门程度做判断。"
        tone="warning"
      />
      <PanelBlock
        label="下一步动作"
        title={item.recommendation ?? conversion?.keyword ?? "先做初筛"}
        text={
          conversion
            ? `${conversion.privateAction}，${conversion.softwareEntry}。`
            : "把分数区间、专业倾向和城市偏好放进同一张规划表，不要单点判断。"
        }
        tone="primary"
      />
    </div>
  );
};

const PanelBlock = ({
  label,
  title,
  text,
  tone = "normal"
}: {
  label: string;
  title: string;
  text: string;
  tone?: "normal" | "primary" | "warning";
}) => {
  const color =
    tone === "primary" ? theme.colors.primary : tone === "warning" ? theme.colors.warning : "#8fd9ff";
  const lines = autoLineBreak(text, { fontSize: 20, maxWidth: 370, maxLines: 3 });

  return (
    <div
      style={{
        borderRadius: 18,
        padding: "17px 18px",
        marginBottom: 16,
        background: tone === "primary" ? "rgba(255,230,92,0.08)" : "rgba(255,255,255,0.045)",
        border: `1px solid ${tone === "primary" ? "rgba(255,230,92,0.45)" : "rgba(255,255,255,0.13)"}`
      }}
    >
      <div style={{ color, fontSize: 16, fontWeight: 950, letterSpacing: 2 }}>{label}</div>
      <div
        style={{
          color: theme.colors.textPrimary,
          fontSize: 25,
          fontWeight: 950,
          marginTop: 6,
          lineHeight: 1.15
        }}
      >
        {title}
      </div>
      <div style={{ marginTop: 9 }}>
        {lines.map((line) => (
          <div
            key={line}
            style={{ color: theme.colors.textSecondary, fontSize: 20, lineHeight: 1.3 }}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
};

const TagRow = ({ tags }: { tags: string[] }) => (
  <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 24 }}>
    {tags.map((tag, index) => (
      <span
        key={tag}
        style={{
          color: index === 0 ? "#10141c" : theme.colors.textPrimary,
          background: index === 0 ? theme.colors.primary : "rgba(255,255,255,0.11)",
          border: "1px solid rgba(255,255,255,0.22)",
          borderRadius: 999,
          padding: "8px 14px",
          fontSize: 20,
          fontWeight: 900
        }}
      >
        {tag}
      </span>
    ))}
  </div>
);

const PathRow = ({ paths }: { paths: string[] }) => {
  if (paths.length === 0) {
    return null;
  }

  return (
    <div style={{ marginTop: 26 }}>
      <div style={{ color: theme.colors.textMuted, fontSize: 18, fontWeight: 850 }}>职业路径</div>
      <div style={{ display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap" }}>
        {paths.map((path) => (
          <div
            key={path}
            style={{
              color: theme.colors.textPrimary,
              fontSize: 23,
              fontWeight: 900,
              borderRadius: 14,
              padding: "10px 14px",
              background: "rgba(143,217,255,0.12)",
              border: "1px solid rgba(143,217,255,0.34)"
            }}
          >
            {path}
          </div>
        ))}
      </div>
    </div>
  );
};

const KeyPointStrip = ({ text }: { text: string }) => {
  const lines = autoLineBreak(text, {
    fontSize: 28,
    maxWidth: 780,
    maxLines: 2,
    balanceLines: true
  });

  return (
    <div
      style={{
        height: "100%",
        borderRadius: 18,
        background: "linear-gradient(90deg, rgba(255,230,92,0.18), rgba(255,255,255,0.07))",
        border: "1px solid rgba(255,230,92,0.58)",
        display: "flex",
        alignItems: "center",
        padding: "0 26px"
      }}
    >
      <div style={{ color: theme.colors.primary, fontSize: 18, fontWeight: 950, marginRight: 20 }}>
        结论
      </div>
      <div>
        {lines.map((line) => (
          <div
            key={line}
            style={{ color: theme.colors.textPrimary, fontSize: 28, fontWeight: 950, lineHeight: 1.12 }}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
};
