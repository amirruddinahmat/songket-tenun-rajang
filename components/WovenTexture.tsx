import { useId } from "react";
import type { WeavePattern } from "@/data/products";
import { BORDER, WEAVES, type WeaveTile } from "@/lib/weave";

interface Props {
  pattern: WeavePattern;
  ground: string;
  thread: string;
  view?: "drape" | "macro";
  /** Show the other face: the metal becomes the ground and the ground draws the motif */
  reverse?: boolean;
  /** Threads across the picture: fewer = closer */
  span?: number;
  className?: string;
}

export function Tile({
  id,
  tile,
  x = 0,
  y,
  fill,
  scale = 1,
}: {
  id: string;
  tile: WeaveTile;
  x?: number;
  y: number;
  fill: string;
  scale?: number;
}) {
  return (
    <pattern id={id} width={tile.w} height={tile.h} x={x} y={y} patternUnits="userSpaceOnUse" patternTransform={`scale(${scale})`}>
      <path d={tile.even} fill={fill} />
      <path d={tile.odd} fill={fill} opacity={0.8} />
    </pattern>
  );
}

/** Woven stand-in for photography. Decorative: label it from the parent. */
export function WovenTexture({ pattern, ground, thread, view = "drape", reverse = false, span, className }: Props) {
  const id = useId();
  const close = view === "macro";
  const width = span ?? (close ? 34 : 120);
  const height = width * 1.25;
  const base = reverse ? thread : ground;
  const motif = reverse ? ground : thread;
  const footY = height - BORDER.h;
  const weave = WEAVES[pattern];
  // whole threads only, so the macro strand overlay stays on the grid
  const originX = close ? Math.round(width / 2) - weave.focus[0] : 0;
  const originY = close ? Math.round(height / 2) - weave.focus[1] : footY - weave.foot;
  const box = { width, height };

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio={close ? "xMidYMid slice" : "xMidYMax slice"}
      className={className}
    >
      <defs>
        <Tile id={`${id}m`} tile={weave} x={originX} y={originY} fill={motif} />
        {close ? (
          <pattern id={`${id}w`} width="1" height="1" patternUnits="userSpaceOnUse">
            <rect width="1" height=".22" fill="#fff" opacity=".2" />
            <rect y=".78" width="1" height=".22" fill="#000" opacity=".32" />
            <rect width=".14" height="1" fill="#000" opacity=".2" />
          </pattern>
        ) : (
          <>
            <Tile id={`${id}b`} tile={BORDER} y={footY} fill={motif} />
            <linearGradient id={`${id}f`} x2="1" y2=".08">
              <stop offset="0" stopColor="#000" stopOpacity=".26" />
              <stop offset=".13" stopColor="#fff" stopOpacity=".07" />
              <stop offset=".3" stopColor="#000" stopOpacity=".2" />
              <stop offset=".44" stopColor="#fff" stopOpacity=".1" />
              <stop offset=".62" stopColor="#000" stopOpacity=".06" />
              <stop offset=".7" stopColor="#000" stopOpacity=".24" />
              <stop offset=".84" stopColor="#fff" stopOpacity=".08" />
              <stop offset="1" stopColor="#000" stopOpacity=".2" />
            </linearGradient>
          </>
        )}
      </defs>
      <rect {...box} fill={base} />
      <rect {...box} fill={`url(#${id}m)`} />
      {close ? (
        <rect {...box} fill={`url(#${id}w)`} />
      ) : (
        <>
          <rect y={footY} width={width} height={BORDER.h} fill={base} />
          <rect y={footY} width={width} height={BORDER.h} fill={`url(#${id}b)`} />
          <rect {...box} fill={`url(#${id}f)`} />
        </>
      )}
    </svg>
  );
}
