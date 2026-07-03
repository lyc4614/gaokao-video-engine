import { z } from "zod";

export const canvasPresetSchema = z.enum(["vertical", "horizontal", "square", "classic"]);
export type CanvasPresetName = z.infer<typeof canvasPresetSchema>;

export const canvasSchema = z.object({
  preset: canvasPresetSchema.default("horizontal"),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
  safeArea: z.number().int().nonnegative().optional()
});
export type CanvasSchema = z.infer<typeof canvasSchema>;

export const metadataSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(36),
  subtitle: z.string().max(36).optional(),
  author: z.string().min(1),
  version: z.string().min(1),
  createdAt: z.string().optional(),
  source: z.string().optional()
});
export type VideoMetadata = z.infer<typeof metadataSchema>;

export const conversionSchema = z.object({
  keyword: z.string().min(1).max(16),
  privateAction: z.string().min(1).max(48),
  softwareEntry: z.string().min(1).max(48),
  replyText: z.string().max(180).optional(),
  sourceNeeded: z.boolean().default(false)
});
export type VideoConversion = z.infer<typeof conversionSchema>;

export const baseItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(24).optional(),
  title: z.string().min(1).max(30).optional(),
  subtitle: z.string().max(32).optional(),
  tags: z.array(z.string().min(1).max(8)).max(6).default([]),
  bullets: z.array(z.string().min(1).max(36)).max(5).default([]),
  keyPoint: z.string().min(1).max(60),
  durationSeconds: z.number().positive().optional(),
  holdSeconds: z.number().nonnegative().max(20).optional(),
  voiceover: z
    .object({
      text: z.string().optional(),
      audioSrc: z.string().optional(),
      durationSeconds: z.number().positive().optional()
    })
    .optional()
});
export type BaseItem = z.infer<typeof baseItemSchema>;

export const baseSectionSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1).max(12),
  title: z.string().min(1).max(32),
  description: z.string().max(48).optional(),
  keyPoint: z.string().max(60).optional()
});
export type BaseSection = z.infer<typeof baseSectionSchema>;

export const timelineConfigSchema = z
  .object({
    fps: z.number().int().positive().default(30),
    introDurationSeconds: z.number().positive().default(1.5),
    itemBaseDurationSeconds: z.number().positive().default(6),
    bulletDurationSeconds: z.number().nonnegative().default(0.6),
    keyPointDurationSeconds: z.number().nonnegative().default(1),
    sectionTransitionSeconds: z.number().nonnegative().default(0.5),
    outroDurationSeconds: z.number().nonnegative().default(1)
  })
  .partial()
  .optional();
export type TimelineConfigInput = z.infer<typeof timelineConfigSchema>;

export const professionalRankingItemSchema = baseItemSchema.extend({
  name: z.string().min(1).max(24),
  careerPaths: z.array(z.string().max(12)).optional(),
  riskLevel: z.string().max(12).optional(),
  recommendation: z.string().max(24).optional()
});

export const professionalRankingSectionSchema = baseSectionSchema.extend({
  level: z.string().min(1).max(4),
  levelName: z.string().min(1).max(12),
  items: z.array(professionalRankingItemSchema).min(1)
});

export const cityRecommendationItemSchema = baseItemSchema.extend({
  name: z.string().min(1).max(12),
  subtitle: z.string().min(1).max(32),
  score: z.string().min(1).max(8),
  risk: z.string().min(1).max(36),
  fitFor: z.string().min(1).max(60),
  advantages: z.array(z.string().max(18)).optional()
});
export type CityRecommendationItem = z.infer<typeof cityRecommendationItemSchema>;

export const cityRecommendationSectionSchema = baseSectionSchema.extend({
  group: z.string().min(1).max(16),
  items: z.array(cityRecommendationItemSchema).min(1)
});
export type CityRecommendationSection = z.infer<typeof cityRecommendationSectionSchema>;

export const universityReviewItemSchema = baseItemSchema.extend({
  name: z.string().min(1).max(24),
  city: z.string().min(1).max(12),
  aceMajors: z.array(z.string().min(1).max(12)).min(1).max(5),
  employment: z.array(z.string().min(1).max(12)).min(1).max(5),
  fitFor: z.string().min(1).max(60),
  scoreBand: z.string().max(20).optional()
});
export type UniversityReviewItem = z.infer<typeof universityReviewItemSchema>;

export const universityReviewSectionSchema = baseSectionSchema.extend({
  region: z.string().min(1).max(16),
  items: z.array(universityReviewItemSchema).min(1)
});
export type UniversityReviewSection = z.infer<typeof universityReviewSectionSchema>;

export const admissionKnowledgeItemSchema = baseItemSchema.extend({
  title: z.string().min(1).max(30),
  criteria: z.array(z.string().min(1).max(18)).min(1).max(5),
  examples: z.array(z.string().max(24)).optional(),
  pitfalls: z.array(z.string().max(24)).optional()
});

export const admissionKnowledgeSectionSchema = baseSectionSchema.extend({
  step: z.string().min(1).max(12),
  items: z.array(admissionKnowledgeItemSchema).min(1)
});

export const narrationVisualTypeSchema = z.enum([
  "dot",
  "bar-chart",
  "pill",
  "keyword",
  "comparison"
]);

export const narrationVisualItemSchema = baseItemSchema.extend({
  title: z.string().min(1).max(24).optional(),
  narration: z.string().min(1).max(72),
  keywords: z.array(z.string().min(1).max(12)).max(4).default([]),
  visualType: narrationVisualTypeSchema.default("keyword"),
  emphasis: z.enum(["neutral", "warning", "positive", "critical"]).default("neutral")
});
export type NarrationVisualItem = z.infer<typeof narrationVisualItemSchema>;

export const narrationVisualSectionSchema = baseSectionSchema.extend({
  sceneGroup: z.string().min(1).max(12).optional(),
  items: z.array(narrationVisualItemSchema).min(1)
});
export type NarrationVisualSection = z.infer<typeof narrationVisualSectionSchema>;

const baseVideoSchema = z.object({
  metadata: metadataSchema,
  canvas: canvasSchema
    .default({ preset: "horizontal" })
    .refine((canvas) => canvas.preset === "horizontal", {
      message: "Current templates support only horizontal canvas preset."
    }),
  theme: z.string().optional(),
  conversion: conversionSchema.optional(),
  timelineConfig: timelineConfigSchema
});
export type BaseVideoSchema = z.infer<typeof baseVideoSchema>;

export const professionalRankingVideoSchema = baseVideoSchema.extend({
  templateType: z.literal("professional-ranking"),
  sections: z.array(professionalRankingSectionSchema).min(1)
});
export type ProfessionalRankingVideo = z.infer<typeof professionalRankingVideoSchema>;

export const cityRecommendationVideoSchema = baseVideoSchema.extend({
  templateType: z.literal("city-recommendation"),
  dimensions: z.array(z.string().max(12)).optional(),
  sections: z.array(cityRecommendationSectionSchema).min(1)
});
export type CityRecommendationVideo = z.infer<typeof cityRecommendationVideoSchema>;

export const universityReviewVideoSchema = baseVideoSchema.extend({
  templateType: z.literal("university-review"),
  sections: z.array(universityReviewSectionSchema).min(1)
});
export type UniversityReviewVideo = z.infer<typeof universityReviewVideoSchema>;

export const schoolSpotlightVideoSchema = baseVideoSchema.extend({
  templateType: z.literal("school-spotlight"),
  sections: z.array(universityReviewSectionSchema).min(1)
});
export type SchoolSpotlightVideo = z.infer<typeof schoolSpotlightVideoSchema>;

export const admissionKnowledgeVideoSchema = baseVideoSchema.extend({
  templateType: z.literal("admission-knowledge"),
  sections: z.array(admissionKnowledgeSectionSchema).min(1)
});
export type AdmissionKnowledgeVideo = z.infer<typeof admissionKnowledgeVideoSchema>;

export const narrationVisualVideoSchema = baseVideoSchema.extend({
  templateType: z.literal("narration-visual"),
  visualStyle: z.enum(["minimal-dark", "chalkboard"]).default("minimal-dark"),
  sections: z.array(narrationVisualSectionSchema).min(1)
});
export type NarrationVisualVideo = z.infer<typeof narrationVisualVideoSchema>;

export const videoSchema = z.discriminatedUnion("templateType", [
  professionalRankingVideoSchema,
  cityRecommendationVideoSchema,
  universityReviewVideoSchema,
  schoolSpotlightVideoSchema,
  admissionKnowledgeVideoSchema,
  narrationVisualVideoSchema
]);
export type VideoSchema = z.infer<typeof videoSchema>;
