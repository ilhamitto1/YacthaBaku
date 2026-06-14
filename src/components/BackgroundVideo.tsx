"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

interface BackgroundVideoProps {
  src: string;
  poster?: string;
  className?: string;
  /** Wrapper class when tap-to-play overlay is used */
  wrapperClassName?: string;
}

export function BackgroundVideo({
  src,
  poster,
  className = "absolute inset-0 h-full w-full object-cover",
  wrapperClassName = "absolute inset-0",
}: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [needsTap, setNeedsTap] = useState(false);

  const tryPlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    try {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        await playPromise;
      }
      setNeedsTap(false);
    } catch {
      setNeedsTap(true);
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onCanPlay = () => {
      void tryPlay();
    };

    const onVisibility = () => {
      if (document.visibilityState === "visible") void tryPlay();
    };

    const onFirstInteraction = () => {
      void tryPlay();
    };

    video.addEventListener("canplay", onCanPlay);
    video.addEventListener("loadeddata", onCanPlay);
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("touchstart", onFirstInteraction, { passive: true });
    document.addEventListener("scroll", onFirstInteraction, { passive: true, once: true });
    window.addEventListener("focus", onVisibility);

    void tryPlay();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void tryPlay();
        else video.pause();
      },
      { threshold: 0.15 }
    );
    observer.observe(video);

    return () => {
      video.removeEventListener("canplay", onCanPlay);
      video.removeEventListener("loadeddata", onCanPlay);
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("touchstart", onFirstInteraction);
      window.removeEventListener("focus", onVisibility);
      observer.disconnect();
    };
  }, [src, tryPlay]);

  return (
    <div className={wrapperClassName}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        className={className}
        aria-hidden="true"
      />

      {needsTap && (
        <button
          type="button"
          onClick={() => void tryPlay()}
          className="absolute inset-0 z-[2] flex items-center justify-center bg-black/20 backdrop-blur-[1px]"
          aria-label="Videonu oynat"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 ring-2 ring-white/40">
            <Play className="h-6 w-6 fill-white text-white" />
          </span>
        </button>
      )}
    </div>
  );
}
