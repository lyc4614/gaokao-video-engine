# Gaokao Video Engine

长期可维护的高考志愿填报短视频制作系统。当前 MVP 使用 Remotion、React、TypeScript 和数据文件生成一个横屏 City Recommendation Template。

## 安装

```powershell
npm install
```

## 预览

```powershell
npm run dev
```

打开 Remotion Studio 后选择 `CityRecommendation` composition。默认预览地址通常是：

```text
http://localhost:3000
```

## 修改数据生成新视频

当前样例数据在：

```text
src/data/samples/city-recommendation.sample.ts
```

修改城市、标签、bullet、风险提醒、适合人群和核心观点后运行：

```powershell
npm run validate:data
npm run dev
```

内容不要写死在 React 组件里。组件只负责展示，数据文件负责表达。

## 新增模板

新增模板建议顺序：

1. 在 `src/schema/videoSchema.ts` 增加严格 TypeScript 类型和 Zod schema。
2. 在 `src/templates/` 新增模板组件。
3. 在 `src/templates/TemplateRenderer.tsx` 接入 `templateType` 分支。
4. 在 `src/data/samples/` 增加 sample 数据。
5. 用 `npm run validate:data` 和 `npm run typecheck` 验证。

## 渲染导出

```powershell
npm run render
```

默认输出：

```text
out/city-recommendation.mp4
```

`out/` 和大体积视频文件默认不会提交到 GitHub。

## 质量检查

```powershell
npm run typecheck
npm run lint
npm run validate:data
npm test
npm run build
```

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
git add .
git commit -m "feat: update city recommendation data"
git push
```

## 当前 MVP

已实现：

- CanvasPreset 基础设计，默认横屏 `1920x1080`。
- 严格 TypeScript discriminated union schema。
- Zod 数据校验。
- timeline engine 自动计算总时长、item frame 和 beats。
- 中文文字自适配工具。
- City Recommendation Template 最小可运行版本。
- sample 数据覆盖广州、北京、上海、深圳、杭州、成都、长沙、南京、武汉。

下一阶段建议继续打磨 City Recommendation Template 的动画细节，再进入 Professional Ranking Template。
