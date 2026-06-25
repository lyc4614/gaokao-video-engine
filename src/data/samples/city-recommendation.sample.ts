import type { CityRecommendationVideo } from "../../schema/videoSchema";

export const cityRecommendationSample: CityRecommendationVideo = {
  metadata: {
    id: "wenke-city-recommendation-2026",
    title: "高考志愿文科生报哪些城市更合适",
    subtitle: "广东考生和家长城市选择参考",
    author: "Gaokao Video Engine",
    version: "0.1.0",
    source: "手动整理自《高考志愿文科生报哪些城市更合适》选题文稿"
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
          tags: ["商贸", "传媒", "外贸", "珠三角"],
          bullets: ["外贸物流和商科岗位多", "生活成本低于北上深", "对广东考生适应成本低"],
          risk: "城市上限不如北京上海",
          fitFor: "适合想留一线发展，但不想承受北上高压的文科生。",
          keyPoint: "广州是一线城市里，对普通文科生最友好的选择之一。"
        },
        {
          id: "beijing",
          name: "北京",
          subtitle: "资源最强，但门槛也最高",
          score: "★★★★",
          tags: ["央企", "传媒", "高校", "考研"],
          bullets: ["高校和平台资源集中", "公共管理和传媒机会多", "适合继续深造或考公"],
          risk: "生活成本高，留下难度大",
          fitFor: "适合成绩强、目标明确、愿意接受高竞争环境的文科生。",
          keyPoint: "北京适合冲资源，不适合只想轻松就业。"
        },
        {
          id: "shanghai",
          name: "上海",
          subtitle: "金融商科和国际化资源突出",
          score: "★★★★",
          tags: ["金融", "外企", "商科", "国际化"],
          bullets: ["金融和咨询岗位集中", "城市视野和平台好", "适合商科和语言方向"],
          risk: "竞争强，生活成本高",
          fitFor: "适合英语、商科、金融方向明确，且家庭能承受成本的考生。",
          keyPoint: "上海的价值在平台，但普通家庭要算清成本。"
        },
        {
          id: "shenzhen",
          name: "深圳",
          subtitle: "产业强，但更偏理工和产品岗位",
          score: "★★★★",
          tags: ["科技", "产品", "创新", "湾区"],
          bullets: ["互联网和科技企业密集", "市场化程度高", "实习和商业机会多"],
          risk: "文科纯职能岗位竞争明显",
          fitFor: "适合愿意往产品、运营、商业分析转型的文科生。",
          keyPoint: "深圳不是不能选文科，而是要主动靠近产业。"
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
          subtitle: "互联网和电商内容机会强",
          score: "★★★★",
          tags: ["电商", "内容", "互联网", "长三角"],
          bullets: ["平台型企业多", "内容运营岗位丰富", "城市气质适合新文科"],
          risk: "热门岗位竞争不低",
          fitFor: "适合传媒、电商、数字经济、运营方向的文科生。",
          keyPoint: "杭州适合想把文科能力和互联网产业结合的学生。"
        },
        {
          id: "chengdu",
          name: "成都",
          subtitle: "生活友好，西南机会中心",
          score: "★★★★",
          tags: ["西南", "文旅", "传媒", "生活成本"],
          bullets: ["生活压力相对温和", "文旅传媒氛围好", "区域中心吸附力强"],
          risk: "全国性平台少于北上广深",
          fitFor: "适合重视生活质量，又希望留在区域中心发展的考生。",
          keyPoint: "成都的优势是稳定和舒适，不是最高薪。"
        },
        {
          id: "changsha",
          name: "长沙",
          subtitle: "传媒内容和消费行业有特色",
          score: "★★★☆",
          tags: ["传媒", "消费", "性价比", "中部"],
          bullets: ["内容产业辨识度高", "生活成本相对可控", "城市活力强"],
          risk: "就业岗位总量有限",
          fitFor: "适合喜欢内容、传媒、消费品牌方向的中高分文科生。",
          keyPoint: "长沙适合有内容表达能力的学生，但不能只看城市热度。"
        },
        {
          id: "nanjing",
          name: "南京",
          subtitle: "高校资源强，长三角过渡选择",
          score: "★★★★",
          tags: ["高校", "长三角", "稳定", "省会"],
          bullets: ["高校密度高", "到上海和苏南距离近", "适合考研和稳定就业"],
          risk: "顶级岗位仍会向上海集中",
          fitFor: "适合想进入长三角，但不想一开始承受上海成本的考生。",
          keyPoint: "南京适合作为长三角发展的稳健跳板。"
        },
        {
          id: "wuhan",
          name: "武汉",
          subtitle: "高校多，适合中部发展和考研",
          score: "★★★☆",
          tags: ["高校", "中部", "考研", "性价比"],
          bullets: ["大学资源丰富", "生活成本相对友好", "中部就业选择较多"],
          risk: "高薪岗位密度弱于沿海",
          fitFor: "适合重视学校资源、考研路径和区域性发展的文科生。",
          keyPoint: "武汉适合用学校资源换成长时间，不适合盲目追高薪。"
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
          subtitle: "普通家庭先看产业和成本，再看城市名气",
          score: "原则",
          tags: ["产业", "成本", "路径", "就业"],
          bullets: [
            "想稳一点，优先广州南京成都",
            "想冲平台，再看北京上海深圳杭州",
            "想做内容，可以关注杭州长沙"
          ],
          risk: "不要只因为城市网红就填报",
          fitFor: "适合广东文科生和家长做第一轮城市筛选。",
          keyPoint: "城市不是越大越好，而是要和专业、产业、家庭承受力匹配。"
        }
      ]
    }
  ]
};
