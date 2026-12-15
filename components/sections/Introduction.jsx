
// 2. CEO INTRODUCTION (Chapter I) — portrait, personal statement, short bio and titles.
import Image from "next/image";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";
import RevealText from "../ui/RevealText";
import SectionLabel from "../ui/SectionLabel";
import { introduction, site } from "../../data/content";

export default function Introduction() {
  return (
    <section id="about" className="bg-ivory text-navy pt-10 pb-8 md:pt-12 md:pb-10 lg:pt-12 lg:pb-10">
      <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Portrait with an offset gold frame behind it and a caption below */}
        <figure className="lg:col-span-5">
          <div className="relative mr-5 lg:mr-0">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-5 translate-y-5 border border-gold-deep/40"
            />
            <Reveal
              variant="image"
              className="relative shadow-[0_40px_80px_-30px_rgb(11_22_38/0.45)]"
            >
              <Photo
                src={introduction.portrait}
                alt={`Portrait of ${site.name}`}
                caption="Portrait — 4:5, editorial lighting"
                className="aspect-[4/5] lg:aspect-[1/1]"
                imgClassName="object-top"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </Reveal>
          </div>

          <figcaption className="label mt-6 flex items-center gap-4 text-navy/55">
            <span aria-hidden="true" className="h-px w-8 bg-gold-deep/60" />
            {site.name} · {site.title}
          </figcaption>
        </figure>

        <div className="lg:col-span-6 lg:col-start-7">
          <SectionLabel chapter="I" tone="light">
            The Founder
          </SectionLabel>

          <RevealText
            as="h2"
            className="mt-5 font-serif text-3xl leading-[1.15] md:text-4xl lg:text-[2.6rem]"
          >
            {introduction.statement}
          </RevealText>

          <div className="mt-5 space-y-3 text-base leading-relaxed text-navy/70">
            {introduction.paragraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 0.1}>
                {p}
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6">
            {introduction.signature ? (
              <Image
                src={introduction.signature}
                alt={`${site.name} signature`}
                width={871}
                height={272}
                className="h-12 w-auto md:h-14"
              />
            ) : (
              <p className="font-serif text-3xl italic text-navy/40">
                [Signature]
              </p>
            )}
          </Reveal>

          <Reveal className="mt-6 flex flex-wrap gap-3">
            {introduction.roles.filter(Boolean).map((role) => (
              <span
                key={role}
                className="label border border-navy/15 px-4 py-2 text-navy/70"
              >
                {role}
              </span>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
