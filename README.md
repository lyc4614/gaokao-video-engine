# Gaokao Video Engine

长期可维护的高考志愿填报类视频引擎，使用 Remotion、React、TypeScript 和结构化数据生成横屏知识类视频。目标是让后续内容生产尽量通过修改数据文件或文稿解析结果完成，而不是把内容写死在组件里。

详细交接信息见 [docs/HANDOFF.md](docs/HANDOFF.md)。

## 当前模板

已注册的 Remotion compositions：

- `CityRecommendation`：城市推荐、城市对比。
- `UniversityReview`：三栏学校盘点，适合地区或分数段学校清单。
- `SchoolSpotlight`：左右两区学校聚焦，适合单主题学校清单。
- `ProfessionalRanking`：专业/方向分档与排序。
- `AdmissionKnowledge`：志愿填报知识、步骤和避坑。
- `NarrationVisual`：口播视觉化模板，适合抖音式黑灰背景、大字幕、关键词和极简图形。

当前模板暂时按横屏画布验证。竖屏、方形和 4:3 画布需要后续单独做 still 检查和布局适配。

## 安装

```powershell
npm.cmd install
```

如果 PowerShell 没有拦截 `npm.ps1`，也可以使用 `npm install`。

## 预览

```powershell
npm.cmd run dev
```

打开 Remotion Studio 后选择需要预览的 composition。

## 修改数据生成新视频

开发样例数据位于：

```text
src/data/samples/
```

修改数据后运行：

```powershell
npm.cmd run validate:data
npm.cmd run dev
```

内容不要写死在 React 组件里。标题、字幕、标签、bullet、风险提醒、适合人群和核心观点都应该写在数据文件中。

## 新增模板

建议顺序：

1. 在 `src/schema/videoSchema.ts` 增加 TypeScript 类型和 Zod schema。
2. 在 `src/templates/` 新增模板组件。
3. 在 `src/templates/TemplateRenderer.tsx` 接入 `templateType` 分支。
4. 在 `src/data/samples/` 新增 sample 数据。
5. 在 `src/data/index.ts` 注册 sample。
6. 在 `src/utils/composition.ts` 增加 composition id 映射。
7. 增加测试，再运行 `npm.cmd run build` 和 `npm.cmd test`。

## 渲染导出

默认渲染：

```powershell
npm.cmd run render
```

指定 composition：

```powershell
npm.cmd run render -- --composition NarrationVisual --output out/narration-visual.mp4
```

如果输出文件已存在：

```powershell
npm.cmd run render -- --composition NarrationVisual --output out/narration-visual.mp4 --force
```

也可以直接使用 Remotion CLI：

```powershell
npx.cmd remotion render src/index.ts SchoolSpotlight out/state-grid-school-spotlight.mp4
```

`out/` 和大体积视频默认不提交到 GitHub。未来如果确实需要保存大文件，再考虑 Git LFS。

## 质量检查

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run validate:data
npm.cmd test
npm.cmd run build
```

`npm.cmd run build` 会依次执行类型检查、lint 和数据校验。

## GitHub 流程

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
npm.cmd install
npm.cmd run dev
```

常规提交：

```powershell
git status
git add <changed-files>
git commit -m "feat: update video template"
git push
```
