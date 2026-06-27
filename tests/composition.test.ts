import { describe, expect, test } from "vitest";
import { scoreBandUniversitySample } from "../src/data/samples/score-band-university.sample";
import { getVideoCompositionMetadata } from "../src/utils/composition";

describe("getVideoCompositionMetadata", () => {
  test("derives a horizontal university review composition from video data", () => {
    const metadata = getVideoCompositionMetadata(scoreBandUniversitySample);

    expect(metadata.id).toBe("UniversityReview");
    expect(metadata.width).toBe(1920);
    expect(metadata.height).toBe(1080);
    expect(metadata.durationInFrames).toBeGreaterThan(0);
  });
});
