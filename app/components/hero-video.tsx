"use client";

import "./hero-video.css";

import { useEffect, useRef, useState } from "react";

export default function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (motion.matches) video.current?.pause();
      else void video.current?.play().catch(() => {});
    };
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);
  return <div className="resource-hero-film">
    <video ref={video} muted loop playsInline preload="metadata" poster="/media/toolbox-poster.jpg" aria-label="Effectary 디자인 도구를 소개하는 파스텔 타이포그래피" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
      <source src="/media/toolbox-intro.mp4" type="video/mp4" />
    </video>
    <button type="button" aria-label={playing ? "소개 영상 일시정지" : "소개 영상 재생"} onClick={() => {
      if (playing) video.current?.pause();
      else void video.current?.play().catch(() => {});
    }}>{playing ? "Ⅱ 일시정지" : "▶ 재생"}</button>
  </div>;
}
