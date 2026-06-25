import { Composition } from "remotion";
import { VideoComposition } from "./compositions/VideoComposition";
import { cityRecommendationSample } from "./data";
import { getCanvasConfig } from "./utils/canvas";
import { buildTimeline } from "./utils/timeline";

export const RemotionRoot = () => {
  const canvas = getCanvasConfig(
    cityRecommendationSample.canvas.preset,
    cityRecommendationSample.canvas
  );
  const timeline = buildTimeline(cityRecommendationSample);

  return (
    <Composition
      id="CityRecommendation"
      component={VideoComposition}
      durationInFrames={timeline.totalFrames}
      fps={timeline.fps}
      width={canvas.width}
      height={canvas.height}
      defaultProps={{ video: cityRecommendationSample }}
    />
  );
};
