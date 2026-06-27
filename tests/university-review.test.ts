import { describe, expect, test } from "vitest";
import { universityReviewVideoSchema } from "../src/schema/videoSchema";
import { scoreBandUniversitySample } from "../src/data/samples/score-band-university.sample";

describe("score band university sample", () => {
  test("preserves the five score bands and the schools cited in the source script", () => {
    const video = universityReviewVideoSchema.parse(scoreBandUniversitySample);

    expect(video.sections).toHaveLength(5);
    expect(video.sections.map((section) => section.label)).toEqual([
      "本科线",
      "495-555",
      "560-610",
      "610-660",
      "660+"
    ]);

    const schoolNames = video.sections.flatMap((section) => section.items.map((item) => item.name));
    expect(schoolNames).toContain("广州软件学院");
    expect(schoolNames).toContain("广东工业大学");
    expect(schoolNames).toContain("北京邮电大学");
    expect(schoolNames).toContain("哈尔滨工业大学（深圳）");
  });
});
