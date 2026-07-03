import { admissionKnowledgeSample } from "./samples/admission-knowledge.sample";
import { cityRecommendationSample } from "./samples/city-recommendation.sample";
import { narrationVisualSample } from "./samples/narration-visual.sample";
import { professionalRankingSample } from "./samples/professional-ranking.sample";
import { scoreBandUniversitySample } from "./samples/score-band-university.sample";
import { stateGridUniversitySample } from "./samples/state-grid-university.sample";

export {
  admissionKnowledgeSample,
  cityRecommendationSample,
  narrationVisualSample,
  professionalRankingSample,
  scoreBandUniversitySample,
  stateGridUniversitySample
};

export const allVideoSamples = [
  cityRecommendationSample,
  scoreBandUniversitySample,
  stateGridUniversitySample,
  professionalRankingSample,
  admissionKnowledgeSample,
  narrationVisualSample
] as const;
