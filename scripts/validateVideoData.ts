import { cityRecommendationSample } from "../src/data";
import { validateVideoData } from "../src/schema/validation";

const result = validateVideoData(cityRecommendationSample);

if (!result.ok) {
  console.error("Video data validation failed:");
  result.errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

if (result.warnings.length > 0) {
  console.warn("Video data validation warnings:");
  result.warnings.forEach((warning) => console.warn(`- ${warning}`));
}

console.log("Video data validation passed.");
