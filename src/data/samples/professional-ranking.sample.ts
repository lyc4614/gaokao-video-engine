import type { ProfessionalRankingVideo } from "../../schema/videoSchema";

export const professionalRankingSample: ProfessionalRankingVideo = {
  metadata: {
    id: "h2-major-path-ranking-2026",
    title: "下半年最该提前规划的专业路径",
    subtitle: "给2027届和低年级家长看的路径分层",
    author: "Gaokao Video Engine",
    version: "0.2.0",
    source: "教育排排网下半年账号内容规划"
  },
  canvas: { preset: "horizontal" },
  templateType: "professional-ranking",
  conversion: {
    keyword: "专业测评",
    privateAction: "发送专业方向初筛表",
    softwareEntry: "引导家长进入软件生成适配路径",
    replyText:
      "我先发你一份专业方向初筛表。你可以按孩子的成绩区间、优势学科、性格和家庭预算先做初筛，再进系统生成适配路径。",
    sourceNeeded: false
  },
  timelineConfig: {
    introDurationSeconds: 1.2,
    itemBaseDurationSeconds: 5.5,
    sectionTransitionSeconds: 0.35,
    outroDurationSeconds: 0.8
  },
  sections: [
    {
      id: "priority-a",
      label: "优先级A",
      level: "A",
      levelName: "优先研究",
      title: "有明确产业增量，适合提前建档",
      description: "先看能力结构，再看学校和城市",
      items: [
        {
          id: "ai-application",
          name: "人工智能应用",
          subtitle: "不是只看专业名字，要看数学和项目能力",
          tags: ["AI", "工科", "项目"],
          bullets: ["先判断孩子能不能扛住数学和编程", "再看学校有没有真实项目环境", "最后比较城市产业密度"],
          careerPaths: ["数据分析", "算法助理", "产品技术"],
          riskLevel: "能力门槛高",
          recommendation: "先做能力测评",
          keyPoint: "AI方向要先看能力结构，再看学校名气。",
          durationSeconds: 5.8
        },
        {
          id: "digital-finance",
          name: "数字金融",
          subtitle: "商科不是消失，而是必须和数据结合",
          tags: ["商科", "数据", "金融"],
          bullets: ["传统金融岗位更看复合能力", "数据工具会变成基础门槛", "城市资源影响实习质量"],
          careerPaths: ["风控", "数据运营", "金融科技"],
          riskLevel: "泛商科过宽",
          recommendation: "补数据能力",
          keyPoint: "数字金融不是换个名字，而是商科能力结构变了。",
          durationSeconds: 5.8
        }
      ]
    },
    {
      id: "priority-b",
      label: "优先级B",
      level: "B",
      levelName: "谨慎筛选",
      title: "方向有机会，但需要家庭一起判断",
      description: "不要只看热度，要看孩子适配度",
      items: [
        {
          id: "medical-path",
          name: "医学相关路径",
          subtitle: "高稳定感背后，是长周期和高投入",
          tags: ["医学", "长期", "稳定"],
          bullets: ["先确认孩子能否接受长周期训练", "再看专业细分和城市医院资源", "不要只被稳定两个字吸引"],
          careerPaths: ["临床", "影像", "口腔"],
          riskLevel: "周期很长",
          recommendation: "先做意愿访谈",
          keyPoint: "医学不是短线选择，要先确认孩子愿不愿意长期投入。",
          durationSeconds: 5.8
        },
        {
          id: "normal-education",
          name: "师范教育路径",
          subtitle: "不是所有师范都等于稳定上岸",
          tags: ["师范", "考编", "区域"],
          bullets: ["要看本地教师岗位供给", "要看学科和学历门槛变化", "要提前设计考编备选方案"],
          careerPaths: ["教师", "教研", "升学规划"],
          riskLevel: "地区差异大",
          recommendation: "查本地岗位",
          keyPoint: "师范要和地区、学科、编制机会一起判断。",
          durationSeconds: 5.8
        }
      ]
    },
    {
      id: "priority-c",
      label: "优先级C",
      level: "C",
      levelName: "先别盲冲",
      title: "名字很热，但容易被误解",
      description: "先拆真实课程和就业出口",
      items: [
        {
          id: "low-altitude",
          name: "低空经济相关",
          subtitle: "不是学开飞机，核心是产业链位置",
          tags: ["新兴", "工科", "产业链"],
          bullets: ["先拆它对应哪些真实专业", "再看学校是否有工程基础", "不要只被风口词带节奏"],
          careerPaths: ["无人机", "智能制造", "交通工程"],
          riskLevel: "概念过热",
          recommendation: "先查课程表",
          keyPoint: "新兴方向先拆课程和岗位，不要只追概念。",
          durationSeconds: 5.8
        }
      ]
    }
  ]
};
