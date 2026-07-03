import type { AdmissionKnowledgeVideo } from "../../schema/videoSchema";

export const admissionKnowledgeSample: AdmissionKnowledgeVideo = {
  metadata: {
    id: "h2-planning-lesson-2026",
    title: "7月后家长最该做的升学规划",
    subtitle: "考试结束后，真正该补的是规划档案",
    author: "Gaokao Video Engine",
    version: "0.2.0",
    source: "教育排排网下半年账号内容规划"
  },
  canvas: { preset: "horizontal" },
  templateType: "admission-knowledge",
  conversion: {
    keyword: "规划表",
    privateAction: "发送家庭版升学规划档案表",
    softwareEntry: "引导家长进入软件建档",
    replyText:
      "你回复的是【规划表】。我发你一份家庭版升学规划档案，先把孩子的分数、选科、优势学科、专业倾向记录下来。填完后可以进系统生成更细的规划清单。",
    sourceNeeded: false
  },
  timelineConfig: {
    introDurationSeconds: 1.2,
    itemBaseDurationSeconds: 6,
    sectionTransitionSeconds: 0.35,
    outroDurationSeconds: 0.8
  },
  sections: [
    {
      id: "review",
      label: "复盘",
      step: "Step 1",
      title: "先把考试结果变成规划资产",
      description: "7月之后，家长最该做的是复盘和建档",
      keyPoint: "成绩只是入口，真正能沉淀的是孩子的规划档案。",
      items: [
        {
          id: "score-review",
          title: "不要只问能上哪所学校",
          tags: ["复盘", "建档"],
          criteria: ["先看分数区间", "再看学科短板", "最后看路径机会"],
          examples: ["同分不同路径，结果完全不同"],
          pitfalls: ["只拿去年最低分做判断"],
          bullets: ["把分数、排名、选科和兴趣放在一起", "先做一次家庭版升学复盘"],
          keyPoint: "本轮志愿确认后，重点是把考试结果变成下一轮规划依据。",
          durationSeconds: 6.2
        },
        {
          id: "file-building",
          title: "给孩子建一份升学档案",
          tags: ["档案", "长期"],
          criteria: ["成绩变化", "优势学科", "兴趣专业", "家庭预算"],
          examples: ["档案越早建，后面越少临时抱佛脚"],
          pitfalls: ["只记分数，不记变化原因"],
          bullets: ["每月更新一次关键指标", "把目标学校和专业分层记录"],
          keyPoint: "升学规划不是临门一脚，而是一份持续更新的家庭档案。",
          durationSeconds: 6.2
        }
      ]
    },
    {
      id: "direction",
      label: "定向",
      step: "Step 2",
      title: "先定方向，再看学校名单",
      description: "学校不是孤立选择，要和专业、城市、就业一起看",
      keyPoint: "方向不清楚，学校名单越多越焦虑。",
      items: [
        {
          id: "major-direction",
          title: "专业方向先做三层筛选",
          tags: ["专业", "筛选"],
          criteria: ["孩子能不能学", "行业有没有出口", "家庭能不能承受"],
          examples: ["AI、医学、师范都不能只看热度"],
          pitfalls: ["把热门专业当万能答案"],
          bullets: ["先排除明显不适配方向", "再留下3到5条可研究路径"],
          keyPoint: "专业选择的第一步不是追热门，而是排除不适合。",
          durationSeconds: 6.2
        },
        {
          id: "city-match",
          title: "城市要和产业半径匹配",
          tags: ["城市", "产业"],
          criteria: ["实习机会", "就业岗位", "生活成本", "落户门槛"],
          examples: ["同一专业，在不同城市价值不同"],
          pitfalls: ["只按城市名气排序"],
          bullets: ["广东家庭尤其要看大湾区资源", "外省学校要看行业出口是否清楚"],
          keyPoint: "城市不是越大越好，而是要和孩子未来路径匹配。",
          durationSeconds: 6.2
        }
      ]
    },
    {
      id: "action",
      label: "行动",
      step: "Step 3",
      title: "把规划动作接到工具里",
      description: "内容负责唤醒需求，私域和软件负责沉淀数据",
      keyPoint: "视频只解决一次认知，工具才能持续陪家长做决策。",
      items: [
        {
          id: "software-action",
          title: "别让咨询停在聊天记录里",
          tags: ["私域", "软件"],
          criteria: ["先领测评表", "再录入孩子信息", "最后生成规划清单"],
          examples: ["同一家庭可以持续更新多轮方案"],
          pitfalls: ["只咨询一次，没有后续记录"],
          bullets: ["评论区用关键词承接", "私域引导进入软件建档"],
          keyPoint: "私域不是把人拉进群，而是把孩子的升学数据沉淀下来。",
          durationSeconds: 6.2
        }
      ]
    }
  ]
};
