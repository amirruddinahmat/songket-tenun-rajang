import type { Metadata } from "next";
import { WovenTexture } from "@/components/WovenTexture";
import { CARE_GUIDE } from "@/data/content";

export const metadata: Metadata = {
  title: "Songket Care Guide",
  description: "How to air, clean, press and store handwoven songket so that its metallic thread lasts.",
};

export default function CarePage() {
  return (
    <div className="shell grid gap-12 py-12 lg:grid-cols-[1.2fr_1fr] lg:gap-24 lg:py-20">
      <div>
        <h1 className="text-5xl sm:text-6xl">Songket Care Guide</h1>
        <p className="mt-6 max-w-prose leading-relaxed text-taupe">
          Songket carries metallic thread through a soft ground. Treated gently, it will outlast the occasion it was made for.
        </p>
        <dl className="mt-10 max-w-prose divide-y divide-gold/40 border-t border-gold/40">
          {CARE_GUIDE.map((c) => (
            <div key={c.title} className="py-7">
              <dt className="font-serif text-3xl font-medium">{c.title}</dt>
              <dd className="mt-2 leading-relaxed text-taupe">{c.body}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="relative min-h-80 overflow-hidden">
        <WovenTexture
          pattern="jong-sarat"
          ground="#2B1B2B"
          thread="#C9A562"
          view="macro"
          span={56}
          className="absolute inset-0 size-full"
        />
      </div>
    </div>
  );
}
