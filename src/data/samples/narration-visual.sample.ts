import type { NarrationVisualVideo } from "../../schema/videoSchema";

export const narrationVisualSample: NarrationVisualVideo = {
  metadata: {
    id: "gaokao-narration-ai-choice",
    title: "提前研究志愿填报",
    author: "Gaokao Video Engine",
    version: "0.1.0",
    source: "Douyin reference style recreation"
  },
  canvas: {
    preset: "horizontal"
  },
  templateType: "narration-visual",
  visualStyle: "minimal-dark",
  timelineConfig: {
    itemBaseDurationSeconds: 4.2,
    bulletDurationSeconds: 0.2,
    keyPointDurationSeconds: 0.6,
    sectionTransitionSeconds: 0.25,
    outroDurationSeconds: 0.5
  },
  sections: [
    {
      id: "opening",
      label: "开场",
      title: "提前准备",
      sceneGroup: "开场提醒",
      items: [
        {
          id: "learn-ai-early",
          title: "偷偷学点AI",
          narration: "你必须偷偷学点AI",
          keywords: ["AI"],
          visualType: "dot",
          emphasis: "neutral",
          tags: [],
          bullets: [],
          keyPoint: "AI会改变志愿填报的信息差。"
        },
        {
          id: "future-not-only-ability",
          title: "能力不够",
          narration: "未来不只竞争个人能力",
          keywords: ["个人能力"],
          visualType: "bar-chart",
          emphasis: "positive",
          tags: [],
          bullets: [],
          keyPoint: "普通家庭更需要工具和方法。"
        },
        {
          id: "this-is-reality",
          title: "当下现实",
          narration: "这不是构想，而是当下的现实",
          keywords: ["当下的现实"],
          visualType: "pill",
          emphasis: "warning",
          tags: [],
          bullets: [],
          keyPoint: "先研究的人会更早建立判断框架。"
        }
      ]
    },
    {
      id: "decision",
      label: "选择",
      title: "人生选择",
      sceneGroup: "选择逻辑",
      items: [
        {
          id: "score-is-start",
          title: "分数不是终点",
          narration: "高考分数不是终点，而是一次选择的起点",
          keywords: ["选择"],
          visualType: "keyword",
          emphasis: "critical",
          tags: [],
          bullets: [],
          keyPoint: "分数只决定范围，选择决定路径。"
        },
        {
          id: "city-major-school",
          title: "看清变量",
          narration: "城市、学校、专业，都要放到未来就业里看",
          keywords: ["城市", "未来就业"],
          visualType: "comparison",
          emphasis: "neutral",
          tags: [],
          bullets: [],
          keyPoint: "不要只看名字，要看产业和出口。"
        }
      ]
    }
  ]
};
