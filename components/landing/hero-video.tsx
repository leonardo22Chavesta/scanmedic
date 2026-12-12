"use client";

import { useEffect, useRef, useState } from "react";

type HeroVideoProps = {
  src: string;
  poster: string;
  title: string;
};

/**
 * Video de portada que arranca solo, también en móvil.
 * React no escribe `muted` en el HTML del servidor, y sin ese atributo iOS/Android bloquean el autoplay,
 * así que se fuerza aquí y se llama a play().
 * Si el navegador aún lo bloquea (iPhone en modo ahorro de batería), se muestra el mp4 dentro de un <img>,
 * que Safari reproduce en bucle y sin sonido como un GIF. Al tocarlo, pasa al video normal. El video no muestra controles.
 */
export function HeroVideo({ src, poster, title }: HeroVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [blocked, setBlocked] = useState(false);
  const [videoSrc, setVideoSrc] = useState<string>();

  // El video (~3 MB) se pide recién cuando la página terminó de cargar; mientras tanto se ve el póster.
  // En celulares se pide a Cloudinary una versión más angosta, que pesa bastante menos.
  useEffect(() => {
    const start = () => setVideoSrc(window.matchMedia("(max-width: 767px)").matches ? src.replace("w_960", "w_640") : src);
    if (document.readyState === "complete") {
      start();
      return;
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [src]);

  useEffect(() => {
    const video = ref.current;
    if (!video || !videoSrc) return;

    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");

    const play = () => {
      if (!video.paused) return;
      video
        .play()
        .then(() => setBlocked(false))
        .catch((error: DOMException) => {
          if (error.name === "NotAllowedError") setBlocked(true);
        });
    };
    const playOnGesture = () => {
      play();
      remove();
    };
    const remove = () => {
      window.removeEventListener("touchend", playOnGesture);
      window.removeEventListener("click", playOnGesture);
    };

    play();
    video.addEventListener("canplay", play, { once: true });
    window.addEventListener("touchend", playOnGesture, { passive: true });
    window.addEventListener("click", playOnGesture);

    return () => {
      video.removeEventListener("canplay", play);
      remove();
    };
  }, [videoSrc]);

  return (
    <div className="relative h-full w-full">
      <video
        ref={ref}
        src={videoSrc}
        poster={poster}
        title={title}
        className="h-full w-full object-cover"
        disablePictureInPicture
        disableRemotePlayback
        playsInline
        autoPlay
        muted
        loop
        preload="auto"
      />
      {blocked && videoSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={videoSrc}
          alt="Resonancia magnética en Scan Medic"
          className="absolute inset-0 h-full w-full cursor-pointer object-cover"
          onClick={() => ref.current?.play().then(() => setBlocked(false)).catch(() => {})}
          onError={() => setBlocked(false)}
        />
      ) : null}
    </div>
  );
}
