import { cityRecommendationSample, scoreBandUniversitySample, stateGridUniversitySample } from "../src/data";
import { validateVideoData } from "../src/schema/validation";

const samples = [cityRecommendationSample, scoreBandUniversitySample, stateGridUniversitySample];
const results = samples.map((sample) => ({
  id: sample.metadata.id,
  result: validateVideoData(sample)
}));

const failedResults = results.filter(({ result }) => !result.ok);

if (failedResults.length > 0) {
  console.error("Video data validation failed:");
  failedResults.forEach(({ id, result }) => {
    result.errors.forEach((error) => console.error(`- [${id}] ${error}`));
  });
  process.exit(1);
}

const warnings = results.flatMap(({ id, result }) =>
  result.warnings.map((warning) => `[${id}] ${warning}`)
);

if (warnings.length > 0) {
  console.warn("Video data validation warnings:");
  warnings.forEach((warning) => console.warn(`- ${warning}`));
}

console.log("Video data validation passed.");
