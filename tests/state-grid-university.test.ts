import { describe, expect, it } from "vitest";
import { stateGridUniversitySample } from "../src/data";
import { getVideoCompositionMetadata } from "../src/utils/composition";
import { buildTimeline } from "../src/utils/timeline";

describe("state grid university sample", () => {
  it("uses the school spotlight template with five non-211 power schools", () => {
    const schools = stateGridUniversitySample.sections.flatMap((section) =>
      section.items.map((item) => item.name)
    );

    expect(stateGridUniversitySample.templateType).toBe("school-spotlight");
    expect(getVideoCompositionMetadata(stateGridUniversitySample).id).toBe("SchoolSpotlight");
    expect(schools).toEqual([
      "三峡大学",
      "东北电力大学",
      "上海电力大学",
      "长沙理工大学",
      "南京工程学院"
    ]);
  });

  it("builds a timeline long enough for narration pacing", () => {
    const timeline = buildTimeline(stateGridUniversitySample);

    expect(timeline.totalFrames).toBeGreaterThan(1200);
  });
});
