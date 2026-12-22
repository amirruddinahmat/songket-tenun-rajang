import { WovenTexture } from "./WovenTexture";

/** Hero picture: one cloth, its corner turned back to show the finished reverse. */
export function FoldedCloth({ className = "" }: { className?: string }) {
  const cloth = {
    pattern: "bunga-tabur",
    ground: "#43171F",
    thread: "#C9A562",
    span: 150,
    className: "size-full",
  } as const;
  return (
    <div
      role="img"
      aria-label="Maroon songket scattered with gold blossoms, one corner turned back to show a gold reverse with maroon blossoms"
      className={`@container ${className}`}
    >
      <div className="fold relative size-full">
        <div className="fold-front absolute inset-0">
          <WovenTexture {...cloth} />
        </div>
        <div className="fold-flap absolute inset-0">
          <div className="fold-reverse size-full">
            <WovenTexture {...cloth} view="reverse" />
          </div>
        </div>
      </div>
    </div>
  );
}
