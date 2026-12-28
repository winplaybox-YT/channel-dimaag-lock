import React from "react";
import { Composition, registerRoot } from "remotion";
import { MASTER_VIDEO } from "@winplaybox/video-core/core";
import { CodeLockComposition, codeLockDuration, codeLockForDay, type CodeLock } from "@winplaybox/style-neon-arcade";

const Root: React.FC = () => (
  <Composition
    id="CodeLock"
    component={CodeLockComposition}
    width={MASTER_VIDEO.width}
    height={MASTER_VIDEO.height}
    fps={MASTER_VIDEO.fps}
    durationInFrames={codeLockDuration(codeLockForDay(1))}
    defaultProps={codeLockForDay(1)}
    calculateMetadata={({ props }) => ({ durationInFrames: codeLockDuration(props as CodeLock) })}
  />
);
registerRoot(Root);
