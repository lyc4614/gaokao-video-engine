import type { VideoSchema } from "../schema/videoSchema";
import { getCanvasConfig } from "./canvas";
import { buildTimeline } from "./timeline";

const compositionIds: Record<VideoSchema["templateType"], string> = {
  "city-recommendation": "CityRecommendation",
  "university-review": "UniversityReview",
  "professional-ranking": "ProfessionalRanking",
  "admission-knowledge": "AdmissionKnowledge"
};

export const getVideoCompositionMetadata = (video: VideoSchema) => {
  const canvas = getCanvasConfig(video.canvas.preset, video.canvas);
  const timeline = buildTimeline(video);

  return {
    id: compositionIds[video.templateType],
    width: canvas.width,
    height: canvas.height,
    fps: timeline.fps,
    durationInFrames: timeline.totalFrames
  };
};
