# Gaokao Video Engine Architecture

Gaokao Video Engine 是一个数据驱动的 Remotion 视频引擎，用于高考志愿填报类账号的长期内容生产。它不是单条视频 Demo，而是一个可持续扩展的模板系统。

## 目标

- 用结构化 TypeScript 数据生成视频。
- 让模板组件只负责展示，不写死内容。
- 支持横屏为主，并预留竖屏、方形和 4:3 画布。
- 用 Zod 和 TypeScript 双重约束数据。
- 用统一 timeline engine 控制视频时长、当前 item 和动画节奏。
- 为后续 Word 文稿 -> AI 结构化解析 -> Remotion 渲染预留边界。

## 目录结构

```text
gaokao-video-engine/
├─ README.md
├─ Architecture.md
├─ AGENTS.md
├─ package.json
├─ remotion.config.ts
├─ src/
│  ├─ Root.tsx
│  ├─ compositions/
│  │  └─ VideoComposition.tsx
│  ├─ components/
│  │  ├─ cards/
│  │  ├─ content/
│  │  └─ layout/
│  ├─ data/
│  │  └─ samples/
│  ├─ schema/
│  ├─ templates/
│  ├─ theme/
│  └─ utils/
├─ scripts/
├─ tests/
├─ docs/
├─ public/
└─ out/
```

关键职责：

- `src/schema/`：VideoSchema、模板 schema、Zod 校验入口。
- `src/utils/canvas.ts`：画布预设和安全区计算。
- `src/utils/timeline.ts`：自动计算总时长、item 起止帧和 beat。
- `src/utils/text.ts`：中文文本测宽、自动换行、字号自适应和过长提示。
- `src/templates/`：模板组合层，只消费数据和 timeline。
- `src/components/`：可复用卡片、列表、背景和内容组件。
- `src/data/samples/`：开发和预览用样例数据。
- `scripts/`：数据校验、文稿解析、渲染脚本入口。
- `docs/`：给后续维护者看的数据、模板、风格和 AI 流程说明。

## Canvas Presets

项目支持四种画布预设：

- `vertical`: 1080x1920
- `horizontal`: 1920x1080
- `square`: 1080x1080
- `classic`: 1440x1080

布局组件不应假设固定比例。需要通过 `getCanvasConfig(video.canvas.preset, video.canvas)` 读取宽高和 safe area，再计算布局区域。

当前主要打磨的是 `horizontal` 横屏视频。其他比例已有类型和工具预留，但模板视觉还需要逐个适配。

## Schema

核心 schema 在 `src/schema/videoSchema.ts`。

已定义：

- `BaseVideoSchema`
- `BaseSection`
- `BaseItem`
- `ProfessionalRankingVideo`
- `CityRecommendationVideo`
- `UniversityReviewVideo`
- `SchoolSpotlightVideo`
- `AdmissionKnowledgeVideo`

`VideoSchema` 使用 `templateType` 作为 discriminated union。新增模板时必须先补 schema，再补模板组件和样例数据。

当前可运行模板：

- `city-recommendation`
- `university-review`
- `school-spotlight`

当前仅预留 schema 的模板：

- `professional-ranking`
- `admission-knowledge`

## Timeline Engine

Timeline 统一由 `src/utils/timeline.ts` 计算，模板组件不应自行计算全局帧范围。

职责：

- 根据 sections 和 items 自动计算 `totalFrames`。
- 为每个 item 生成 `startFrame`、`endFrame` 和 `contentEndFrame`。
- 为 tags、bullets、keyPoint 生成 beat 时间点。
- 支持 `durationSeconds` 和 `holdSeconds` 覆盖默认节奏。
- 后续可接入旁白音频长度，自动覆盖 item 时长。

默认规则：

- item 基础时长：6 秒
- 每个 bullet 增加：0.6 秒
- keyPoint 增加：1 秒
- section transition：0.5 秒
- intro：1.5 秒
- outro：1 秒

## Text System

中文文本自适配在 `src/utils/text.ts`：

- `clampText`
- `splitChineseText`
- `autoLineBreak`
- `estimateTextWidth`
- `getResponsiveFontSize`
- `warnIfTextTooLong`

模板应优先使用这些工具处理标题、bullet、目录项和 keyPoint，避免文字溢出卡片。

特别注意：

- 主标题过长时缩小字号。
- bullet 过长时自动换行。
- 右侧目录文字不能溢出。
- 底部或核心观点区域最多显示 2 到 3 行。
- 数据过长应在 `validateVideoData.ts` 阶段给出提示。

## Templates

### City Recommendation

composition id: `CityRecommendation`

适合：

- 文科生适合报哪些城市
- 普通家庭选城市建议
- 广东考生去外省读大学值不值

核心区域：

- 左侧城市类型导航
- 中间城市主卡
- 右侧城市目录
- 底部观点/字幕安全区

### University Review

composition id: `UniversityReview`

适合：

- 分数段学校盘点
- 宝藏普通本科院校
- 非 985/211 但就业不错的大学

这是较早的三栏学校盘点模板，适合信息较均衡的学校清单。

### School Spotlight

composition id: `SchoolSpotlight`

适合：

- 国家电网相关院校
- 某个行业/就业方向下的学校清单
- 需要突出单个学校价值的学校盘点

核心区域：

- 左侧学校导航目录
- 右侧大面积学校信息区
- 王牌专业和就业方向横向信息卡
- 核心观点横条
- 下方保留字幕安全区域

关键实现：

- `getSchoolSpotlightEntries`
- `getSchoolSpotlightKeyPointTextLayout`

`getSchoolSpotlightKeyPointTextLayout` 用于避免核心观点中等长度文本被不自然拆行。

## Theme And Visual Style

主题在 `src/theme/theme.ts`。

当前默认风格：

- 深色科技感背景
- 黄色高亮描边
- 卡片式信息层级
- 轻微网格、光晕、粒子和进度反馈
- 横屏知识类视频优先，底部保留字幕空间

背景动效应保持克制，不能影响文字阅读；定格最后一帧时，背景仍可轻微运动，但不应承担关键信息。

## Data Flow

```text
sample/data file
-> Zod validation
-> buildTimeline(video)
-> Remotion Composition metadata
-> VideoComposition
-> TemplateRenderer
-> Template component
```

`Root.tsx` 注册当前样例 composition：

- `cityRecommendationSample`
- `scoreBandUniversitySample`
- `stateGridUniversitySample`

## AI Pipeline Boundary

未来目标：

```text
Word / Markdown 文稿
-> AI 提取结构化数据
-> VideoSchema
-> validateVideoData
-> Remotion preview
-> render
```

预留脚本：

- `scripts/parseScriptToJson.ts`
- `scripts/validateVideoData.ts`
- `scripts/renderVideo.ts`

AI 只负责生成结构化草稿。高考志愿内容会影响家庭决策，发布前必须人工复核事实、风险提示和表达尺度。

## Quality Gates

提交前建议运行：

```powershell
npm test
npm run build
```

`npm run build` 包含：

- `typecheck`
- `lint`
- `validate:data`

## Current Maintenance Notes

- `scripts/renderVideo.ts` 仍是 CityRecommendation 默认渲染脚本，后续应改成可传入 composition id 和 output path。
- `professional-ranking` 和 `admission-knowledge` 目前只有 schema，没有画面模板。
- `out/`、日志、大体积视频和 Remotion 缓存不提交到 GitHub。
- 新模板必须补测试，至少覆盖 schema、composition metadata 和关键文本布局函数。
