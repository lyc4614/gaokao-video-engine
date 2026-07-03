# Gaokao Video Engine

一个长期可维护的高考志愿填报类视频引擎。项目使用 Remotion、React、TypeScript 和结构化数据文件生成横屏知识类视频，目标是后续只改数据或文稿解析结果，就能生成不同主题的视频。

## 当前状态

已可运行的 Remotion compositions：

- `CityRecommendation`：城市推荐模板，适合“文科生适合报哪些城市”等内容。
- `UniversityReview`：三栏学校盘点模板，适合分数段/地区学校盘点。
- `SchoolSpotlight`：左右两区学校聚焦模板，适合“国家电网相关院校”“单篇学校清单盘点”等内容。

已预留 schema、暂未实现画面模板：

- `professional-ranking`
- `admission-knowledge`

当前限制：

- `npm run render` 仍默认渲染 `CityRecommendation`。渲染其他 composition 时请先使用 Remotion CLI，例如 `npx remotion render src/index.ts SchoolSpotlight out/state-grid-school-spotlight.mp4`。
- `ProfessionalRankingTemplate` 和 `AdmissionKnowledgeTemplate` 还没有接入 `TemplateRenderer`。

## 安装

```powershell
npm install
```

## 预览

```powershell
npm run dev
```

打开 Remotion Studio 后选择需要预览的 composition：

- `CityRecommendation`
- `UniversityReview`
- `SchoolSpotlight`

默认预览地址通常是：

```text
http://localhost:3000
```

## 修改数据生成新视频

开发样例数据位于：

```text
src/data/samples/
```

当前样例：

- `city-recommendation.sample.ts`
- `score-band-university.sample.ts`
- `state-grid-university.sample.ts`

修改数据后运行：

```powershell
npm run validate:data
npm run dev
```

内容不要写死在 React 组件里。组件只负责展示，文案、推荐理由、标签、bullet、风险提醒、适合人群和核心观点都应写在数据文件中。

## 新增模板

建议顺序：

1. 在 `src/schema/videoSchema.ts` 增加 TypeScript 类型和 Zod schema。
2. 在 `src/templates/` 新增模板组件。
3. 在 `src/templates/TemplateRenderer.tsx` 接入 `templateType` 分支。
4. 在 `src/data/samples/` 新增 sample 数据。
5. 在 `src/utils/composition.ts` 确认 composition id 映射。
6. 增加测试，再运行 `npm test` 和 `npm run build`。

## 渲染导出

默认脚本：

```powershell
npm run render
```

默认输出：

```text
out/city-recommendation.mp4
```

手动渲染指定 composition：

```powershell
npx remotion render src/index.ts SchoolSpotlight out/state-grid-school-spotlight.mp4
```

`out/` 和大体积视频文件默认不提交到 GitHub。如未来确实需要保存大文件，再考虑 Git LFS。

## 质量检查

```powershell
npm run typecheck
npm run lint
npm run validate:data
npm test
npm run build
```

`npm run build` 会依次执行类型检查、lint 和数据校验。

## GitHub 使用流程

首次初始化并推送：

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

常规提交：

```powershell
git status
git add <changed-files>
git commit -m "feat: update video data"
git push
```

提交前建议至少运行：

```powershell
npm run build
npm test
```
