import type { VideoSchema } from "../schema/videoSchema";
import { TemplateRenderer } from "../templates/TemplateRenderer";
import { buildTimeline } from "../utils/timeline";
import { cityRecommendationSample } from "../data";

interface VideoCompositionProps {
  video?: VideoSchema;
}

export const VideoComposition = ({ video }: VideoCompositionProps) => {
  const resolvedVideo = video ?? cityRecommendationSample;
  const timeline = buildTimeline(resolvedVideo);
  return <TemplateRenderer video={resolvedVideo} timeline={timeline} />;
};
