# Data Authoring

Author video content in structured TypeScript data files. Keep facts, recommendations, and wording in data, not in React components.

Sample data lives in `src/data/samples/`.

Current samples:

- `city-recommendation.sample.ts`
- `score-band-university.sample.ts`
- `state-grid-university.sample.ts`
- `professional-ranking.sample.ts`
- `admission-knowledge.sample.ts`

Video-level private-domain conversion should use the optional `conversion` object:

- `keyword`
- `privateAction`
- `softwareEntry`
- optional `replyText`
- `sourceNeeded`

For City Recommendation videos, each city item should include:

- `name`
- `subtitle`
- `score`
- `tags`
- `bullets`
- `risk`
- `fitFor`
- `keyPoint`

For University Review and School Spotlight videos, each school item should include:

- `name`
- `city`
- `tags`
- `bullets`
- `aceMajors`
- `employment`
- `fitFor`
- `keyPoint`
- optional `scoreBand`

Use `durationSeconds` when the narration needs a specific item length. Use `holdSeconds` when the final visual state should stay on screen longer for voiceover alignment.

Run `npm.cmd run validate:data` before previewing or rendering on this Windows workspace.
