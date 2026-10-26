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

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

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
  }, []);

  return (
    <div className="relative h-full w-full">
      <video
        ref={ref}
        src={src}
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
      {blocked ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt="Resonancia magnética en Scan Medic"
          className="absolute inset-0 h-full w-full cursor-pointer object-cover"
          onClick={() => ref.current?.play().then(() => setBlocked(false)).catch(() => {})}
          onError={() => setBlocked(false)}
        />
      ) : null}
    </div>
  );
}
