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

const twoSectionVideo: CityRecommendationVideo = {
  ...video,
  sections: [
    video.sections[0],
    {
      id: "new-first-tier",
      label: "新一线",
      group: "新一线和其他城市",
      title: "新一线和其他城市",
      description: "机会和生活成本更均衡",
      items: [
        {
          id: "hangzhou",
          name: "杭州",
          subtitle: "互联网和数字经济岗位集中",
          score: "★★★★☆",
          tags: ["互联网", "电商"],
          bullets: ["数字经济岗位多", "城市成长性强"],
          risk: "热门行业竞争激烈",
          fitFor: "适合目标明确、愿意进入互联网和数字经济方向的文科生。",
          keyPoint: "杭州适合把专业方向和城市产业绑定起来考虑。"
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

  test("extends an item with hold seconds while keeping its final state active", () => {
    const holdVideo: CityRecommendationVideo = {
      ...video,
      sections: [
        {
          ...video.sections[0],
          items: [{ ...video.sections[0].items[0], holdSeconds: 2 }]
        }
      ]
    };
    const timeline = buildTimeline(holdVideo, { fps: 30 });
    const item = timeline.sections[0].items[0];

    expect(item.contentEndFrame).toBe(291);
    expect(item.endFrame).toBe(351);
    expect(getActiveTimelineState(timeline, 330).activeItemIndex).toBe(0);
  });
});

describe("getActiveTimelineState", () => {
  test("returns the active section and item for a frame inside an item", () => {
    const timeline = buildTimeline(video, { fps: 30 });
    const state = getActiveTimelineState(timeline, 60);

    expect(state.activeSectionIndex).toBe(0);
    expect(state.activeItemIndex).toBe(0);
  });

  test("advances to the next section during the transition gap", () => {
    const timeline = buildTimeline(twoSectionVideo, { fps: 30 });
    const transitionFrame = timeline.sections[0].endFrame + 1;
    const state = getActiveTimelineState(timeline, transitionFrame);

    expect(transitionFrame).toBeLessThan(timeline.sections[1].startFrame);
    expect(state.activeSectionIndex).toBe(1);
    expect(state.activeItemIndex).toBe(0);
  });
});
