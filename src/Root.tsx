import { Composition } from "remotion";
import { VideoComposition } from "./compositions/VideoComposition";
import { allVideoSamples } from "./data";
import { getVideoCompositionMetadata } from "./utils/composition";

export const RemotionRoot = () => {
  return (
    <>
      {allVideoSamples.map((video) => (
        <Composition
          key={video.metadata.id}
          {...getVideoCompositionMetadata(video)}
          component={VideoComposition}
          defaultProps={{ video }}
        />
      ))}
    </>
  );
};
