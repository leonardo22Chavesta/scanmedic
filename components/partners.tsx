import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { partners } from "@/lib/content";

export function Partners() {
  const loop = [...partners, ...partners];

  return (
    <section aria-labelledby="alianzas" className="border-y border-slate-100 bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p id="alianzas" className="text-center text-xs font-bold uppercase tracking-[0.2em] text-teal-deep">
          Alianzas y convenios
        </p>
        <Reveal className="marquee-mask mt-8 overflow-hidden">
          <ul className="marquee flex w-max items-center hover:[animation-play-state:paused]">
            {loop.map((partner, i) => (
              <li
                key={`${partner.src}-${i}`}
                aria-hidden={i >= partners.length}
                className="relative mx-10 h-24 w-56 shrink-0"
              >
                <Image
                  src={partner.src}
                  alt={i >= partners.length ? "" : partner.name}
                  fill
                  sizes="224px"
                  className="object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
