"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MOTION_KINDS, MOTION_SKILLS, MOTION_TOTAL_SECONDS, MOTION_WORKS, type MotionSkill, type MotionWork } from "../../lib/motion-works";
import { MOTION_SUGGESTIONS, searchMotion } from "../../lib/motion-search";
import MotionHeader from "./motion-header";
import "./motion.css";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return reduced;
}

function MotionCard({ work, reduced, onTag }: { work: MotionWork; reduced: boolean; onTag: (tag: string) => void }) {
  const card = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  // 화면에 보이는 카드는 마우스를 올리지 않아도 미리보기가 계속 돕니다. 화면 밖으로 나가면 멈춥니다.
  useEffect(() => {
    if (reduced || !card.current) return;
    const observer = new IntersectionObserver(entries => setActive(entries[0].isIntersecting), { threshold: 0.35 });
    observer.observe(card.current);
    return () => observer.disconnect();
  }, [reduced]);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (active && !reduced) void element.play().catch(() => {});
    else element.pause();
  }, [active, reduced]);

  return <article ref={card} className={`motion-card ${active ? "playing" : ""}`}>
    <div className="motion-card-frame">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/motion/${work.slug}.jpg`} alt="" loading="lazy" />
      <video ref={video} muted loop playsInline preload="none" aria-hidden="true"><source src={`/motion/${work.slug}-preview.mp4`} type="video/mp4" /></video>
      <span className="motion-card-length">{work.seconds}초</span>
    </div>
    <div className="motion-card-copy">
      <div className="motion-card-kind">{work.kind} · {work.method}</div>
      <h2><Link href={`/motion/${work.slug}`}>{work.title}</Link></h2>
      <div className="motion-card-effect">{work.effect}</div>
      <div className="motion-card-subject">{work.subject}</div>
      <p>{work.summary}</p>
      <div className="motion-card-skills">{work.skills.join(" · ")}</div>
      <ul>{work.tags.map(tag => <li key={tag}><button type="button" aria-label={`${tag} 태그로 찾기`} onClick={() => onTag(tag)}>{tag}</button></li>)}</ul>
    </div>
  </article>;
}

export default function MotionGallery() {
  const [kind, setKind] = useState<string>("전체");
  const reduced = useReducedMotion();
  const hero = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [skill, setSkill] = useState<MotionSkill | null>(null);
  const [query, setQuery] = useState("");
  const filters = useRef<HTMLDivElement>(null);
  const found = searchMotion(MOTION_WORKS, query);
  const inKind = found.filter(work => kind === "전체" || work.kind === kind);
  const works = inKind.filter(work => !skill || work.skills.includes(skill));

  // 주소의 ?skill= 값은 기법 묶음을, ?q= 값은 찾는 말을 정합니다(작품 화면의 기법과 태그 링크가 이 주소로 옵니다).
  useEffect(() => {
    const sync = () => {
      const params = new URLSearchParams(window.location.search);
      const value = params.get("skill");
      setQuery(params.get("q") ?? "");
      setSkill(MOTION_SKILLS.find(name => name === value) ?? null);
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const writeUrl = (name: MotionSkill | null, text: string) => {
    const params = new URLSearchParams();
    if (name) params.set("skill", name);
    if (text.trim()) params.set("q", text.trim());
    window.history.replaceState(null, "", params.size ? `/motion?${params}` : "/motion");
  };
  const pickSkill = (name: MotionSkill | null) => { setSkill(name); writeUrl(name, query); };
  const search = (text: string) => { setQuery(text); writeUrl(skill, text); };
  // 태그를 누르면 다른 조건을 풀고 그 태그만으로 찾습니다.
  const pickTag = (tag: string) => {
    setKind("전체"); setSkill(null); setQuery(tag); writeUrl(null, tag);
    filters.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };
  const reset = () => { setKind("전체"); setSkill(null); setQuery(""); writeUrl(null, ""); };

  useEffect(() => {
    if (reduced) hero.current?.pause();
    else void hero.current?.play().catch(() => {});
  }, [reduced]);

  return <main className="motion-page" id="top">
    <MotionHeader />
    <section className="gallery-hero motion-hero">
      <div className="motion-hero-copy">
        <div className="eyebrow">MOTION GALLERY <span className="resource-count">{MOTION_WORKS.length} FILMS · {MOTION_TOTAL_SECONDS}초</span></div>
        <h1>전부 코드로 만든 영상<span className="title-dot">.</span></h1>
        <p>편집 프로그램 없이 그림도, 움직임도, 음악도 코드로 만들었습니다. 이미지를 따로 만든 작품은 카드에 적어 두었습니다. 영상을 보고 어떤 기법으로 만들었는지 살펴보세요.</p>
      </div>
      <div className="motion-hero-film">
        <video ref={hero} muted loop playsInline preload="metadata" poster="/motion/reel.jpg" aria-label="모션 쇼릴" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
          <source src="/motion/reel.mp4" type="video/mp4" />
        </video>
        <button type="button" aria-label={playing ? "쇼릴 일시정지" : "쇼릴 재생"} onClick={() => { if (playing) hero.current?.pause(); else void hero.current?.play().catch(() => {}); }}>{playing ? "Ⅱ 일시정지" : "▶ 재생"}</button>
      </div>
    </section>
    <div className="motion-shell" ref={filters}>
      <div className="motion-search" role="search">
        <label htmlFor="motion-query">기법 찾기</label>
        <input id="motion-query" type="search" list="motion-suggestions" autoComplete="off" enterKeyHint="search" placeholder="예: 매치 컷, 데이터모시, 역광, Glass" value={query} onChange={event => search(event.target.value)} />
        <datalist id="motion-suggestions">{MOTION_SUGGESTIONS.map(name => <option key={name} value={name} />)}</datalist>
        {query && <button type="button" onClick={() => search("")}>지우기 ×</button>}
      </div>
      <div className="motion-tabs" role="tablist" aria-label="종류">
        {MOTION_KINDS.map(name => <button key={name} type="button" role="tab" aria-selected={kind === name} className={kind === name ? "on" : ""} onClick={() => setKind(name)}>{name}<span>{name === "전체" ? found.length : found.filter(work => work.kind === name).length}</span></button>)}
      </div>
      <div className="motion-skills" role="group" aria-label="기법으로 찾기">
        <span className="motion-skills-label">기법</span>
        {MOTION_SKILLS.map(name => {
          const count = inKind.filter(work => work.skills.includes(name)).length;
          return <button key={name} type="button" aria-pressed={skill === name} disabled={count === 0} className={skill === name ? "on" : ""} onClick={() => pickSkill(skill === name ? null : name)}>{name}<span>{count}</span></button>;
        })}
        {skill && <button type="button" className="motion-skills-clear" onClick={() => pickSkill(null)}>지우기 ×</button>}
      </div>
      <p className="motion-result" aria-live="polite">{[query.trim() && `‘${query.trim()}’`, skill && `${skill} 기법`].filter(Boolean).join(" · ")}{query.trim() || skill ? " 영상 " : "영상 "}{works.length}편</p>
      {works.length === 0 && <p className="motion-empty">이 조건에 맞는 영상이 없습니다. <button type="button" onClick={reset}>조건 모두 지우기</button></p>}
      <div className="motion-grid">{works.map(work => <MotionCard key={work.slug} work={work} reduced={reduced} onTag={pickTag} />)}</div>
    </div>
    <footer className="compact-footer"><span>© 2026 Shiny Peace</span><p>코드로 만든 모션그래픽 갤러리</p><a href="#top">맨 위로 ↑</a></footer>
  </main>;
}
