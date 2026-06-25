import { describe, expect, test } from "vitest";
import type { CityRecommendationVideo } from "../src/schema/videoSchema";
import { buildTimeline, getActiveTimelineState } from "../src/utils/timeline";

const video: CityRecommendationVideo = {
  metadata: {
    id: "timeline-test",
    title: "测试城市推荐",
    author: "Gaokao Video Engine",
    version: "0.1.0"
  },
  canvas: { preset: "horizontal" },
  templateType: "city-recommendation",
  sections: [
    {
      id: "tier-1",
      label: "一线城市",
      group: "一线城市",
      title: "一线城市",
      description: "机会多但压力不同",
      items: [
        {
          id: "guangzhou",
          name: "广州",
          subtitle: "普通高分文科生最推荐的一线城市",
          score: "★★★★★",
          tags: ["商贸", "传媒"],
          bullets: ["岗位类型多", "生活成本相对低"],
          risk: "城市上限不如北京上海",
          fitFor: "适合想留一线发展但不想承受北上高压的文科生。",
          keyPoint: "广州是一线城市里，对普通文科生最友好的选择之一。"
        }
      ]
    }
  ]
};

describe("buildTimeline", () => {
  test("calculates total frames from sections, bullets, key points and transitions", () => {
    const timeline = buildTimeline(video, { fps: 30 });

    expect(timeline.fps).toBe(30);
    expect(timeline.sections).toHaveLength(1);
    expect(timeline.sections[0].items[0].startFrame).toBe(45);
    expect(timeline.sections[0].items[0].endFrame).toBe(291);
    expect(timeline.totalFrames).toBe(336);
  });

  test("creates tag, bullet and key point beats for each item", () => {
    const timeline = buildTimeline(video, { fps: 30 });
    const beats = timeline.sections[0].items[0].beats;

    expect(beats.tags).toHaveLength(2);
    expect(beats.bullets).toHaveLength(2);
    expect(beats.keyPoint.startFrame).toBeGreaterThan(beats.bullets[1].startFrame);
  });
});

describe("getActiveTimelineState", () => {
  test("returns the active section and item for a frame inside an item", () => {
    const timeline = buildTimeline(video, { fps: 30 });
    const state = getActiveTimelineState(timeline, 60);

    expect(state.activeSectionIndex).toBe(0);
    expect(state.activeItemIndex).toBe(0);
  });
});
