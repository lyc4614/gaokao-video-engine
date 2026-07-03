import type { SchoolSpotlightVideo } from "../../schema/videoSchema";

const itemDurationSeconds = 7.2;

export const stateGridUniversitySample: SchoolSpotlightVideo = {
  metadata: {
    id: "state-grid-non-211-powerhouses",
    title: "想进国家电网别死磕211",
    subtitle: "5所双非电力院校盘点",
    author: "Gaokao Video Engine",
    version: "0.1.0",
    source: "手动整理自《想进国家电网别死磕 211！这5所双非性价比碾压多数双一流》Word 文稿"
  },
  canvas: { preset: "horizontal" },
  templateType: "school-spotlight",
  timelineConfig: {
    introDurationSeconds: 1.5,
    sectionTransitionSeconds: 0.5,
    outroDurationSeconds: 1
  },
  sections: [
    {
      id: "top-hiring",
      label: "拟录用统计",
      region: "头部统计",
      title: "先看国网拟录用统计，不只看211标签",
      description: "原电力部嫡系院校，行业认可度很强",
      keyPoint: "考电网是垂直赛道，行业资源往往比综合名校标签更直接。",
      items: [
        {
          id: "three-gorges-university",
          name: "三峡大学",
          city: "湖北宜昌",
          subtitle: "据文稿统计：2026国网一批拟录用624人，全国第三",
          scoreBand: "全国第三",
          tags: ["水电强校", "电气B", "华中电网"],
          bullets: ["原水利电力大学宜昌校区", "湖北电网每年录取近200人", "水电新能源输电都是出口"],
          aceMajors: ["电气工程", "水电", "新能源", "输电工程"],
          employment: ["国家电网", "水电站", "发电集团"],
          fitFor: "适合目标华中电网，想兼顾电网和发电集团的物理类考生。",
          keyPoint: "三峡大学不是靠名气吃饭，而是靠水利电力底子和电网招聘认可度。",
          durationSeconds: itemDurationSeconds
        },
        {
          id: "northeast-electric-power",
          name: "东北电力大学",
          city: "吉林市",
          subtitle: "据文稿统计：2026国网一批拟录用573人，全国第五",
          scoreBand: "全国第五",
          tags: ["电力摇篮", "博士点", "东北电网"],
          bullets: ["新中国第一所电力工科院校", "电气工程拥有博士点", "东北电网校友网络覆盖广"],
          aceMajors: ["电气工程", "高压电", "电力系统"],
          employment: ["国家电网", "东北电网", "电力系统"],
          fitFor: "适合东北华北生源，能接受北方气候并想回北方电网的学生。",
          keyPoint: "东北电力的优势在行业根基，适合目标北方电网的考生重点研究。",
          durationSeconds: itemDurationSeconds
        }
      ]
    },
    {
      id: "regional-power",
      label: "区位王牌",
      region: "区位优势",
      title: "电力院校加上好区位，出路更宽",
      description: "上海、长沙都有明确的电力行业出口",
      keyPoint: "同样是电力院校，区位和产业会决定实习、校招和未来城市选择。",
      items: [
        {
          id: "shanghai-electric-power",
          name: "上海电力大学",
          city: "上海",
          subtitle: "据文稿统计：2026国网一批拟录用437人，全国第六",
          scoreBand: "全国第六",
          tags: ["上海区位", "新能源", "订单班"],
          bullets: ["长三角唯一电力命名本科", "与国网上海电力深度合作", "兼顾电网和设计院退路"],
          aceMajors: ["电气工程", "光伏", "储能", "新能源"],
          employment: ["国网上海", "华东分部", "设计院"],
          fitFor: "适合物理选科，目标长三角发展，又想保留高薪行业退路的学生。",
          keyPoint: "上海电力的价值，是电力行业属性叠加上海和长三角机会。",
          durationSeconds: itemDurationSeconds
        },
        {
          id: "changsha-university-technology",
          name: "长沙理工大学",
          city: "湖南长沙",
          subtitle: "据文稿统计：2026国网一批拟录用304人，稳居全国前十",
          scoreBand: "全国前十",
          tags: ["长沙电力", "省重点", "南方电网"],
          bullets: ["前身是长沙电力学院", "中南电力系统老牌强校", "南方电网核心生源基地"],
          aceMajors: ["电气工程", "输配电", "电力营销"],
          employment: ["国家电网", "南方电网", "电力企业"],
          fitFor: "适合想在中南地区或南方电网体系发展的物理类考生。",
          keyPoint: "长沙理工适合看重中南电力系统资源，而不是只盯综合排名的家庭。",
          durationSeconds: itemDurationSeconds
        }
      ]
    },
    {
      id: "low-score-value",
      label: "低分高值",
      region: "低分性价比",
      title: "分数不高，也有电网路线可以走",
      description: "应用型电力院校，胜在对口和稳定",
      keyPoint: "预算和分数有限时，院校对口度可能比学校名气更重要。",
      items: [
        {
          id: "nanjing-institute-technology",
          name: "南京工程学院",
          city: "江苏南京",
          subtitle: "据文稿统计：2026国网一批拟录用398人，应用型本科高价值样本",
          scoreBand: "应用型本科",
          tags: ["江苏电网", "应用型", "低分稳进"],
          bullets: ["原南京电力高专升格", "江苏电网头号输送院校", "实操教学贴合一线岗位"],
          aceMajors: ["电气工程", "电力系统", "自动化"],
          employment: ["江苏电网", "地市局", "县局"],
          fitFor: "适合分数接近普通本科线，目标江苏电网，预算有限且追求稳定的学生。",
          keyPoint: "南京工程学院的核心价值，是用更低分数换到非常对口的电网通道。",
          durationSeconds: itemDurationSeconds,
          holdSeconds: 1.5
        }
      ]
    }
  ]
};
