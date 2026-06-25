# Gaokao Video Engine Architecture

> 阶段一架构文档。本文只定义长期可维护的视频引擎结构，不包含具体 Remotion 代码实现。阶段二确认后，再按本文创建基础项目。

## 1. 项目定位

Gaokao Video Engine 是一个面向高考志愿填报类短视频账号的长期视频制作系统。它不是单条视频 Demo，而是一个可持续迭代的数据驱动视频引擎。

核心目标：

- 内容数据与视觉组件解耦。
- 后续通过修改 JSON 或 TS 数据文件生成不同主题视频。
- 支持专业分档、城市推荐、学校盘点、志愿填报知识四类核心模板。
- 使用 Remotion、React、TypeScript 构建，可在本地预览、渲染并托管到 GitHub。
- 为后续 AI 文稿解析、批量生成、Skill 封装预留边界。

建议新项目独立放在当前工作区下：

```text
高考/
└── gaokao-video-engine/
```

这样可以避免和当前工作区已有的数据核验、图片处理、PDF 报告脚本混在一起。

## 1.1 第二阶段修订约束

第二阶段开始后，项目不能只做空架子，必须交付一个可运行 MVP：

- 可以执行 `npm install`。
- 可以执行 `npm run dev` 打开 Remotion Preview。
- 可以看到基于 sample 数据的 City Recommendation Template 最小画面。
- 至少包含 `Background`、`LeftNavigator`、`MainCard`、`RightDirectory`、`KeyPointCard`。
- 数据必须来自 `city-recommendation.sample.ts`，不能写死在组件中。
- 工程必须包含 `typecheck`、`validate:data`、`render` 等基础命令。

同时，架构从一开始必须支持多画布比例，不能把 9:16 竖屏写死为唯一形态。

## 2. 项目目录结构

阶段二建议创建如下结构：

```text
gaokao-video-engine/
├── README.md
├── Architecture.md
├── package.json
├── tsconfig.json
├── vite.config.ts
├── remotion.config.ts
├── eslint.config.js
├── prettier.config.cjs
├── .gitignore
├── public/
│   ├── fonts/
│   ├── images/
│   └── audio/
├── src/
│   ├── Root.tsx
│   ├── compositions/
│   │   └── VideoComposition.tsx
│   ├── templates/
│   │   ├── TemplateRenderer.tsx
│   │   ├── ProfessionalRankingTemplate.tsx
│   │   ├── CityRecommendationTemplate.tsx
│   │   ├── UniversityReviewTemplate.tsx
│   │   └── AdmissionKnowledgeTemplate.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Background.tsx
│   │   │   ├── VideoFrame.tsx
│   │   │   ├── LeftNavigator.tsx
│   │   │   ├── RightDirectory.tsx
│   │   │   └── ProgressBar.tsx
│   │   ├── cards/
│   │   │   ├── MainCard.tsx
│   │   │   ├── KeyPointCard.tsx
│   │   │   ├── DirectoryItemCard.tsx
│   │   │   └── StatBadge.tsx
│   │   └── content/
│   │       ├── TagList.tsx
│   │       ├── BulletList.tsx
│   │       ├── ScoreDisplay.tsx
│   │       └── SectionLabel.tsx
│   ├── animation/
│   │   ├── animationApi.ts
│   │   ├── presets.ts
│   │   └── timing.ts
│   ├── theme/
│   │   ├── theme.ts
│   │   └── createTheme.ts
│   ├── data/
│   │   ├── samples/
│   │   │   ├── city-recommendation.sample.ts
│   │   │   ├── professional-ranking.sample.ts
│   │   │   ├── university-review.sample.ts
│   │   │   └── admission-knowledge.sample.ts
│   │   └── index.ts
│   ├── schema/
│   │   ├── videoSchema.ts
│   │   ├── templateTypes.ts
│   │   └── validation.ts
│   └── utils/
│       ├── canvas.ts
│       ├── timeline.ts
│       ├── text.ts
│       └── format.ts
├── tests/
│   ├── timeline.test.ts
│   └── text.test.ts
├── data/
│   ├── city/
│   ├── majors/
│   ├── universities/
│   └── knowledge/
├── scripts/
│   ├── parseScriptToJson.ts
│   ├── validateVideoData.ts
│   └── renderVideo.ts
└── docs/
    ├── data-authoring.md
    ├── template-authoring.md
    ├── visual-style.md
    └── ai-pipeline.md
```

目录职责：

- `src/templates/`：四种视频模板的组合层，只负责把数据映射成画面。
- `src/components/`：可复用视觉组件，不关心具体视频主题。
- `src/animation/`：统一动画 API，禁止各组件随意写零散动画。
- `src/theme/`：全局主题、颜色、字号、间距、阴影、光效。
- `src/schema/`：统一 VideoSchema 与模板数据类型。
- `src/utils/canvas.ts`：画布预设、安全区与响应式布局计算。
- `src/utils/timeline.ts`：根据数据自动计算帧级时间轴。
- `src/utils/text.ts`：中文文本拆分、换行、字号收缩与过长告警。
- `src/data/samples/`：开发预览用样例数据。
- `data/`：真实生产内容数据，后续只改这里即可生成新视频。
- `scripts/`：文稿解析、数据校验、渲染导出的命令入口。
- `docs/`：给未来维护者看的数据写作、模板开发、AI 流程说明。
- `tests/`：覆盖 timeline、text 等纯逻辑工具，保证数据驱动系统可维护。

## 2.1 CanvasPreset 与响应式画布

项目必须支持多画布比例。所有布局组件不能写死宽高和比例，而是根据 `CanvasPreset`、`safeArea` 和布局计算结果渲染。

建议预设：

```text
CanvasPreset
├── vertical: 1080x1920
├── horizontal: 1920x1080
├── square: 1080x1080
└── classic: 1440x1080
```

建议类型：

```text
CanvasPresetName = "vertical" | "horizontal" | "square" | "classic"

CanvasConfig
├── name
├── width
├── height
├── aspectRatio
├── safeArea
└── layoutMode
```

`src/utils/canvas.ts` 负责：

- 根据 preset 返回 Remotion Composition 的宽高。
- 根据画布尺寸计算安全边距。
- 根据宽高比决定布局策略。
- 为 `VideoFrame` 输出 left、center、right、bottom 四个区域的尺寸。

布局原则：

- `vertical`：左右导航较窄，中间主卡纵向突出，底部观点卡靠下。
- `horizontal`：左导航、中间主卡、右目录横向展开，适合 B 站/视频号横屏。
- `square`：减少左右栏宽度，重点突出主卡和底部观点。
- `classic`：适合信息流或课程型内容，保留较稳定的信息排版。

`VideoFrame` 只消费布局计算结果，不自行判断比例。

## 3. 核心组件拆分

### 3.1 根层

`Root`

- 注册 Remotion Composition。
- 读取默认视频数据。
- 设置视频尺寸、FPS、默认时长。
- 后续支持通过 input props 切换数据文件。

`VideoComposition`

- 接收完整 Video 数据。
- 计算当前时间点对应的 section、item、进度状态。
- 将状态传给 `TemplateRenderer`。

`TemplateRenderer`

- 根据 `templateType` 选择四种模板之一。
- 统一传入 `video`、`activeSectionIndex`、`activeItemIndex`、`timelineState`、`theme`。
- 避免在 Root 或 Composition 中写模板判断逻辑。

### 3.2 布局组件

`Background`

- 深色科技感背景。
- 支持网格、渐变、光晕、粒子层。
- 背景动效保持克制，不能抢夺主内容注意力。

`VideoFrame`

- 统一承载不同 CanvasPreset 的画布布局。
- 固定左侧导航、中间主卡、右侧目录、底部观点卡的位置。
- 控制安全边距，避免字幕、按钮、卡片贴边。
- 不写死 9:16、16:9、4:3 或 1:1，由 `src/utils/canvas.ts` 计算布局区域。

`LeftNavigator`

- 展示等级、城市类型、地区、步骤等左侧导航。
- 支持当前项高亮、已完成状态、未开始状态。

`RightDirectory`

- 展示当前 section 下的 item 列表。
- 支持当前 item 高亮、已讲过 item 完成状态、未讲 item 弱化状态。

`ProgressBar`

- 展示视频整体进度或当前 section 进度。
- 可放在顶部或底部边缘。

### 3.3 内容组件

`MainCard`

- 当前专业、城市、学校或知识点的主讲卡。
- 支持标题、副标题、评分、标签、风险、适合人群、王牌专业等不同字段。
- 不写死模板内容，通过 children 或 variant 渲染。

`KeyPointCard`

- 底部核心观点卡。
- 用于强化一句话结论。
- 支持 `textReveal` 和轻微高亮脉冲。

`TagList`

- 展示标签，如“考公”“商贸中心”“工科强校”。
- 控制标签数量，过多时自动换行或压缩。

`BulletList`

- 展示逐条观点。
- 每条使用 `listItemActivate` 依次点亮。

`ScoreDisplay`

- 城市推荐指数、星级、分数段或等级强度。

## 4. 数据结构设计

所有视频遵循严格 TypeScript 类型与 Zod 校验，再由模板扩展各自的 section 和 item 字段。

### 4.1 严格 TypeScript Schema

正式代码必须实现：

- `BaseVideoSchema`
- `BaseSection`
- `BaseItem`
- `ProfessionalRankingVideo`
- `CityRecommendationVideo`
- `UniversityReviewVideo`
- `AdmissionKnowledgeVideo`

四种模板必须使用 `templateType` 做 discriminated union：

```text
VideoSchema =
  | ProfessionalRankingVideo
  | CityRecommendationVideo
  | UniversityReviewVideo
  | AdmissionKnowledgeVideo
```

基础类型职责：

- `BaseVideoSchema`：metadata、theme、canvas、templateType、sections、timelineConfig。
- `BaseSection`：id、label、title、description、items、keyPoint。
- `BaseItem`：id、name/title、subtitle、tags、bullets、keyPoint、durationSeconds、voiceover。

模板类型职责：

- `ProfessionalRankingVideo`
  - `templateType: "professional-ranking"`
  - sections 使用 level、levelName。
  - items 使用专业名、标签、专业判断 bullet、专业 keyPoint。
- `CityRecommendationVideo`
  - `templateType: "city-recommendation"`
  - sections 使用 group。
  - items 必须包含 name、subtitle、score、tags、bullets、risk、fitFor、keyPoint。
- `UniversityReviewVideo`
  - `templateType: "university-review"`
  - sections 使用 region。
  - items 必须包含 name、city、tags、aceMajors、employment、fitFor、keyPoint。
- `AdmissionKnowledgeVideo`
  - `templateType: "admission-knowledge"`
  - sections 使用 step。
  - items 必须包含 title、tags、bullets、criteria、keyPoint。

### 4.2 Zod 校验

正式代码建议使用 Zod 实现运行时校验：

- 确认 `templateType` 与字段匹配。
- 确认必填字段存在。
- 限制标题、subtitle、bullet、keyPoint 长度。
- 限制 tags 数量和单个 tag 长度。
- 限制 sections 和 items 数量，避免单条视频过长。
- 输出友好的字段路径，如 `sections[0].items[2].keyPoint too long`。

建议长度限制：

- `metadata.title`：不超过 36 个中文字符。
- `item.subtitle`：不超过 32 个中文字符。
- `tag`：不超过 8 个中文字符。
- `bullet`：不超过 28 个中文字符，过长需提示自动换行或人工精简。
- `keyPoint`：不超过 48 个中文字符，底部最多显示 2 到 3 行。
- `risk`：不超过 32 个中文字符。
- `fitFor`：不超过 48 个中文字符。

`scripts/validateVideoData.ts` 必须调用 Zod schema 和 `warnIfTextTooLong`，给出数据级提示。

### 4.3 顶层 Video

概念结构：

```text
Video
├── metadata
├── theme
├── templateType
├── sections
└── timeline
```

字段建议：

- `metadata`
  - `id`：视频唯一标识。
  - `title`：视频标题。
  - `subtitle`：可选副标题。
  - `author`：账号或作者。
  - `version`：数据版本。
  - `createdAt`：创建时间。
  - `source`：文稿来源或数据来源说明。
- `theme`
  - 使用默认主题，或指定主题变体。
- `templateType`
  - `professional-ranking`
  - `city-recommendation`
  - `university-review`
  - `admission-knowledge`
- `sections`
  - 视频的主要内容分段。
- `timeline`
  - 每个 section 和 item 的时长、转场、旁白同步信息。

`canvas` 字段建议：

- `preset`: `vertical`、`horizontal`、`square`、`classic`。
- `width`、`height`：可选，允许覆盖 preset。
- `safeArea`：可选，允许为特殊平台调整安全边距。

### 4.4 通用 Section

通用字段：

- `id`：分段唯一标识。
- `label`：左侧导航显示文本。
- `title`：当前分段标题。
- `description`：分段解释。
- `items`：当前分段下的具体条目。
- `keyPoint`：分段级总结，可选。

不同模板可以把 `label` 映射为：

- 专业分档：`level`
- 城市推荐：`group`
- 学校盘点：`region`
- 志愿知识：`step`

### 4.5 通用 Item

通用字段：

- `id`
- `name` 或 `title`
- `subtitle`
- `tags`
- `bullets`
- `keyPoint`
- `duration`
- `voiceover`

模板专属字段通过扩展实现：

- 城市模板：`score`、`risk`、`fitFor`、`advantages`。
- 学校模板：`city`、`aceMajors`、`employment`、`scoreBand`。
- 专业模板：`level`、`careerPaths`、`riskLevel`、`recommendation`。
- 知识模板：`criteria`、`examples`、`pitfalls`。

### 4.6 Timeline Engine

Timeline 不应散落在组件中，必须由 `src/utils/timeline.ts` 统一计算。

输入字段建议：

- `fps`：默认 30。
- `width`：默认 1080。
- `height`：默认 1920。
- `introDurationFrames`
- `itemDurationFrames`
- `sectionTransitionFrames`
- `outroDurationFrames`
- `beats`
  - 每个 item 的 bullet、tag、keyPoint 出现时间点。

输出结构建议：

```text
ComputedTimeline
├── fps
├── totalFrames
├── sections[]
│   ├── sectionId
│   ├── startFrame
│   ├── endFrame
│   └── items[]
│       ├── itemId
│       ├── startFrame
│       ├── endFrame
│       └── beats
│           ├── tags[]
│           ├── bullets[]
│           └── keyPoint
```

初期自动时长规则：

- item 基础时长：6 秒。
- 每多一个 bullet：增加 0.6 秒。
- 存在 keyPoint：增加 1 秒。
- section transition：0.5 秒。
- intro：1.5 秒。
- outro：1 秒。

后期接入旁白后，根据音频长度动态计算。

Timeline engine 必须支持：

- 根据 sections 和 items 自动计算总时长。
- 每个 item 自动生成 `startFrame`、`endFrame`。
- 每个 bullet、tag、keyPoint 自动生成 beat 时间点。
- 未来根据旁白音频长度覆盖 item 时长。
- Remotion Composition 使用 `totalFrames` 作为 duration。
- 模板组件只读取 `timelineState`，不自行计算时间。

建议纯函数：

- `calculateItemDurationSeconds(item, config)`
- `buildTimeline(video, config)`
- `getActiveTimelineState(timeline, frame)`
- `getBeatProgress(frame, beat)`

这些函数必须有基础测试。

## 5. 四种视频模板设计

四个模板共享同一套布局骨架：

```text
┌───────────────────────────────┐
│ 背景层：深色网格、光晕、粒子     │
│ ┌──────┐ ┌──────────┐ ┌──────┐ │
│ │左导航│ │ 中间主卡  │ │右目录│ │
│ └──────┘ └──────────┘ └──────┘ │
│ ┌───────────────────────────┐ │
│ │       底部核心观点卡        │ │
│ └───────────────────────────┘ │
└───────────────────────────────┘
```

### 5.1 Professional Ranking Template

适用内容：

- 文科生最值钱专业。
- 理科生专业分档。
- 美术生就业分档。
- 普通家庭不建议报的专业。
- 2026 哪些专业正在变香。

视觉结构：

- 左侧：等级列表，如 S+、S、A、B、C、D。
- 中间：当前专业主卡片。
- 右侧：当前等级下的专业列表。
- 底部：核心观点卡片。

数据映射：

- `section.label` 显示等级。
- `section.title` 显示等级名称，如“高薪饭碗”。
- `section.description` 显示等级解释。
- `item.name` 显示专业名。
- `item.tags` 显示就业路径或标签。
- `item.bullets` 显示专业判断依据。
- `item.keyPoint` 显示底部观点。

动画：

- 当前等级触发 `highlightSwitch`。
- 右侧专业卡片依次触发 `listItemActivate`。
- 当前专业主卡使用 `cardEnter`、`springScale`、`glowPulse`。
- 底部观点使用 `textReveal`。

### 5.2 City Recommendation Template

适用内容：

- 文科生适合报哪些城市。
- 理科生适合去哪类城市。
- 普通家庭选城市建议。
- 广东考生去外省读大学值不值。
- 一线城市、新一线城市、省会城市对比。

视觉结构：

- 左侧：城市类型目录，如一线城市、新一线城市、二线城市、总结。
- 中间：当前城市主卡片。
- 右侧：当前分组下的城市列表。
- 底部：适合人群或核心结论卡片。

数据映射：

- `section.label` 显示城市类型。
- `item.name` 显示城市名。
- `item.score` 显示推荐指数。
- `item.tags` 显示城市优势标签。
- `item.bullets` 显示核心优势。
- `item.risk` 显示风险提醒。
- `item.fitFor` 显示适合人群。
- `item.keyPoint` 显示底部结论。

动画：

- 当前城市类型触发 `highlightSwitch`。
- 右侧城市列表当前项高亮，已讲过城市显示 `completedState`。
- 城市主卡进入时使用 `slideIn` 和 `cardEnter`。
- 风险提醒可使用低强度警示色，不做夸张闪烁。

### 5.3 University Review Template

适用内容：

- 宝藏普通本科院校。
- 非 985/211 但就业不错的大学。
- 广东考生值得关注的外省大学。
- 某个地区的普通本科推荐。
- 某个分数段能冲的学校。

视觉结构：

- 左侧：地区、分数段或学校类型。
- 中间：当前学校主卡片。
- 右侧：学校列表。
- 底部：王牌专业、就业去向、适合人群。

数据映射：

- `section.label` 显示地区或学校类型。
- `item.name` 显示学校名。
- `item.city` 显示城市。
- `item.tags` 显示学校标签。
- `item.aceMajors` 显示王牌专业。
- `item.employment` 显示就业方向。
- `item.fitFor` 显示适合考生。
- `item.keyPoint` 显示底部观点。

扩展预留：

- `item.location` 可预留省份、经纬度、地图展示字段。
- `item.logo` 可预留校徽或学校图标。
- `section.mapRegion` 可预留省份轮廓或区域地图。

动画：

- 当前地区触发 `highlightSwitch`。
- 当前学校触发 `listItemActivate`。
- 学校主卡使用 `cardEnter`。
- 王牌专业、就业去向分批 `textReveal`。

### 5.4 Admission Knowledge Template

适用内容：

- 城市、学校、专业哪个最重要。
- 冲稳保怎么排。
- 什么专业不要只看名字。
- 普通家庭志愿填报避坑。
- 广东考生填报策略。

视觉结构：

- 左侧：步骤列表，如选城市、选学校、选专业、看就业、避坑。
- 中间：当前知识点主卡片。
- 右侧：关键判断标准。
- 底部：一句话结论。

数据映射：

- `section.label` 显示步骤。
- `item.title` 显示知识点标题。
- `item.tags` 显示关键概念。
- `item.bullets` 显示解释。
- `item.criteria` 显示右侧判断标准。
- `item.keyPoint` 显示底部结论。

动画：

- 当前步骤触发 `highlightSwitch`。
- 知识卡片逐条 `textReveal`。
- 右侧判断标准依次 `listItemActivate`。
- 底部结论使用 `glowPulse` 强化记忆点。

## 6. 动画系统设计

动画系统必须集中在 `src/animation/`，组件只调用统一 API，不直接散写复杂 `interpolate` 和 `spring` 逻辑。

建议 API：

- `fadeIn`
  - 用于元素透明度进入。
- `slideIn`
  - 用于卡片、目录、标签从指定方向滑入。
- `cardEnter`
  - 主卡片进入组合动画，包含透明度、位移、轻微缩放。
- `glowPulse`
  - 黄色描边和光晕轻微脉冲。
- `highlightSwitch`
  - 左侧导航、目录项高亮切换。
- `listItemActivate`
  - 列表项依次点亮。
- `completedState`
  - 已讲过项目的完成状态，如降低透明度、显示完成标记。
- `springScale`
  - 主卡切换时的弹性缩放。
- `textReveal`
  - 文本逐条或逐词出现。

设计原则：

- 动画输入统一为 `frame`、`startFrame`、`durationFrames`、`fps`。
- 动画输出统一为 style 片段，如 opacity、transform、boxShadow。
- 同一种动画在四个模板中表现一致。
- 高考知识类视频需要稳定、可信、清晰，动画不能喧宾夺主。
- 动画节奏以“讲解同步”为核心，而不是为了炫技。

## 7. 主题系统设计

`theme.ts` 统一管理视觉规范。

主题结构：

```text
theme
├── colors
├── fontSize
├── fontWeight
├── spacing
├── radius
├── shadow
├── glow
└── animationTiming
```

### 7.1 Colors

建议默认主题为深色科技知识风：

- `background`: 近黑蓝，不使用纯黑。
- `surface`: 深灰蓝卡片底色。
- `surfaceElevated`: 更亮一级卡片底色。
- `border`: 半透明冷灰描边。
- `primary`: 黄色高亮，用于重点描边和当前项。
- `primarySoft`: 低透明黄色光晕。
- `textPrimary`: 接近白色。
- `textSecondary`: 冷灰白。
- `textMuted`: 低对比说明文字。
- `success`: 已完成状态。
- `warning`: 风险提醒。
- `danger`: 避坑或不推荐提示。

配色方向：

- 背景：深色科技感。
- 高亮：黄色描边和局部发光。
- 辅助：青蓝或绿色少量用于数据与完成状态。
- 禁止整套 UI 只有一种蓝紫渐变，避免单调和廉价感。

### 7.2 Font

中文字体建议：

- 优先：`Noto Sans SC`、`Source Han Sans SC`、`HarmonyOS Sans SC`。
- Windows 本地开发可回退：`Microsoft YaHei`。

字号建议，以 1080x1920 竖屏为基准：

- 视频标题：56 到 68。
- 主卡标题：64 到 82。
- 副标题：30 到 38。
- 标签：24 到 30。
- 正文 bullet：32 到 42。
- 左侧导航：28 到 36。
- 右侧目录：26 到 34。
- 底部观点：36 到 48。

字体原则：

- 主标题要有冲击力。
- 正文必须适合手机端观看。
- 卡片内文本不使用过小字号。
- 不用负字距。

### 7.3 Spacing And Radius

- 画布安全边距：48 到 72。
- 卡片内边距：28 到 40。
- 卡片间距：18 到 28。
- 圆角：8 到 16，知识类卡片不宜过度圆润。
- 左侧导航宽度：约 180 到 220。
- 右侧目录宽度：约 230 到 280。
- 主卡区域优先保障信息阅读。

### 7.4 Shadow And Glow

- 卡片阴影用于层次，不要制造厚重漂浮感。
- 黄色光晕只用于当前主卡、当前导航项、当前目录项。
- 背景光晕保持低透明度，不能影响文字对比度。

### 7.5 Animation Timing

建议集中定义：

- `fast`: 8 到 12 帧。
- `normal`: 16 到 24 帧。
- `slow`: 30 到 45 帧。
- `stagger`: 4 到 8 帧。
- `sectionTransition`: 18 到 30 帧。

## 8. 字体和配色规范

整体视觉关键词：

- 深色科技感背景。
- 黄色高亮描边。
- 卡片式布局。
- 左侧固定导航。
- 中间主讲卡。
- 右侧目录卡。
- 底部观点卡。
- 网格背景、光晕、轻微粒子或渐变。
- 高端知识类短视频，不做 PPT 感大色块堆叠。

可执行规范：

- 所有文字必须有足够对比度。
- 重点信息使用黄色，但不能大面积铺满黄色。
- 风险提醒使用橙红系小面积提示。
- 已完成状态可使用绿色或低透明白色完成标记。
- 背景纹理只做环境层，不承载正文信息。
- 信息层级从大到小：视频标题、主卡标题、核心观点、bullet、标签、辅助说明。

## 8.1 中文文字自适配系统

中文文本自适配是本项目重点，必须落地在 `src/utils/text.ts`，不能只依赖 CSS 碰运气。

必须包含：

- `clampText`
  - 按最大字符数截断并追加省略号。
- `splitChineseText`
  - 按中文、英文、数字、标点做可控切分。
- `autoLineBreak`
  - 根据估算宽度和最大行数生成换行文本或文本数组。
- `estimateTextWidth`
  - 基于字号、中文字符、英文字符、数字粗略估算宽度。
- `getResponsiveFontSize`
  - 在最大字号和最小字号之间寻找可容纳文本的字号。
- `warnIfTextTooLong`
  - 输出字段级告警，供 `validateVideoData.ts` 使用。

核心要求：

- 主标题过长时自动缩小字号。
- bullet 过长时自动换行。
- 右侧目录文字不能溢出卡片。
- 底部 keyPoint 最多显示 2 到 3 行。
- 数据校验阶段提示哪些字段过长。
- 运行时兜底不能破坏布局，即使数据未完全人工精简。

建议策略：

- 开发阶段使用 `warnIfTextTooLong` 暴露问题。
- 渲染阶段使用 `getResponsiveFontSize` 和 `autoLineBreak` 保证不溢出。
- 对关键观点不建议直接截断，优先在校验中提醒人工改短。

## 9. 后续 AI 文稿解析接入

未来目标：

```text
Word 文稿
→ AI 提取结构化 JSON
→ 数据校验
→ Remotion 自动渲染
→ 导出视频
```

### 9.1 预留 scripts

`scripts/parseScriptToJson.ts`

- 输入 Word、Markdown 或纯文本。
- 调用 AI 或本地解析规则。
- 输出符合 VideoSchema 的 JSON。
- 根据文稿主题自动判断模板类型。
- 保留 `sourceText`、`confidence`、`warnings`，方便人工复核。

`scripts/validateVideoData.ts`

- 校验字段完整性。
- 校验模板类型与字段是否匹配。
- 检查每个 item 是否有 `keyPoint`。
- 检查标题、bullet、标签是否过长。
- 检查视频预计时长。

`scripts/renderVideo.ts`

- 接收数据文件路径。
- 调用 Remotion 渲染。
- 输出 mp4。
- 后续支持批量渲染、封面帧导出、渲染日志。

### 9.2 AI 解析边界

AI 只负责把文稿变成结构化草稿，不直接决定最终发布内容。

建议流程：

1. AI 解析文稿。
2. 生成 JSON。
3. 运行数据校验。
4. 人工检查事实、表达、风险提示。
5. Remotion 预览。
6. 渲染导出。

这样可以降低高考志愿内容中的事实错误和误导风险。

## 10. GitHub 托管方案

从第二阶段开始，项目应按标准 GitHub 项目组织。

必须包含：

- `README.md`
- `Architecture.md`
- `package.json`
- `tsconfig.json`
- `.gitignore`
- `src/`
- `data/`
- `scripts/`
- `docs/`

README 需要覆盖：

1. 如何安装。
2. 如何预览。
3. 如何修改数据生成新视频。
4. 如何新增模板。
5. 如何渲染导出。
6. 如何推送到 GitHub。
7. 如何在另一台设备 clone 后继续开发。

README 中必须包含 GitHub 基础流程：

```powershell
git init
git add .
git commit -m "feat: initialize gaokao video engine"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

另一台设备继续开发：

```powershell
git clone <your-github-repo-url>
cd gaokao-video-engine
npm install
npm run dev
```

建议 GitHub 工作流：

```text
main
└── feature/city-recommendation-template
└── feature/professional-ranking-template
└── feature/university-review-template
└── feature/admission-knowledge-template
```

推荐提交阶段：

1. 初始化项目结构。
2. 加入 schema、theme、animation API。
3. 实现 City Recommendation Template。
4. 加入第一个真实文稿数据。
5. 实现渲染脚本。
6. 补充 README 与 docs。

`.gitignore` 应包含：

- `node_modules/`
- `dist/`
- `out/`
- `build/`
- `.env`
- `.env.local`
- Remotion 渲染临时文件。
- Remotion 渲染缓存。
- `*.mp4`
- `*.mov`
- 大体积导出视频默认不提交到 GitHub；未来确实需要保存大文件时，再考虑 Git LFS。

## 10.1 代码质量与 npm scripts

第二阶段开始必须包含基础质量检查：

- TypeScript 类型检查。
- ESLint 或最基础 lint 规则。
- Prettier。
- 数据校验脚本。

`package.json` 至少包含：

```text
scripts
├── dev
├── build
├── render
├── validate:data
├── typecheck
├── lint
└── format
```

命令职责：

- `dev`：启动 Remotion Studio。
- `build`：执行类型检查、lint、数据校验。
- `render`：使用 sample 数据导出视频到 `out/`。
- `validate:data`：校验 sample 数据与真实数据。
- `typecheck`：运行 `tsc --noEmit`。
- `lint`：运行 ESLint。
- `format`：运行 Prettier。

## 11. Skill 封装预留设计

当前阶段不做 Skill 封装，但项目边界要为后续 Skill 化做准备。

未来 Skill 可能提供能力：

- 接收一篇高考志愿文稿。
- 判断适合哪种模板。
- 解析成 VideoSchema。
- 生成或更新 data 文件。
- 运行校验。
- 调用渲染脚本。
- 输出视频路径和复核提示。

为此需要提前保持：

- 数据 schema 稳定。
- scripts 命令参数稳定。
- docs 中有清晰的数据写作规范。
- 模板组件不依赖手写死内容。
- AI 解析输出必须经过 validate。

未来 Skill 的理想接口：

```text
input:
  - scriptPath
  - templateType optional
  - outputName optional
  - theme optional

steps:
  - parseScriptToJson
  - validateVideoData
  - renderVideo

output:
  - videoDataPath
  - renderedVideoPath
  - validationReport
```

## 12. 分阶段实施路线

### 第一阶段

只完成：

- `Architecture.md`
- 项目目录规划

不做：

- 不初始化 Remotion。
- 不写组件代码。
- 不写样例视频代码。
- 不渲染视频。

### 第二阶段

用户确认后：

- 创建 `gaokao-video-engine/`。
- 初始化 Remotion、React、TypeScript。
- 创建 README、package.json、tsconfig、基础目录。
- 建立 schema、theme、animation API 的空实现或基础实现。

### 第三阶段

优先实现 City Recommendation Template。

原因：

- 用户已有《高考志愿文科生报哪些城市更合适》文稿。
- 城市模板字段清晰，适合作为第一条真实数据管线验证。
- 可同时验证左导航、右目录、主卡、底部观点卡的通用布局。

### 第四阶段

实现 Professional Ranking Template。

重点验证：

- 等级分档。
- 专业列表。
- 当前专业主卡切换。
- 分档内容与底部观点联动。

### 第五阶段

实现 University Review Template 和 Admission Knowledge Template。

重点验证：

- 学校字段扩展。
- 地图或区域扩展预留。
- 知识步骤与判断标准展示。

## 13. 长期维护原则

- 内容不写死在组件里。
- 模板只关心如何展示，不关心数据从哪里来。
- 动画只通过统一 API 调用。
- 主题只从 `theme.ts` 读取。
- 新增模板必须先定义 schema，再写组件。
- 真实数据放在 `data/`，开发样例放在 `src/data/samples/`。
- 每个模板都要能用同一套 `VideoComposition` 渲染。
- AI 解析结果必须能被人工复核和脚本校验。

## 14. 阶段一交付物

本阶段交付：

- 当前文档：`Architecture.md`
- 未来项目目录规划：`gaokao-video-engine/`

下一步等待用户确认后，再进入第二阶段创建基础 Remotion 项目。
