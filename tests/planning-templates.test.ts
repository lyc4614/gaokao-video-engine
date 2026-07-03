import { describe, expect, it } from "vitest";
import { admissionKnowledgeSample, narrationVisualSample, professionalRankingSample } from "../src/data";
import { videoSchema } from "../src/schema/videoSchema";
import { getVideoCompositionMetadata } from "../src/utils/composition";

describe("planning video templates", () => {
  it("validates the professional ranking sample", () => {
    const result = videoSchema.safeParse(professionalRankingSample);

    expect(result.success).toBe(true);
    expect(getVideoCompositionMetadata(professionalRankingSample).id).toBe("ProfessionalRanking");
  });

  it("validates the admission knowledge sample", () => {
    const result = videoSchema.safeParse(admissionKnowledgeSample);

    expect(result.success).toBe(true);
    expect(getVideoCompositionMetadata(admissionKnowledgeSample).id).toBe("AdmissionKnowledge");
  });

  it("validates the narration visual sample", () => {
    const result = videoSchema.safeParse(narrationVisualSample);

    expect(result.success).toBe(true);
    expect(getVideoCompositionMetadata(narrationVisualSample).id).toBe("NarrationVisual");
  });
});
