import type { CityRecommendationVideo } from "../../schema/videoSchema";

export const cityRecommendationSample: CityRecommendationVideo = {
  metadata: {
    id: "wenke-city-recommendation-2026",
    title: "高考志愿文科生报哪些城市更适合",
    subtitle: "广东考生和家长城市选择参考",
    author: "Gaokao Video Engine",
    version: "0.1.0",
    source: "手动整理自《高考志愿文科生报哪些城市更适合》Word 文稿"
  },
  canvas: {
    preset: "horizontal"
  },
  templateType: "city-recommendation",
  dimensions: ["生活成本", "对口产业", "就业岗位", "落户门槛"],
  sections: [
    {
      id: "first-tier",
      label: "一线",
      group: "一线城市",
      title: "一线城市",
      description: "机会密度高，但压力和路径完全不同",
      items: [
        {
          id: "guangzhou",
          name: "广州",
          subtitle: "普通高分文科生最推荐的一线城市",
          score: "★★★★★",
          tags: ["商贸", "外贸", "电商", "传媒"],
          bullets: ["外贸物流和电商岗位多", "文科岗位包容度很高", "本科落户门槛较低"],
          risk: "城市上限不如北京上海",
          fitFor: "适合想留一线发展，又不想承受北上高压的文科生。",
          keyPoint: "广州是一线城市里，对普通文科生最友好的选择之一。"
        },
        {
          id: "beijing",
          name: "北京",
          subtitle: "文科资源天花板，但门槛最高",
          score: "★★★★",
          tags: ["国考", "央企", "媒体", "智库"],
          bullets: ["政务和国家级媒体集中", "央企总部文职岗位多", "汉语言法学新闻更对口"],
          risk: "租房成本高，落户门槛极高",
          fitFor: "适合目标中央选调、国考、央国企总部的高分文科生。",
          keyPoint: "北京适合目标清晰的高分文科生，不适合只想轻松留下。"
        },
        {
          id: "shanghai",
          name: "上海",
          subtitle: "国际化金融中心，眼界和上限更强",
          score: "★★★★",
          tags: ["金融", "外企", "商科", "国际化"],
          bullets: ["外企和金融服务岗位多", "城市眼界和薪资上限高", "落户难度没有想象大"],
          risk: "生活成本高，体制岗位少于北京",
          fitFor: "适合想去外企金融，不想卷纯体制内的文科生。",
          keyPoint: "上海适合看重城市眼界和薪资上限的文科生。"
        },
        {
          id: "shenzhen",
          name: "深圳",
          subtitle: "传统文科不友好，但 AI+文科机会强",
          score: "★★★★",
          tags: ["科技", "AI", "产品", "湾区"],
          bullets: ["科技产业密度全国领先", "传统传媒岗位相对较少", "AI+文科有薪资突破口"],
          risk: "传统文科岗位并不友好",
          fitFor: "适合愿意学习 AI，并主动靠近科技产业的文科生。",
          keyPoint: "深圳不是文科舒适区，但可能是 AI+文科的机会城。"
        }
      ]
    },
    {
      id: "new-first-tier",
      label: "新一线",
      group: "新一线和其他城市",
      title: "新一线和其他城市",
      description: "性价比更高，适合看产业和生活半径",
      items: [
        {
          id: "hangzhou",
          name: "杭州",
          subtitle: "电商、新媒体和数字营销主场",
          score: "★★★★",
          tags: ["电商", "MCN", "运营", "补贴"],
          bullets: ["MCN机构和电商公司多", "新媒体运营入门较快", "本科可落户并有人才补贴"],
          risk: "小微企业多，要警惕暴雷",
          fitFor: "适合肯学肯钻研，想做电商运营和数字营销的文科生。",
          keyPoint: "杭州适合把文科表达能力变成商业运营能力。"
        },
        {
          id: "chengdu",
          name: "成都",
          subtitle: "西南天花板，宜居但就业分化",
          score: "★★★★",
          tags: ["西南", "文旅", "体制", "宜居"],
          bullets: ["房价物价相对温和", "区域媒体和文旅资源多", "本科可直接落户"],
          risk: "普通文科岗位薪资偏低",
          fitFor: "适合西南考生和重视生活质量、稳定路径的文科生。",
          keyPoint: "成都的优势是舒适和区域中心，不是普通文科高薪。"
        },
        {
          id: "changsha",
          name: "长沙",
          subtitle: "房价友好，传媒和新消费有特色",
          score: "★★★☆",
          tags: ["芒果", "消费", "低房价", "传媒"],
          bullets: ["文化传媒产业辨识度高", "新消费产业有一定基础", "生活幸福感和性价比高"],
          risk: "高端岗位少，就业赛道单一",
          fitFor: "适合喜欢新媒体、汉语言、消费品牌方向的文科生。",
          keyPoint: "长沙适合提前规划内容赛道，不能只看城市热度。"
        },
        {
          id: "nanjing",
          name: "南京",
          subtitle: "长三角科教中心，求稳考公友好",
          score: "★★★★",
          tags: ["科教", "省考", "国企", "高校"],
          bullets: ["文科学术氛围很强", "江苏省考岗位数量多", "省属国企和事业单位足"],
          risk: "顶级商业岗位仍会向上海集中",
          fitFor: "适合求稳、考公、想走高校行政或事业单位的文科生。",
          keyPoint: "南京适合把学校资源和稳定就业路径结合起来。"
        },
        {
          id: "wuhan",
          name: "武汉",
          subtitle: "中部文科就业枢纽，成本相对友好",
          score: "★★★☆",
          tags: ["中部", "央企", "教育", "落户"],
          bullets: ["生活成本在新一线中偏低", "央企区域总部较集中", "文旅教育传媒产业齐全"],
          risk: "高薪岗位密度弱于沿海",
          fitFor: "适合想留中部、重视考公省考和区域就业的文科生。",
          keyPoint: "武汉适合走区域中心路线，不适合盲目追沿海高薪。"
        }
      ]
    },
    {
      id: "summary",
      label: "总结",
      group: "总结",
      title: "一句话总结",
      description: "城市选择要看路径，不是只看名气",
      items: [
        {
          id: "summary-choice",
          name: "选择逻辑",
          subtitle: "按个人情况权衡，不要只看城市名气",
          score: "原则",
          tags: ["产业", "成本", "落户", "路径"],
          bullets: ["先看生活成本能否承受", "再看产业是否对口专业", "最后看落户和就业路径"],
          risk: "不要只因为城市名气填报",
          fitFor: "适合广东文科生和家长做第一轮城市筛选。",
          keyPoint: "城市不是越大越好，而是要和专业、产业、家庭承受力匹配。"
        }
      ]
    }
  ]
};
