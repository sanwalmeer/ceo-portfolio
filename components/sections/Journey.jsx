// 4. CAREER JOURNEY (Chapter III) — timeline of milestones.
// Desktop: all milestones in one row (columns) on a horizontal gold line.
// Mobile: a simple vertical timeline.
import Reveal from "../ui/Reveal";
import RevealText from "../ui/RevealText";
import SectionLabel from "../ui/SectionLabel";
import { journey } from "../../data/content";

export default function Journey() {
  return (
    <section id="journey" className="bg-parchment text-navy pt-12 pb-10 md:pt-14 md:pb-12 lg:pt-16 lg:pb-12">
      <div className="container-x">
        <SectionLabel chapter="III" tone="light">
          The Journey
        </SectionLabel>
        <RevealText as="h2" className="mt-5 max-w-3xl font-serif text-4xl leading-[1.08] md:text-5xl lg:text-6xl">
          {journey.heading}
        </RevealText>

        {/* Timeline */}
        <ol className="relative mt-12 flex flex-col gap-14 lg:mt-14 lg:grid lg:grid-cols-5 lg:gap-10">
          {/* The line: vertical on mobile, horizontal on desktop */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[3px] top-2 w-px bg-gold-deep/30 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[3px] lg:h-px lg:w-auto"
          />

          {journey.milestones.map((m, i) => (
            <li key={i} className="relative pl-10 lg:pl-0 lg:pt-10">
              <span aria-hidden="true" className="absolute left-0 top-2 h-[7px] w-[7px] rounded-full bg-gold-deep lg:top-0" />
              <Reveal delay={i * 0.08}>
                <p className="font-serif text-6xl leading-none text-gold-deep">{m.year}</p>
                <h3 className="mt-5 font-serif text-2xl">{m.title}</h3>
                <p className="mt-3 leading-relaxed text-navy/65">{m.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
