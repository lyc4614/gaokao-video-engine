import { describe, expect, it } from "vitest";
import { VideoComposition } from "../src/compositions/VideoComposition";
import { admissionKnowledgeSample, allVideoSamples } from "../src/data";
import { videoSchema } from "../src/schema/videoSchema";
import { buildMiniCaseRows } from "../src/templates/AdmissionKnowledgeTemplate";
import { getVideoCompositionMetadata } from "../src/utils/composition";
import { buildTimeline, secondsToFrames } from "../src/utils/timeline";

const rawCityVideo = {
  metadata: {
    id: "raw-city-video",
    title: "原始数据默认值测试",
    author: "Gaokao Video Engine",
    version: "test"
  },
  templateType: "city-recommendation",
  sections: [
    {
      id: "raw-section",
      label: "测试",
      group: "测试分组",
      title: "测试标题",
      items: [
        {
          id: "raw-item",
          name: "广州",
          subtitle: "原始数据没有 canvas tags bullets",
          score: "推荐",
          risk: "先做校验",
          fitFor: "适合测试默认值",
          keyPoint: "运行时入口应该先规范化数据。"
        }
      ]
    }
  ]
};

describe("video data runtime boundaries", () => {
  it("normalizes schema-valid raw data before metadata and timeline calculation", () => {
    expect(videoSchema.safeParse(rawCityVideo).success).toBe(true);

    expect(() => getVideoCompositionMetadata(rawCityVideo)).not.toThrow();
    expect(() => buildTimeline(rawCityVideo)).not.toThrow();

    const metadata = getVideoCompositionMetadata(rawCityVideo);
    const timeline = buildTimeline(rawCityVideo);

    expect(metadata.id).toBe("CityRecommendation");
    expect(metadata.width).toBe(1920);
    expect(timeline.totalFrames).toBeGreaterThan(0);
  });

  it("keeps positive durations at a minimum of one frame", () => {
    expect(secondsToFrames(0, 30)).toBe(0);
    expect(secondsToFrames(0.001, 30)).toBe(1);
  });

  it("rejects non-horizontal canvases until templates provide responsive layouts", () => {
    expect(videoSchema.safeParse({ ...rawCityVideo, canvas: { preset: "vertical" } }).success).toBe(
      false
    );
  });

  it("keeps every registered sample in the shared validation list", () => {
    expect(allVideoSamples.map((sample) => sample.metadata.id).sort()).toEqual(
      [
        "guangdong-score-band-universities-2026",
        "gaokao-narration-ai-choice",
        "h2-major-path-ranking-2026",
        "h2-planning-lesson-2026",
        "state-grid-non-211-powerhouses",
        "wenke-city-recommendation-2026"
      ].sort()
    );
  });

  it("does not silently fall back to another video when props are missing", () => {
    expect(() => VideoComposition({})).toThrow(/requires a video prop/);
  });

  it("stores private-domain conversion as structured video data", () => {
    expect(admissionKnowledgeSample.conversion).toMatchObject({
      keyword: "规划表",
      privateAction: "发送家庭版升学规划档案表",
      softwareEntry: "引导家长进入软件建档"
    });
  });

  it("keeps pitfalls styled as pitfalls when examples are truncated", () => {
    expect(buildMiniCaseRows(["案例1", "案例2", "案例3"], ["坑点1"])).toEqual([
      { text: "案例1", type: "example" },
      { text: "案例2", type: "example" },
      { text: "坑点1", type: "pitfall" }
    ]);
  });
});
