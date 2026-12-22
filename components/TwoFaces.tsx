"use client";

import { useState } from "react";
import { WovenTexture } from "./WovenTexture";

const FACES = [
  { reverse: false, label: "Luar (outer)" },
  { reverse: true, label: "Dalam (inner)" },
];

export function TwoFaces() {
  const [face, setFace] = useState(FACES[0]);
  return (
    <figure>
      <div className="group relative aspect-4/5 overflow-hidden lg:aspect-square">
        {FACES.map((f) => (
          <div
            key={f.label}
            className={`absolute inset-0 transition-opacity duration-900 ease-atelier ${f === face ? "" : "opacity-0"}`}
          >
            <WovenTexture
              pattern="pucuk-rebung"
              ground="#2C3D31"
              thread="#C9A562"
              reverse={f.reverse}
              className="size-full transition-transform duration-800 ease-atelier group-hover:scale-[1.03]"
            />
          </div>
        ))}
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-taupe">
        Pucuk Rebung in Teknik Tapuk
        <span role="group" aria-label="Show a face of the cloth" className="flex gap-6">
          {FACES.map((f) => (
            <button
              key={f.label}
              type="button"
              aria-pressed={f === face}
              onClick={() => setFace(f)}
              className="group/face min-h-11 text-taupe aria-pressed:text-ink"
            >
              <span className="border-b border-transparent pb-1 transition-colors duration-500 ease-atelier group-aria-pressed/face:border-gold">
                {f.label}
              </span>
            </button>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}
