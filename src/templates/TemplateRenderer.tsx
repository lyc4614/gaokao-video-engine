import type { VideoSchema } from "../schema/videoSchema";
import type { ComputedTimeline } from "../utils/timeline";
import { CityRecommendationTemplate } from "./CityRecommendationTemplate";

interface TemplateRendererProps {
  video: VideoSchema;
  timeline: ComputedTimeline;
}

export const TemplateRenderer = ({ video, timeline }: TemplateRendererProps) => {
  if (video.templateType === "city-recommendation") {
    return <CityRecommendationTemplate video={video} timeline={timeline} />;
  }

  return null;
};
