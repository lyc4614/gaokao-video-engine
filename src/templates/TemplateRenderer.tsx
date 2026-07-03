import type { VideoSchema } from "../schema/videoSchema";
import type { ComputedTimeline } from "../utils/timeline";
import { AdmissionKnowledgeTemplate } from "./AdmissionKnowledgeTemplate";
import { CityRecommendationTemplate } from "./CityRecommendationTemplate";
import { NarrationVisualTemplate } from "./NarrationVisualTemplate";
import { ProfessionalRankingTemplate } from "./ProfessionalRankingTemplate";
import { SchoolSpotlightTemplate } from "./SchoolSpotlightTemplate";
import { UniversityReviewTemplate } from "./UniversityReviewTemplate";

interface TemplateRendererProps {
  video: VideoSchema;
  timeline: ComputedTimeline;
}

export const TemplateRenderer = ({ video, timeline }: TemplateRendererProps) => {
  if (video.templateType === "city-recommendation") {
    return <CityRecommendationTemplate video={video} timeline={timeline} />;
  }

  if (video.templateType === "university-review") {
    return <UniversityReviewTemplate video={video} timeline={timeline} />;
  }

  if (video.templateType === "school-spotlight") {
    return <SchoolSpotlightTemplate video={video} timeline={timeline} />;
  }

  if (video.templateType === "professional-ranking") {
    return <ProfessionalRankingTemplate video={video} timeline={timeline} />;
  }

  if (video.templateType === "admission-knowledge") {
    return <AdmissionKnowledgeTemplate video={video} timeline={timeline} />;
  }

  if (video.templateType === "narration-visual") {
    return <NarrationVisualTemplate video={video} timeline={timeline} />;
  }

  return null;
};
