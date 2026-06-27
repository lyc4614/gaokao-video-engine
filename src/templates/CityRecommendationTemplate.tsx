import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Background } from "../components/layout/Background";
import { LeftNavigator } from "../components/layout/LeftNavigator";
import { RightDirectory } from "../components/layout/RightDirectory";
import { MainCard } from "../components/cards/MainCard";
import { KeyPointCard } from "../components/cards/KeyPointCard";
import { ProgressBar } from "../components/layout/ProgressBar";
import { CaptionSafeArea } from "../components/layout/CaptionSafeArea";
import type { CityRecommendationVideo } from "../schema/videoSchema";
import type { ComputedTimeline } from "../utils/timeline";
import { getActiveTimelineState } from "../utils/timeline";
import { getCanvasConfig, getFrameLayout } from "../utils/canvas";
import { theme } from "../theme/theme";

interface CityRecommendationTemplateProps {
  video: CityRecommendationVideo;
  timeline: ComputedTimeline;
}

export const CityRecommendationTemplate = ({
  video,
  timeline
}: CityRecommendationTemplateProps) => {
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
        <div
          style={{
            color: theme.colors.textPrimary,
            fontSize: 40,
            fontWeight: 950,
            textShadow: "0 0 18px rgba(255,255,255,0.16)"
          }}
        >
          {video.metadata.title}
        </div>
        <div style={{ color: theme.colors.textMuted, fontSize: 22 }}>
          {section.group} / {item.name}
        </div>
      </div>

      <div style={{ position: "absolute", ...layout.left }}>
        <LeftNavigator
          sections={video.sections}
          activeIndex={state.activeSectionIndex}
          completedCount={state.activeSectionIndex}
        />
      </div>
      <div style={{ position: "absolute", ...layout.center }}>
        <MainCard
          item={item}
          frame={localFrame}
        />
      </div>
      <div style={{ position: "absolute", ...layout.right }}>
        <RightDirectory
          items={section.items}
          activeIndex={state.activeItemIndex}
          completedCount={state.activeItemIndex}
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
