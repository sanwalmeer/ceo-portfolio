// 8. MEDIA (Chapter VII) — featured film, press coverage and recent events.
// Each part hides itself when it has no content. Content lives in `press` and `media`
// in data/content.js.
import Image from "next/image";
import Reveal from "../ui/Reveal";
import RevealText from "../ui/RevealText";
import SectionLabel from "../ui/SectionLabel";
import VideoFeature from "../ui/VideoFeature";
import RecentEvents from "./RecentEvents";
import { media, press } from "../../data/content";

function Logo({ logo }) {
  return logo.src ? (
    <Image src={logo.src} alt={logo.name} width={160} height={48} className="h-8 w-auto opacity-60 grayscale" />
  ) : (
    <span className="whitespace-nowrap font-serif text-3xl text-navy/45 md:text-4xl">{logo.name}</span>
  );
}

export default function Press() {
  const logos = press.logos.filter((l) => l.name);
  const articles = press.articles.filter((a) => a.headline);
  const events = media.events.filter((e) => e.title);
  const video = media.video;
  const hasVideo = Boolean(video && (video.youtubeId || video.channelUrl));
  if (!logos.length && !articles.length && !events.length && !hasVideo) return null;

  // A scrolling strip only looks right with several logos; otherwise show a still row.
  const marquee = logos.length >= 4;

  return (
    <section id="media" className="overflow-hidden bg-ivory text-navy pt-12 pb-10 md:pt-14 md:pb-12 lg:pt-16 lg:pb-12">
      <div className="container-x">
        <SectionLabel chapter="VII" tone="light">
          Media
        </SectionLabel>
        <RevealText as="h2" className="mt-5 font-serif text-4xl leading-[1.08] md:text-5xl lg:text-6xl">
          In the media.
        </RevealText>

        {hasVideo && (
          <Reveal variant="image" className="mt-12 md:mt-16">
            <VideoFeature video={video} className="aspect-[4/5] sm:aspect-video lg:aspect-[21/9]" />
          </Reveal>
        )}
      </div>

      {/* Publication logos */}
      {logos.length > 0 && (
        <div className="mt-16 border-y border-navy/10 py-8">
          {marquee ? (
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
              {[...logos, ...logos].map((logo, i) => (
                <div key={i} aria-hidden={i >= logos.length} className="flex items-center px-10 md:px-16">
                  <Logo logo={logo} />
                </div>
              ))}
            </div>
          ) : (
            <div className="container-x flex flex-wrap items-center gap-x-16 gap-y-6">
              <p className="label text-gold-deep">As featured in</p>
              {logos.map((logo, i) => (
                <Logo key={i} logo={logo} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Press articles */}
      {articles.length > 0 && (
        <div className="container-x mt-16">
          <p className="label text-gold-deep">Press</p>
          <div className="mt-8 grid gap-px border border-navy/10 bg-navy/10 md:grid-cols-2">
            {articles.map((article, i) => {
              const Card = article.url ? "a" : "div";
              return (
                <Reveal key={i} delay={i * 0.1} className="bg-ivory">
                  <Card
                    {...(article.url && { href: article.url, target: "_blank", rel: "noopener noreferrer" })}
                    className="group flex h-full min-h-[16rem] flex-col p-8 transition-colors duration-500 hover:bg-parchment lg:p-10"
                  >
                    <p className="label text-gold-deep">
                      {[article.outlet, article.date].filter(Boolean).join(" · ")}
                    </p>
                    <h3 className="mt-6 flex-1 font-serif text-2xl leading-snug md:text-3xl">{article.headline}</h3>
                    {article.url && (
                      <span className="label mt-10 text-navy/60 transition-colors group-hover:text-gold-deep">
                        Read Article ↗
                      </span>
                    )}
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      )}

      {/* Recent events — editorial feature + interactive strip */}
      {events.length > 0 && <RecentEvents events={events} url={media.eventsUrl} />}
    </section>
  );
}
