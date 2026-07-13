# Gaokao Video Engine Handoff

Updated: 2026-07-13

## Project

`gaokao-video-engine` is a maintainable Remotion + React + TypeScript video engine for Gaokao admission-planning content. It is data-driven: content should live in `src/data/samples/` or future parsed data files, not inside React templates.

Repository:

```text
https://github.com/lyc4614/gaokao-video-engine
```

Current branch:

```text
main
```

## Current Templates

Registered Remotion compositions:

- `CityRecommendation`: city recommendation and comparison videos.
- `UniversityReview`: three-column university review videos by region or score band.
- `SchoolSpotlight`: two-column school spotlight videos, used for school lists such as State Grid-related schools.
- `ProfessionalRanking`: major/profession ranking or tier-list videos.
- `AdmissionKnowledge`: admission-planning knowledge and checklist videos.
- `NarrationVisual`: minimal dark narration-driven videos with bottom captions and simple visual metaphors.

The newest template is `NarrationVisual`, inspired by a Douyin-style reference video: dark grain background, large bottom captions, simple geometric visuals, and keyword highlighting.

## Important Files

```text
src/schema/videoSchema.ts             Zod schemas and discriminated union
src/schema/validation.ts              data validation and text-length warnings
src/utils/timeline.ts                 automatic frame timeline and beats
src/utils/text.ts                     Chinese text sizing and line breaking
src/utils/composition.ts              composition id mapping and metadata
src/templates/TemplateRenderer.tsx    template router
src/templates/*.tsx                   individual Remotion templates
src/data/samples/*.sample.ts          sample data for each template
scripts/renderVideo.ts                render helper
docs/template-authoring.md            template authoring notes
docs/data-authoring.md                data authoring notes
docs/visual-style.md                  visual style notes
```

## Commands

Use `npm.cmd` on Windows PowerShell if `npm.ps1` is blocked by execution policy.

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run build
npm.cmd test
npm.cmd run validate:data
```

Render examples:

```powershell
npm.cmd run render -- --composition CityRecommendation --output out/city-recommendation.mp4
npm.cmd run render -- --composition SchoolSpotlight --output out/state-grid-school-spotlight.mp4
npm.cmd run render -- --composition NarrationVisual --output out/narration-visual.mp4
```

If output already exists, pass `--force`.

## Development Rules

- Add or update schema first in `src/schema/videoSchema.ts`.
- Register new samples in `src/data/index.ts`.
- Register new template branches in `src/templates/TemplateRenderer.tsx`.
- Add the composition id in `src/utils/composition.ts`.
- Keep frame/timing logic in `src/utils/timeline.ts`.
- Use `src/utils/text.ts` for Chinese text fitting and line breaks.
- Keep rendered videos and `out/` out of Git.
- Run `npm.cmd run build` and `npm.cmd test` before committing.

## Recent Git History

```text
0b4866a fix: preserve repeated highlighted text
9837a1c feat: add narration visual template
c3a4593 feat: add school spotlight template
b579966 feat: add score-band university review video
3eb67ef fix: advance timeline and key point wrapping
```

## Current Design Direction

The existing card-based templates are useful for structured content such as cities, schools, majors, and admission knowledge. For urgent policy-alert scripts, such as exam-authority corrections or last-day checklist content, the current best fit is `NarrationVisual`; a dedicated `PolicyAlertTemplate` or `AdmissionRiskChecklistTemplate` is a likely next template if this content type becomes recurring.

For factual admissions or policy content, verify current official dates and policy facts before rendering. Store source notes in the data or docs when possible.

## New Conversation Bootstrap

In a fresh Codex conversation, say:

```text
Continue work on the gaokao-video-engine project in the current workspace.
Read AGENTS.md, docs/HANDOFF.md, README.md, and git log first.
Then help me with the next video/template task.
```
