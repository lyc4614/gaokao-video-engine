import type { VideoSchema } from "../schema/videoSchema";
import { normalizeVideoData } from "../schema/validation";
import { TemplateRenderer } from "../templates/TemplateRenderer";
import { buildTimeline } from "../utils/timeline";

interface VideoCompositionProps {
  video?: unknown;
}

export const VideoComposition = ({ video }: VideoCompositionProps) => {
  if (!video) {
    throw new Error("VideoComposition requires a video prop.");
  }

  const resolvedVideo: VideoSchema = normalizeVideoData(video);
  const timeline = buildTimeline(resolvedVideo);
  return <TemplateRenderer video={resolvedVideo} timeline={timeline} />;
};
