import type { ComponentProps } from "react";
import { WovenTexture } from "./WovenTexture";

/** A cloth with its lower corner turned back to show the reverse face. Decorative: label it from the parent. */
export function FoldedCloth({
  fold,
  animate = false,
  className = "",
  ...cloth
}: Omit<ComponentProps<typeof WovenTexture>, "reverse"> & {
  /** Size of the turned corner as a percentage of the width */
  fold: number;
  animate?: boolean;
}) {
  return (
    <div className={`@container ${className}`}>
      <div className={`fold size-full ${animate ? "fold-animate" : ""}`} style={{ "--fold": `${fold}cqw` } as React.CSSProperties}>
        <div className="fold-front absolute inset-0">
          <WovenTexture {...cloth} className="size-full" />
        </div>
        <div className="fold-flap absolute inset-0">
          <div className="fold-reverse size-full">
            <WovenTexture {...cloth} reverse className="size-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
