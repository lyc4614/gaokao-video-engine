import { videoSchema, type VideoSchema } from "./videoSchema";
import { warnIfTextTooLong, type TextLengthCheck } from "../utils/text";

export interface ValidationResult {
  ok: boolean;
  video?: VideoSchema;
  errors: string[];
  warnings: string[];
}

export const validateVideoData = (input: unknown): ValidationResult => {
  const parsed = videoSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      errors: parsed.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`),
      warnings: []
    };
  }

  return {
    ok: true,
    video: parsed.data,
    errors: [],
    warnings: collectTextWarnings(parsed.data)
  };
};

const collectTextWarnings = (video: VideoSchema): string[] => {
  const checks: TextLengthCheck[] = [
    { path: "metadata.title", value: video.metadata.title, maxLength: 36 }
  ];

  video.sections.forEach((section, sectionIndex) => {
    checks.push({
      path: `sections[${sectionIndex}].title`,
      value: section.title,
      maxLength: 32
    });

    section.items.forEach((item, itemIndex) => {
      const itemPath = `sections[${sectionIndex}].items[${itemIndex}]`;
      if ("name" in item && item.name) {
        checks.push({ path: `${itemPath}.name`, value: item.name, maxLength: 12 });
      }
      if (item.subtitle) {
        checks.push({ path: `${itemPath}.subtitle`, value: item.subtitle, maxLength: 32 });
      }
      checks.push({ path: `${itemPath}.keyPoint`, value: item.keyPoint, maxLength: 48 });
      item.bullets.forEach((bullet, bulletIndex) => {
        checks.push({
          path: `${itemPath}.bullets[${bulletIndex}]`,
          value: bullet,
          maxLength: 28
        });
      });
    });
  });

  return warnIfTextTooLong(checks);
};
