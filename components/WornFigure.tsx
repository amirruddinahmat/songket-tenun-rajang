import { useId, type ReactNode } from "react";
import type { Product, SilhouetteId, ThreadOption } from "@/data/products";
import { BORDER, WEAVES } from "@/lib/weave";
import { Tile } from "./WovenTexture";

interface Props {
  product: Product;
  thread: ThreadOption;
  silhouette: SilhouetteId;
  /** Any CSS hex: the fabric of the outfit behind the songket */
  attire: string;
  className?: string;
}

/** Threads are drawn slightly larger than life so motifs stay legible at figure scale */
const SCALE = 0.92;
const SKIN = "#A9805F";
const MIRROR = "translate(400 0) scale(-1 1)";

/**
 * Faceless, cropped figure. Everything is layered back to front: outfit pieces take the
 * attire colour, songket pieces take the product's own weave, and neutral shading sits on
 * top of both so that any colour keeps its folds.
 */
export function WornFigure({ product, thread, silhouette, attire, className }: Props) {
  const id = useId();
  const ref = (name: string) => `url(#${id}${name})`;
  const { pattern, ground } = product.placeholder;
  const wearsSelendang = product.category === "Selendang" || product.category === "Bridal & Bespoke";
  const wearsKain = product.category !== "Selendang";

  /** A piece of plain outfit fabric */
  const fabric = (d: string, shade = "body") => (
    <>
      <path d={d} fill={attire} style={{ transition: "fill 500ms var(--ease-atelier)" }} />
      <path d={d} fill={ref(shade)} stroke="#1A1816" strokeOpacity=".22" strokeWidth=".6" />
    </>
  );

  /** A piece of songket, with its border band sitting on the hem */
  const songket = (name: string, d: string, hem: number, folds: ReactNode) => {
    const band = BORDER.h * SCALE;
    return (
      <>
        <clipPath id={`${id}${name}`}>
          <path d={d} />
        </clipPath>
        <g clipPath={ref(name)}>
          <rect width="400" height="500" fill={ground} />
          <rect width="400" height="500" fill={ref("weave")} />
          <g transform={`translate(0 ${hem - band})`}>
            <rect width="400" height={band} fill={ground} />
            <rect width="400" height={band} fill={ref("border")} />
          </g>
          {folds}
        </g>
        <path d={d} fill={ref("cloth")} stroke="#1A1816" strokeOpacity=".3" strokeWidth=".6" />
      </>
    );
  };

  const fold = (d: string, width = 5) => (
    <>
      <path d={d} fill="none" stroke="#000" strokeOpacity=".2" strokeWidth={width} filter={ref("soft")} />
      <path d={d} fill="none" stroke="#fff" strokeOpacity=".13" strokeWidth={width * 0.6} transform={`translate(${width} 0)`} filter={ref("soft")} />
    </>
  );

  const crease = (d: string) => <path d={d} fill="none" stroke="#1A1816" strokeOpacity=".35" strokeWidth=".8" strokeLinecap="round" />;

  const neck = (
    <g mask={ref("fade")}>
      <path d="M180 -2 C182 14 182 26 180 38 C177 50 172 54 166 60 L168 90 L200 142 L232 90 L234 60 C228 54 223 50 220 38 C218 26 218 14 220 -2Z" fill={SKIN} />
      <path d="M180 -2 C182 14 182 26 180 38 C177 50 172 54 166 60 L168 90 L200 142 L232 90 L234 60 C228 54 223 50 220 38 C218 26 218 14 220 -2Z" fill={ref("skin")} />
      <path d="M186 72 Q194 77 198 86 M214 72 Q206 77 202 86" fill="none" stroke="#5d3f2a" strokeOpacity=".4" strokeWidth="1.2" strokeLinecap="round" />
    </g>
  );

  const man = () => {
    const sleeve = "M130 74 C110 82 102 116 96 162 C91 204 87 230 92 250 C99 274 122 288 148 296 L156 230 L148 140Z";
    const torso =
      "M172 50 C156 62 136 68 122 80 C126 132 134 184 130 232 C128 264 122 288 118 312 C168 324 232 324 282 312 C278 288 272 264 270 232 C266 184 274 132 278 80 C264 68 244 62 228 50 C226 68 215 79 200 79 C185 79 174 68 172 50Z";
    const sampin = "M122 296 L278 296 C290 340 290 384 284 428 C250 437 150 437 116 428 C110 384 110 340 122 296Z";
    return (
      <>
        {fabric("M126 412 L201 412 L195 502 L134 502Z", "limb")}
        {fabric("M199 412 L274 412 L266 502 L205 502Z", "limb")}
        <clipPath id={`${id}legs`}>
          <path d="M126 412 L274 412 L266 502 L134 502Z" />
        </clipPath>
        <g clipPath={ref("legs")}>
          <path d="M110 405 L290 405 L290 438 C250 447 150 447 110 438Z" fill="#000" opacity=".3" filter={ref("soft")} />
        </g>
        {songket(
          "sampin",
          sampin,
          434,
          <>
            {fold("M150 300 C142 350 144 390 140 440", 7)}
            {fold("M182 300 C180 350 176 390 178 440", 5)}
            {/* the overlapping front edge of the wrap */}
            <path d="M214 290 C226 340 236 390 238 440 L300 440 L300 290Z" fill="#000" opacity=".12" />
            <path d="M214 290 C226 340 236 390 238 440" fill="none" stroke="#000" strokeOpacity=".5" strokeWidth="1.2" />
            {fold("M246 300 C254 350 260 390 262 440", 6)}
            <path d="M112 300 L288 300 L288 324 C232 336 168 336 112 324Z" fill="#000" opacity=".4" filter={ref("soft")} />
          </>,
        )}
        {neck}
        {fabric(sleeve, "limb")}
        <g transform={MIRROR}>{fabric(sleeve, "limb")}</g>
        {fabric(torso)}
        {fold("M150 118 C160 170 152 230 146 306", 7)}
        {fold("M248 128 C240 180 250 240 252 310", 6)}
        {fold("M182 190 C178 230 184 270 180 314", 4)}
        {crease("M122 80 C130 112 134 150 133 196")}
        {crease("M278 80 C270 112 266 150 267 196")}
        {/* collarless neckline, slit and single stud */}
        {crease("M167 54 C170 74 183 85 200 85 C217 85 230 74 233 54")}
        {crease("M200 85 L200 128")}
        <circle cx="200" cy="89" r="2.6" fill={thread.hex} stroke="#1A1816" strokeOpacity=".5" strokeWidth=".5" />
      </>
    );
  };

  const selendang = () =>
    songket(
      "selendang",
      "M226 56 C240 58 262 66 274 78 C282 150 284 260 280 372 C260 378 238 378 218 372 C226 270 228 160 214 84 C216 74 220 64 226 56Z",
      376,
      <>
        {fold("M238 62 C250 150 248 270 238 378", 5)}
        {fold("M256 70 C266 160 266 280 260 378", 5)}
      </>,
    );

  /** shade: how far down the baju ends, so its shadow falls on the kain */
  const kain = (shade: number, pleats: ReactNode) => {
    const d = "M140 210 L260 210 C274 320 270 410 262 484 C230 492 170 492 138 484 C130 410 126 320 136 250Z";
    const layers = (
      <>
        {pleats}
        <path d={`M110 200 L290 200 L290 ${shade} C240 ${shade + 12} 160 ${shade + 12} 110 ${shade}Z`} fill="#000" opacity=".36" filter={ref("soft")} />
      </>
    );
    return (
      <>
        <ellipse cx="200" cy="486" rx="84" ry="7" fill="#000" opacity=".28" filter={ref("soft")} />
        {wearsKain ? (
          songket("kain", d, 488, layers)
        ) : (
          <>
            {fabric(d, "limb")}
            <clipPath id={`${id}kain`}>
              <path d={d} />
            </clipPath>
            <g clipPath={ref("kain")}>{layers}</g>
          </>
        )}
      </>
    );
  };

  const woman = (kebaya: boolean) => {
    const sleeve = kebaya
      ? "M142 76 C126 84 120 118 115 162 C111 196 108 216 113 232 C120 250 138 260 156 266 L164 214 L156 140Z"
      : "M142 76 C122 84 114 120 107 168 C101 210 96 236 101 254 C109 275 130 286 152 292 L162 230 L156 140Z";
    return (
      <>
        {kain(
          kebaya ? 304 : 352,
          kebaya ? (
            // lipat batik: flat pleats stacked at the front
            [176, 185, 194, 203].map((x) => (
              <g key={x}>
                <path d={`M${x} 215 L${x - 3} 492 L${x + 5} 492 L${x + 8} 215Z`} fill="#000" opacity=".14" />
                <path d={`M${x} 215 L${x - 3} 492`} stroke="#000" strokeOpacity=".45" strokeWidth=".9" />
              </g>
            ))
          ) : (
            // ombak mengalun: rippling pleats gathered to one side
            [0, 1, 2, 3, 4].map((i) => (
              <g key={i}>{fold(`M${150 + i * 11} 330 C${142 + i * 12} 380 ${158 + i * 12} 420 ${143 + i * 14} 492`, 4)}</g>
            ))
          ),
        )}
        {neck}
        {fabric(sleeve, "limb")}
        <g transform={MIRROR}>{fabric(sleeve, "limb")}</g>
        {kebaya ? (
          <>
            {fabric(
              "M174 52 C162 62 148 68 136 80 C142 118 152 152 156 184 C156 214 140 246 132 284 C152 292 174 298 190 310 C196 280 199 250 200 224 C201 250 204 280 210 310 C226 298 248 292 268 284 C260 246 244 214 244 184 C248 152 258 118 264 80 C252 68 238 62 226 52 C222 84 212 112 200 134 C188 112 178 84 174 52Z",
            )}
            {fold("M160 128 C172 164 172 200 160 286", 6)}
            {fold("M240 128 C228 164 228 200 238 286", 6)}
            {/* folded lapel, front opening and three kerongsang */}
            {crease("M164 60 C170 94 184 124 200 146 M236 60 C230 94 216 124 200 146 L200 224")}
            {[148, 176, 204].map((y) => (
              <path
                key={y}
                d={`M200 ${y - 5} l3.6 5 l-3.6 5 l-3.6 -5Z`}
                fill={thread.hex}
                stroke="#1A1816"
                strokeOpacity=".5"
                strokeWidth=".5"
              />
            ))}
          </>
        ) : (
          <>
            {fabric(
              "M174 52 C162 62 148 68 136 78 C142 126 146 176 142 222 C138 264 126 302 120 340 C168 352 232 352 280 340 C274 302 262 264 258 222 C254 176 258 126 264 78 C252 68 238 62 226 52 C224 70 214 80 200 80 C186 80 176 70 174 52Z",
            )}
            {fold("M162 122 C168 190 158 260 148 340", 7)}
            {fold("M238 130 C234 200 246 270 250 342", 7)}
            {fold("M194 200 C188 250 196 300 190 346", 5)}
            {crease("M169 56 C172 76 184 86 200 86 C216 86 228 76 231 56")}
            {crease("M200 86 L200 122")}
            <circle cx="200" cy="90" r="2.4" fill={thread.hex} stroke="#1A1816" strokeOpacity=".5" strokeWidth=".5" />
          </>
        )}
        {wearsSelendang && selendang()}
      </>
    );
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 400 500" preserveAspectRatio="xMidYMin meet" className={className}>
      <defs>
        <Tile id={`${id}weave`} tile={WEAVES[pattern]} y={0} fill={thread.hex} scale={SCALE} />
        <Tile id={`${id}border`} tile={BORDER} y={0} fill={thread.hex} scale={SCALE} />
        <filter id={`${id}soft`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <linearGradient id={`${id}body`}>
          <stop offset="0" stopColor="#000" stopOpacity=".3" />
          <stop offset=".22" stopColor="#000" stopOpacity=".05" />
          <stop offset=".4" stopColor="#fff" stopOpacity=".12" />
          <stop offset=".7" stopColor="#000" stopOpacity=".04" />
          <stop offset="1" stopColor="#000" stopOpacity=".34" />
        </linearGradient>
        <linearGradient id={`${id}limb`}>
          <stop offset="0" stopColor="#000" stopOpacity=".22" />
          <stop offset=".35" stopColor="#fff" stopOpacity=".08" />
          <stop offset="1" stopColor="#000" stopOpacity=".34" />
        </linearGradient>
        <linearGradient id={`${id}cloth`}>
          <stop offset="0" stopColor="#000" stopOpacity=".42" />
          <stop offset=".3" stopColor="#fff" stopOpacity=".06" />
          <stop offset=".65" stopColor="#000" stopOpacity=".05" />
          <stop offset="1" stopColor="#000" stopOpacity=".45" />
        </linearGradient>
        <linearGradient id={`${id}fadeRamp`} x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".26" stopColor="#fff" />
        </linearGradient>
        <mask id={`${id}fade`} maskUnits="userSpaceOnUse" x="100" y="0" width="200" height="160">
          <rect x="100" width="200" height="160" fill={ref("fadeRamp")} />
        </mask>
        <linearGradient id={`${id}skin`} x2="0" y2="1">
          <stop offset="0" stopColor="#2b1a10" stopOpacity=".5" />
          <stop offset=".4" stopColor="#2b1a10" stopOpacity=".12" />
          <stop offset="1" stopColor="#2b1a10" stopOpacity=".22" />
        </linearGradient>
      </defs>
      {silhouette === "teluk-belanga" ? man() : woman(silhouette === "baju-kebaya")}
    </svg>
  );
}
