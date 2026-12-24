"use client";

import { useState } from "react";
import type { MotionVariant } from "../../lib/motion-works";

export default function MotionPlayer({ title, variants }: { title: string; variants: MotionVariant[] }) {
  const [index, setIndex] = useState(0);
  const current = variants[index];
  return <div className={`motion-player ${current.ratio === "9:16" ? "tall" : ""}`}>
    <video key={current.file} controls playsInline preload="metadata" poster={`/motion/${current.file}.jpg`} aria-label={`${title} 영상`}>
      <source src={`/motion/${current.file}.mp4`} type="video/mp4" />
    </video>
    {variants.length > 1 && <div className="motion-variants" role="group" aria-label="화면 비율">
      {variants.map((item, i) => <button key={item.file} type="button" aria-pressed={i === index} className={i === index ? "on" : ""} onClick={() => setIndex(i)}>{item.label}</button>)}
    </div>}
  </div>;
}
