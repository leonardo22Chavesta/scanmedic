"use client";

import { useEffect, useRef } from "react";

type HeroVideoProps = {
  src: string;
  poster: string;
  title: string;
};

/**
 * Video de portada que arranca solo, también en móvil.
 * React no escribe `muted` en el HTML del servidor, y sin ese atributo iOS/Android bloquean el autoplay,
 * así que se fuerza aquí y se llama a play(). Si el navegador aún lo bloquea (p. ej. ahorro de batería),
 * arranca con el primer toque en la página.
 */
export function HeroVideo({ src, poster, title }: HeroVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");

    const play = () => {
      if (video.paused) video.play().catch(() => {});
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
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      title={title}
      className="h-full w-full object-cover"
      controls
      playsInline
      autoPlay
      muted
      loop
      preload="auto"
    />
  );
}
