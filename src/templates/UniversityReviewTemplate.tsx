import { AbsoluteFill, useCurrentFrame } from "remotion";
import { UniversityMainCard } from "../components/cards/UniversityMainCard";
import { KeyPointCard } from "../components/cards/KeyPointCard";
import { Background } from "../components/layout/Background";
import { CaptionSafeArea } from "../components/layout/CaptionSafeArea";
import { LeftNavigator } from "../components/layout/LeftNavigator";
import { ProgressBar } from "../components/layout/ProgressBar";
import { RightDirectory } from "../components/layout/RightDirectory";
import type { UniversityReviewVideo } from "../schema/videoSchema";
import { theme } from "../theme/theme";
import { getCanvasConfig, getFrameLayout } from "../utils/canvas";
import { getActiveTimelineState, type ComputedTimeline } from "../utils/timeline";

interface UniversityReviewTemplateProps {
  video: UniversityReviewVideo;
  timeline: ComputedTimeline;
}

export const UniversityReviewTemplate = ({ video, timeline }: UniversityReviewTemplateProps) => {
  const frame = useCurrentFrame();
  const state = getActiveTimelineState(timeline, frame);
  const section = video.sections[state.activeSectionIndex];
  const item = section.items[state.activeItemIndex];
  const canvas = getCanvasConfig(video.canvas.preset, video.canvas);
  const layout = getFrameLayout(canvas);
  const sectionTimeline = timeline.sections[state.activeSectionIndex];
  const itemTimeline = sectionTimeline.items[state.activeItemIndex];
  const localFrame = Math.min(Math.max(0, frame - itemTimeline.startFrame), itemTimeline.contentEndFrame - itemTimeline.startFrame);

  return (
    <AbsoluteFill style={{ fontFamily: '"Microsoft YaHei", "Noto Sans SC", sans-serif' }}>
      <Background motionFrame={localFrame} />
      <div
        style={{
          position: "absolute",
          left: canvas.safeArea,
          right: canvas.safeArea,
          top: canvas.safeArea * 0.44,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <div style={{ color: theme.colors.textPrimary, fontSize: 40, fontWeight: 950, textShadow: "0 0 18px rgba(255,255,255,0.16)" }}>
          {video.metadata.title}
        </div>
        <div style={{ color: theme.colors.textMuted, fontSize: 22 }}>
          {section.region} / {item.name}
        </div>
      </div>

      <div style={{ position: "absolute", ...layout.left }}>
        <LeftNavigator sections={video.sections} activeIndex={state.activeSectionIndex} completedCount={state.activeSectionIndex} />
      </div>
      <div style={{ position: "absolute", ...layout.center }}>
        <UniversityMainCard item={item} frame={localFrame} />
      </div>
      <div style={{ position: "absolute", ...layout.right }}>
        <RightDirectory
          items={section.items}
          activeIndex={state.activeItemIndex}
          completedCount={state.activeItemIndex}
          compact={section.items.length > 6}
        />
      </div>
      <div style={{ position: "absolute", ...layout.bottom }}>
        <KeyPointCard text={item.keyPoint} width={Number(layout.bottom.width)} />
      </div>
      <div style={{ position: "absolute", ...layout.caption }}>
        <CaptionSafeArea />
      </div>
      <ProgressBar progress={frame / timeline.totalFrames} />
    </AbsoluteFill>
  );
};
