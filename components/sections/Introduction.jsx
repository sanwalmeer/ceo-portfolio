// 2. CEO INTRODUCTION (Chapter I) — portrait, personal statement, short bio and titles.
import Image from "next/image";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";
import { introduction, site } from "../../data/content";

export default function Introduction() {
  return (
    <section id="about" className="bg-ivory py-28 text-onyx md:py-40 lg:py-52">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        {/* Portrait with an offset gold frame behind it */}
        <div className="relative mr-5 lg:col-span-5 lg:mr-0">
          <div aria-hidden="true" className="absolute inset-0 translate-x-5 translate-y-5 border border-gold-deep/50" />
          <Reveal variant="image" className="relative">
            <Photo
              src={introduction.portrait}
              alt={`Portrait of ${site.name}`}
              caption="Portrait — 4:5, editorial lighting"
              className="aspect-[4/5]"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <SectionLabel chapter="I" tone="light">
            The Founder
          </SectionLabel>

          <Reveal as="h2" className="mt-8 font-serif text-4xl leading-[1.08] md:text-5xl lg:text-6xl">
            {introduction.statement}
          </Reveal>

          <div className="mt-10 space-y-6 text-lg leading-relaxed text-onyx/70">
            {introduction.paragraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 0.1}>
                {p}
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            {introduction.signature ? (
              <Image src={introduction.signature} alt={`${site.name} signature`} width={220} height={80} className="h-16 w-auto" />
            ) : (
              <p className="font-serif text-3xl italic text-onyx/40">[Signature]</p>
            )}
          </Reveal>

          <Reveal className="mt-10 flex flex-wrap gap-3">
            {introduction.roles.filter(Boolean).map((role) => (
              <span key={role} className="label border border-onyx/15 px-4 py-2 text-onyx/70">
                {role}
              </span>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
