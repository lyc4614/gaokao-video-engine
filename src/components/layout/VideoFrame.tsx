import type { PropsWithChildren } from "react";
import type { FrameLayout } from "../../utils/canvas";

interface VideoFrameProps extends PropsWithChildren {
  layout: FrameLayout;
}

export const VideoFrame = ({ children }: VideoFrameProps) => {
  return <>{children}</>;
};
