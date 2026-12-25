"use client";

import { useEffect, useRef, useState } from "react";
import type { MotionVariant } from "../../lib/motion-works";

export type MotionBeats = {
  bpm: number;
  duration: number;
  sections: { type: string; start: number; end: number }[];
  silences: number[][];
  drop: number | null;
  logo: number | null;
};

// 구간 이름과 색 묶음. 연타·무음·드롭·로고는 모든 작품이 같은 색을 씁니다.
const SECTION: Record<string, [string, string]> = {
  intro: ["도입", "calm"], journey: ["여정", "calm"], roads: ["길", "calm"], build: ["건설", "calm"], insert: ["인서트", "calm"],
  alive: ["낮", "calm"], dusk: ["해 질 녘", "calm"], main: ["본편", "calm"], open: ["오프닝", "calm"],
  groove: ["그루브", "calm"], layers: ["레이어", "calm"], reveal: ["리빌", "calm"], outro: ["마무리", "calm"], mend: ["회복", "calm"], rise: ["고조", "roll"],
  hook: ["연타", "roll"], hook2: ["연타", "roll"], roll: ["연타", "roll"],
  silence: ["무음", "hush"], drop: ["드롭", "drop"], logo: ["로고", "logo"],
};

function clock(seconds: number) { return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`; }

export default function MotionPlayer({ title, variants, beats }: { title: string; variants: MotionVariant[]; beats?: MotionBeats }) {
  const [index, setIndex] = useState(0);
  const [time, setTime] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const current = variants[index];

  // 재생 위치를 화면 주사율에 맞춰 읽어 박자 띠의 바늘이 끊기지 않게 합니다.
  useEffect(() => {
    let frame = 0;
    const tick = () => { if (video.current) setTime(video.current.currentTime); frame = requestAnimationFrame(tick); };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  function seek(seconds: number) {
    if (!video.current) return;
    video.current.currentTime = seconds;
    void video.current.play().catch(() => {});
  }

  const total = beats?.duration ?? 0;
  const sections = beats?.sections.map((section, i) => {
    const key = section.type === "drop" && section.start === 0 && i === 0 ? "open" : section.type;
    const [label, tone] = SECTION[key] ?? [section.type, "calm"];
    return { ...section, label, tone };
  }) ?? [];
  const now = sections.find(section => time >= section.start && time < section.end);

  return <div className="motion-stage">
    <div className={`motion-player ${current.ratio === "9:16" ? "tall" : current.ratio === "1:1" ? "square" : ""}`}>
      <video ref={video} key={current.file} controls playsInline preload="auto" poster={`/motion/${current.poster ?? current.file}.jpg`} aria-label={`${title} 영상`}>
        <source src={`/motion/${current.file}.mp4`} type="video/mp4" />
      </video>
      {variants.length > 1 && <div className="motion-variants" role="group" aria-label="화면 비율">
        {variants.map((item, i) => <button key={item.file} type="button" aria-pressed={i === index} className={i === index ? "on" : ""} onClick={() => { setIndex(i); setTime(0); }}>{item.label}</button>)}
      </div>}
    </div>
    {beats && total > 0 && <section className="motion-beats" aria-label="박자 구조">
      <div className="motion-beats-head">
        <h2>박자 구조</h2>
        <span>{beats.bpm} BPM · 지금 <strong>{now?.label ?? "-"}</strong> · {clock(time)} / {clock(total)}</span>
      </div>
      <div className="motion-beats-track">
        {sections.map((section, i) => <button key={i} type="button" className={`tone-${section.tone} ${now === section ? "now" : ""}`} style={{ left: `${section.start / total * 100}%`, width: `${(section.end - section.start) / total * 100}%` }} onClick={() => seek(section.start)} aria-label={`${section.label} 구간, ${section.start.toFixed(1)}초부터 재생`}>
          <span>{section.label}</span>
        </button>)}
        {beats.silences.map(([start, end], i) => <i key={i} className="motion-beats-hush" style={{ left: `${start / total * 100}%`, width: `${(end - start) / total * 100}%` }} title="무음" />)}
        <i className="motion-beats-needle" style={{ left: `${Math.min(time / total, 1) * 100}%` }} />
      </div>
      <p>구간을 누르면 그 시점부터 재생합니다.{beats.silences.length > 0 && " 빗금은 소리를 비우는 무음 구간입니다."}</p>
    </section>}
  </div>;
}
