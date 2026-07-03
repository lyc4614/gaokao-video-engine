# Template Authoring

Templates receive validated video data and a computed timeline. They should not fetch data, parse scripts, or calculate frame ranges directly.

Use shared components from `src/components` and shared animation helpers from `src/animation`.

Current runnable templates:

- `CityRecommendationTemplate`
- `UniversityReviewTemplate`
- `SchoolSpotlightTemplate`
- `ProfessionalRankingTemplate`
- `AdmissionKnowledgeTemplate`

When adding or changing a template:

1. Update `src/schema/videoSchema.ts`.
2. Add sample data under `src/data/samples/`.
3. Register the template in `src/templates/TemplateRenderer.tsx`.
4. Register or confirm the composition id in `src/utils/composition.ts`.
5. Add tests for schema acceptance, composition metadata, and any custom text layout helper.
6. Run `npm test` and `npm run build`.

Do not calculate total duration or active item ranges inside templates. Use `buildTimeline` and `getActiveTimelineState` from `src/utils/timeline.ts`.

Current templates are validated as horizontal-only. Do not set `canvas.preset` to `vertical`, `square`, or `classic` until that template has a dedicated responsive layout and still-render checks.
