import type { BaseItem, VideoSchema } from "../schema/videoSchema";
import { normalizeVideoData } from "../schema/validation";

export interface TimelineRules {
  fps: number;
  introDurationSeconds: number;
  itemBaseDurationSeconds: number;
  bulletDurationSeconds: number;
  keyPointDurationSeconds: number;
  sectionTransitionSeconds: number;
  outroDurationSeconds: number;
}

export interface TimelineRuleInput extends Partial<TimelineRules> {
  fps?: number;
}

export interface TimelineBeat {
  id: string;
  startFrame: number;
  endFrame: number;
}

export interface ComputedTimelineItem {
  itemId: string;
  startFrame: number;
  contentEndFrame: number;
  endFrame: number;
  beats: {
    tags: TimelineBeat[];
    bullets: TimelineBeat[];
    keyPoint: TimelineBeat;
  };
}

export interface ComputedTimelineSection {
  sectionId: string;
  startFrame: number;
  endFrame: number;
  items: ComputedTimelineItem[];
}

export interface ComputedTimeline {
  fps: number;
  totalFrames: number;
  sections: ComputedTimelineSection[];
}

export interface ActiveTimelineState {
  activeSectionIndex: number;
  activeItemIndex: number;
  itemProgress: number;
}

const defaultRules: TimelineRules = {
  fps: 30,
  introDurationSeconds: 1.5,
  itemBaseDurationSeconds: 6,
  bulletDurationSeconds: 0.6,
  keyPointDurationSeconds: 1,
  sectionTransitionSeconds: 0.5,
  outroDurationSeconds: 1
};

export const resolveTimelineRules = (
  input?: TimelineRuleInput,
  video?: VideoSchema
): TimelineRules => ({
  ...defaultRules,
  ...video?.timelineConfig,
  ...input
});

export const secondsToFrames = (seconds: number, fps: number): number => {
  if (seconds <= 0) {
    return 0;
  }

  return Math.max(1, Math.ceil(seconds * fps));
};

export const calculateItemDurationSeconds = (
  item: Pick<BaseItem, "bullets" | "keyPoint" | "durationSeconds" | "holdSeconds" | "voiceover">,
  rules: TimelineRules
): number => {
  const contentDurationSeconds = item.voiceover?.durationSeconds
    ? item.voiceover.durationSeconds
    : item.durationSeconds ??
      rules.itemBaseDurationSeconds +
        item.bullets.length * rules.bulletDurationSeconds +
        (item.keyPoint ? rules.keyPointDurationSeconds : 0);

  return contentDurationSeconds + (item.holdSeconds ?? 0);
};

const calculateItemContentDurationSeconds = (
  item: Pick<BaseItem, "bullets" | "keyPoint" | "durationSeconds" | "voiceover">,
  rules: TimelineRules
): number => {
  if (item.voiceover?.durationSeconds) {
    return item.voiceover.durationSeconds;
  }
  if (item.durationSeconds) {
    return item.durationSeconds;
  }
  return (
    rules.itemBaseDurationSeconds +
      item.bullets.length * rules.bulletDurationSeconds +
      (item.keyPoint ? rules.keyPointDurationSeconds : 0)
  );
};

export const buildTimeline = (rawVideo: unknown, input?: TimelineRuleInput): ComputedTimeline => {
  const video = normalizeVideoData(rawVideo);
  const rules = resolveTimelineRules(input, video);
  let cursor = secondsToFrames(rules.introDurationSeconds, rules.fps);
  const transitionFrames = secondsToFrames(rules.sectionTransitionSeconds, rules.fps);
  const sections: ComputedTimelineSection[] = [];

  video.sections.forEach((section) => {
    const sectionStart = cursor;
    const items: ComputedTimelineItem[] = [];

    section.items.forEach((item) => {
      const itemStart = cursor;
      const contentDurationFrames = secondsToFrames(calculateItemContentDurationSeconds(item, rules), rules.fps);
      const itemDurationFrames = secondsToFrames(calculateItemDurationSeconds(item, rules), rules.fps);
      const contentEnd = itemStart + contentDurationFrames;
      const itemEnd = itemStart + itemDurationFrames;
      const beatStep = Math.max(6, Math.floor(contentDurationFrames / 7));

      items.push({
        itemId: item.id,
        startFrame: itemStart,
        contentEndFrame: contentEnd,
        endFrame: itemEnd,
        beats: {
          tags: item.tags.map((tag, index) => ({
            id: tag,
            startFrame: itemStart + 8 + index * 5,
            endFrame: contentEnd
          })),
          bullets: item.bullets.map((bullet, index) => ({
            id: bullet,
            startFrame: itemStart + beatStep * (index + 2),
            endFrame: contentEnd
          })),
          keyPoint: {
            id: item.keyPoint,
            startFrame: Math.max(
              itemStart,
              contentEnd - secondsToFrames(rules.keyPointDurationSeconds, rules.fps)
            ),
            endFrame: contentEnd
          }
        }
      });

      cursor = itemEnd;
    });

    const sectionEnd = cursor;
    sections.push({
      sectionId: section.id,
      startFrame: sectionStart,
      endFrame: sectionEnd,
      items
    });
    cursor += transitionFrames;
  });

  const totalFrames = cursor + secondsToFrames(rules.outroDurationSeconds, rules.fps);
  return { fps: rules.fps, totalFrames, sections };
};

export const getActiveTimelineState = (
  timeline: ComputedTimeline,
  frame: number
): ActiveTimelineState => {
  const containingSectionIndex = timeline.sections.findIndex(
    (section) => frame >= section.startFrame && frame < section.endFrame
  );

  const upcomingSectionIndex = timeline.sections.findIndex((section) => frame < section.startFrame);
  const activeSectionIndex =
    containingSectionIndex >= 0
      ? containingSectionIndex
      : upcomingSectionIndex >= 0
        ? upcomingSectionIndex
        : Math.max(0, timeline.sections.length - 1);

  const section = timeline.sections[activeSectionIndex];
  const containingItemIndex = section.items.findIndex(
    (item) => frame >= item.startFrame && frame < item.endFrame
  );

  const upcomingItemIndex = section.items.findIndex((item) => frame < item.startFrame);
  const activeItemIndex =
    containingItemIndex >= 0
      ? containingItemIndex
      : upcomingItemIndex >= 0
        ? upcomingItemIndex
        : Math.max(0, section.items.length - 1);

  const item = section.items[activeItemIndex];
  const itemProgress =
    item.endFrame === item.startFrame
      ? 1
      : Math.min(1, Math.max(0, (frame - item.startFrame) / (item.endFrame - item.startFrame)));

  return { activeSectionIndex, activeItemIndex, itemProgress };
};

export const getBeatProgress = (frame: number, beat: TimelineBeat): number => {
  if (frame <= beat.startFrame) {
    return 0;
  }
  if (frame >= beat.endFrame) {
    return 1;
  }
  return (frame - beat.startFrame) / (beat.endFrame - beat.startFrame);
};
