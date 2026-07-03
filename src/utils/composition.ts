import type { VideoSchema } from "../schema/videoSchema";
import { normalizeVideoData } from "../schema/validation";
import { getCanvasConfig } from "./canvas";
import { buildTimeline } from "./timeline";

const compositionIds: Record<VideoSchema["templateType"], string> = {
  "city-recommendation": "CityRecommendation",
  "university-review": "UniversityReview",
  "school-spotlight": "SchoolSpotlight",
  "professional-ranking": "ProfessionalRanking",
  "admission-knowledge": "AdmissionKnowledge",
  "narration-visual": "NarrationVisual"
};

export const getVideoCompositionMetadata = (rawVideo: unknown, idOverride?: string) => {
  const video = normalizeVideoData(rawVideo);
  const canvas = getCanvasConfig(video.canvas.preset, video.canvas);
  const timeline = buildTimeline(video);

  return {
    id: idOverride ?? compositionIds[video.templateType],
    width: canvas.width,
    height: canvas.height,
    fps: timeline.fps,
    durationInFrames: timeline.totalFrames
  };
};
