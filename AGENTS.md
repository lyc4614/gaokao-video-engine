# Agent Notes

This project is a maintainable Remotion video engine for Gaokao admission-planning content.

## Project Rules

- New conversations should read `docs/HANDOFF.md` after this file for current template status, commands, and recent history.
- Keep content data out of React components.
- Put reusable content in `src/data/samples/` during development.
- Add or update Zod schemas in `src/schema/videoSchema.ts` before implementing a new template.
- Route all templates through `src/templates/TemplateRenderer.tsx`.
- Use `src/utils/timeline.ts` for frame and beat calculation. Do not scatter timeline math inside templates.
- Use `src/utils/text.ts` for Chinese text sizing and line breaking.
- Keep `out/`, rendered videos, logs, caches, and `node_modules/` out of Git.

## Current Template Status

Runnable:

- `CityRecommendation`
- `UniversityReview`
- `SchoolSpotlight`
- `ProfessionalRanking`
- `AdmissionKnowledge`
- `NarrationVisual`

## Commands

```powershell
npm.cmd run dev
npm.cmd test
npm.cmd run build
npm.cmd run validate:data
```

## GitHub Push Note

This local checkout uses repository-level `credential.https://github.com.helper=manager` because the global GitHub CLI credential helper can surface stale `gh` tokens in Codex sessions.

Manual render examples:

```powershell
npx.cmd remotion render src/index.ts CityRecommendation out/city-recommendation.mp4
npx.cmd remotion render src/index.ts SchoolSpotlight out/state-grid-school-spotlight.mp4
npm.cmd run render -- --composition AdmissionKnowledge --output out/admission-knowledge.mp4
npm.cmd run render -- --composition NarrationVisual --output out/narration-visual.mp4
```

## Known Follow-Up

Current templates intentionally validate as horizontal-only until square and vertical layouts get their own still checks.
