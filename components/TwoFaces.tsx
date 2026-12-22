"use client";

import { useState } from "react";
import { WovenTexture } from "./WovenTexture";

const FACES = [
  { view: "drape", label: "Luar (outer)" },
  { view: "reverse", label: "Dalam (inner)" },
] as const;

export function TwoFaces() {
  const [face, setFace] = useState<(typeof FACES)[number]>(FACES[0]);
  return (
    <figure>
      <div className="relative aspect-4/5 overflow-hidden">
        {FACES.map((f) => (
          <div
            key={f.view}
            className={`absolute inset-0 transition-opacity duration-700 ${f.view === face.view ? "" : "opacity-0"}`}
          >
            <WovenTexture pattern="pucuk-rebung" ground="#2C3D31" thread="#C9A562" view={f.view} span={100} className="size-full" />
          </div>
        ))}
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-taupe">
        Pucuk Rebung in Teknik Tapuk
        <span role="group" aria-label="Show a face of the cloth" className="flex">
          {FACES.map((f) => (
            <button
              key={f.view}
              type="button"
              aria-pressed={f.view === face.view}
              onClick={() => setFace(f)}
              className="-ml-px min-h-11 border border-forest px-4 text-ink aria-pressed:bg-forest aria-pressed:text-silk"
            >
              {f.label}
            </button>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}
