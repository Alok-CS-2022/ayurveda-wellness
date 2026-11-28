"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

function VideoPlayer() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);
  const [failed, setFailed] = useState(false);

  function handleError() {
    setPlaying(false);
    setHasFrame(false);
    setFailed(true);
  }

  function togglePlayback() {
    const player = video.current;
    if (!player) return;

    if (failed || !player.hasAttribute("src")) {
      setFailed(false);
      player.src = "/videos/spa-treatment.mp4";
    }

    if (player.paused) {
      void player.play().catch((error: unknown) => {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          handleError();
        }
      });
    } else {
      player.pause();
    }
  }

  return (
    <>
      <video
        ref={video}
        className={`absolute inset-0 h-full w-full object-cover ${hasFrame ? "" : "opacity-0"}`}
        preload="none"
        muted
        loop
        playsInline
        aria-hidden="true"
        tabIndex={-1}
        onLoadedData={() => setHasFrame(true)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={handleError}
      />
      {failed && (
        <div role="status" className="absolute bottom-16 left-4 right-4 rounded-md bg-primary px-3 py-2 text-xs text-background">
          <p>The embedded video could not play.</p>
          <a href="/videos/spa-treatment.mp4" target="_blank" rel="noopener noreferrer" className="mt-1 inline-block underline underline-offset-2">
            Open the treatment video directly
          </a>
        </div>
      )}
      {!failed && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={playing ? "Pause treatment video" : "Play treatment video"}
          className="absolute inset-0 z-[1] cursor-pointer bg-transparent focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-background"
        />
      )}
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={playing ? "Pause background video" : "Play background video"}
        className="absolute bottom-4 right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/90 text-background transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
      >
        {playing ? <Pause aria-hidden="true" className="h-5 w-5" /> : <Play aria-hidden="true" className="h-5 w-5" />}
      </button>
    </>
  );
}

export default function FeaturedVideo() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full overflow-hidden rounded-lg bg-primary sm:aspect-[4/3] lg:aspect-[4/5] lg:max-w-[calc((100svh-9rem)*0.8)]">
      <Image
        src="/images/featured-video-poster.jpg"
        alt=""
        fill
        sizes="(min-width: 1024px) min(calc(42vw - 4rem), calc((100svh - 9rem) * 0.8)), 100vw"
        className="object-cover"
      />
      <VideoPlayer />
    </div>
  );
}
