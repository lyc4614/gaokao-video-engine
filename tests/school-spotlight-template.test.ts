import { describe, expect, it } from "vitest";
import { videoSchema } from "../src/schema/videoSchema";
import { getSchoolSpotlightKeyPointTextLayout } from "../src/templates/SchoolSpotlightTemplate";
import { getVideoCompositionMetadata } from "../src/utils/composition";

const minimalSchoolSpotlightVideo = {
  metadata: {
    id: "school-spotlight-test",
    title: "学校盘点模板测试",
    author: "Gaokao Video Engine",
    version: "0.1.0"
  },
  canvas: { preset: "horizontal" },
  templateType: "school-spotlight",
  sections: [
    {
      id: "power-schools",
      label: "电力",
      region: "电力院校",
      title: "电力行业院校推荐",
      items: [
        {
          id: "sample-university",
          name: "样例大学",
          city: "样例城市",
          tags: ["电气", "就业"],
          bullets: ["行业认可度高"],
          aceMajors: ["电气工程"],
          employment: ["国家电网"],
          fitFor: "适合目标明确的物理类考生。",
          keyPoint: "学校盘点模板应该用左右双栏布局突出学校信息。"
        }
      ]
    }
  ]
};

describe("school spotlight template type", () => {
  it("validates school spotlight videos as first-class video data", () => {
    const result = videoSchema.safeParse(minimalSchoolSpotlightVideo);

    expect(result.success).toBe(true);
  });

  it("maps school spotlight videos to their own composition id", () => {
    const metadata = getVideoCompositionMetadata(minimalSchoolSpotlightVideo as never);

    expect(metadata.id).toBe("SchoolSpotlight");
  });

  it("keeps medium length key points on one line when the panel width allows it", () => {
    const layout = getSchoolSpotlightKeyPointTextLayout(
      "上海电力的价值，是电力行业属性叠加上海和长三角机会。",
      1120
    );

    expect(layout.lines).toEqual(["上海电力的价值，是电力行业属性叠加上海和长三角机会。"]);
    expect(layout.fontSize).toBeGreaterThanOrEqual(26);
  });

  it("limits long key points to two readable lines", () => {
    const layout = getSchoolSpotlightKeyPointTextLayout(
      "南京工程学院的核心价值，是用更低分数换到非常对口的电网通道和明确的就业方向。",
      860
    );

    expect(layout.lines.length).toBeLessThanOrEqual(2);
    expect(layout.fontSize).toBeGreaterThanOrEqual(24);
  });
});
