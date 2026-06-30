import { Composition } from "remotion";
import { VideoComposition } from "./compositions/VideoComposition";
import { cityRecommendationSample, scoreBandUniversitySample, stateGridUniversitySample } from "./data";
import { getVideoCompositionMetadata } from "./utils/composition";

export const RemotionRoot = () => {
  const cityMetadata = getVideoCompositionMetadata(cityRecommendationSample);
  const universityMetadata = getVideoCompositionMetadata(scoreBandUniversitySample);
  const stateGridMetadata = getVideoCompositionMetadata(stateGridUniversitySample);

  return (
    <>
      <Composition
        {...cityMetadata}
        component={VideoComposition}
        defaultProps={{ video: cityRecommendationSample }}
      />
      <Composition
        {...universityMetadata}
        component={VideoComposition}
        defaultProps={{ video: scoreBandUniversitySample }}
      />
      <Composition
        {...stateGridMetadata}
        component={VideoComposition}
        defaultProps={{ video: stateGridUniversitySample }}
      />
    </>
  );
};
