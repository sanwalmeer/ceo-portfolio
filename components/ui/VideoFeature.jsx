"use client";

// Cinematic video block: a poster image with a gold play button.
// - If video.youtubeId is set, clicking plays the YouTube video right here
//   (the YouTube player only loads after the click, so the page stays fast).
// - Otherwise the button opens video.channelUrl (e.g. the YouTube channel) in a new tab.
//
//   <VideoFeature video={{ title, youtubeId, poster, channelUrl }} />
import { useState } from "react";
import Photo from "./Photo";

export default function VideoFeature({ video, className = "" }) {
  const [playing, setPlaying] = useState(false);
  const canPlay = Boolean(video.youtubeId);

  if (playing) {
    return (
      <div className={`relative overflow-hidden bg-navy ${className}`}>
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }

  const Trigger = canPlay ? "button" : "a";
  const triggerProps = canPlay
    ? { type: "button", onClick: () => setPlaying(true), "aria-label": `Play video: ${video.title}` }
    : { href: video.channelUrl, target: "_blank", rel: "noopener noreferrer", "aria-label": `${video.title} — watch on YouTube (opens in a new tab)` };

  return (
    <Trigger {...triggerProps} className={`group relative block w-full overflow-hidden text-left ${className}`}>
      <div className="absolute inset-0">
        <Photo
          src={video.poster}
          alt=""
          caption="Video poster"
          tone="dark"
          className="h-full w-full"
          imgClassName="transition-transform duration-[2s] ease-luxe group-hover:scale-[1.04]"
          sizes="(min-width: 1440px) 1280px, 100vw"
        />
      </div>
      <div className="absolute inset-0 bg-navy/45 transition-colors duration-700 group-hover:bg-navy/30" />
      <div className="absolute inset-0 bg-linear-to-t from-navy/80 via-transparent to-transparent" />

      {/* Play button */}
      <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/70 bg-navy/30 backdrop-blur-sm transition-all duration-700 ease-luxe group-hover:scale-110 group-hover:bg-gold md:h-28 md:w-28">
        <span className="absolute inset-0 animate-ping rounded-full border border-gold/30 [animation-duration:2.6s]" aria-hidden="true" />
        <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-1 h-6 w-6 fill-gold transition-colors duration-500 group-hover:fill-navy md:h-8 md:w-8">
          <path d="M8 5.5v13l10.5-6.5z" />
        </svg>
      </span>

      <span className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 md:flex-row md:items-end md:justify-between md:p-10">
        <span className="font-serif text-3xl text-ivory md:text-4xl">{video.title}</span>
        <span className="label text-gold">{canPlay ? "Play film" : "Watch on YouTube ↗"}</span>
      </span>
    </Trigger>
  );
}
