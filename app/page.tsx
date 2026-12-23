"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { useFavorites } from "../lib/favorites";
import { exportEffect } from "../lib/export-effect";
import Link from "next/link";
import HeroVideo from "./components/hero-video";

type Effect = {
  id: string; name: string; en: string; category: string;
  level: "쉬움" | "보통"; description: string; className: string;
  color: string; bg: string; kind?: "text" | "button" | "card" | "background" | "loading" | "image" | "scroll" | "menu" | "cursor";
};

const EFFECTS: Effect[] = [
  { id: "gradient", name: "그라디언트 흐름", en: "Flowing gradient", category: "타이포", level: "쉬움", description: "색이 천천히 흐르는 제목", className: "fx-gradient", color: "#6d5dfc", bg: "#f2f0ff" },
  { id: "split", name: "글자 등장", en: "Letter reveal", category: "텍스트", level: "보통", description: "글자가 차례로 올라오는 효과", className: "fx-reveal", color: "#f04472", bg: "#fff0f4" },
  { id: "outline", name: "아웃라인 채우기", en: "Outline fill", category: "타이포", level: "보통", description: "윤곽에서 색이 채워지는 제목", className: "fx-outline", color: "#149b73", bg: "#eafaf5" },
  { id: "marker", name: "형광펜 밑줄", en: "Marker underline", category: "강조", level: "쉬움", description: "문장 아래를 슥 칠하는 효과", className: "fx-marker", color: "#dc8d00", bg: "#fff8df" },
  { id: "glitch", name: "디지털 글리치", en: "Soft glitch", category: "텍스트", level: "보통", description: "짧게 어긋나는 디지털 텍스트", className: "fx-glitch", color: "#5062d9", bg: "#eef0ff" },
  { id: "typing", name: "타이핑 커서", en: "Typing cursor", category: "텍스트", level: "쉬움", description: "한 글자씩 입력되는 듯한 효과", className: "fx-typing", color: "#1672c4", bg: "#ebf6ff" },
  { id: "float", name: "부드러운 부유", en: "Soft floating", category: "모션", level: "쉬움", description: "공중에 살짝 떠 있는 움직임", className: "fx-float", color: "#8157c9", bg: "#f5efff" },
  { id: "shadow", name: "롱 섀도우", en: "Long shadow", category: "타이포", level: "쉬움", description: "레트로한 입체 그림자", className: "fx-shadow", color: "#ef673c", bg: "#fff0e9" },
  { id: "blur", name: "블러 포커스", en: "Blur focus", category: "등장", level: "쉬움", description: "흐림에서 또렷해지는 등장", className: "fx-blur", color: "#2f837e", bg: "#eaf8f7" },
  { id: "wave", name: "텍스트 웨이브", en: "Text wave", category: "모션", level: "보통", description: "리듬감 있게 위아래로 움직이기", className: "fx-wave", color: "#b94f93", bg: "#fff0fa" },
  { id: "shine", name: "빛 스윕", en: "Light sweep", category: "강조", level: "보통", description: "빛이 표면을 스치는 효과", className: "fx-shine", color: "#41765a", bg: "#edf8f1" },
  { id: "bounce", name: "톡톡 바운스", en: "Gentle bounce", category: "등장", level: "쉬움", description: "통통 튀며 나타나는 모션", className: "fx-bounce", color: "#e25855", bg: "#fff0ef" },
  { id: "magnetic", name: "마그네틱 버튼", en: "Magnetic button", category: "버튼", level: "보통", description: "포인터를 따라 살짝 움직이는 버튼", className: "fx-magnetic", color: "#654ff0", bg: "#f0edff", kind: "button" },
  { id: "ripple", name: "클릭 리플", en: "Click ripple", category: "버튼", level: "쉬움", description: "누르면 물결이 번지는 버튼", className: "fx-ripple", color: "#ef4770", bg: "#fff0f4", kind: "button" },
  { id: "lift-card", name: "리프트 카드", en: "Lift card", category: "카드", level: "쉬움", description: "마우스를 올리면 떠오르는 카드", className: "fx-lift-card", color: "#168467", bg: "#edf9f4", kind: "card" },
  { id: "glow-card", name: "글로우 테두리", en: "Glow border", category: "카드", level: "보통", description: "은은한 빛이 회전하는 카드", className: "fx-glow-card", color: "#7a58e8", bg: "#f4f0ff", kind: "card" },
  { id: "mesh", name: "메시 그라디언트", en: "Mesh gradient", category: "배경", level: "보통", description: "색 덩어리가 천천히 흐르는 배경", className: "fx-mesh", color: "#7a62f2", bg: "#f2efff", kind: "background" },
  { id: "spotlight", name: "포인터 스포트라이트", en: "Pointer spotlight", category: "배경", level: "보통", description: "포인터 위치에 빛이 따라오는 배경", className: "fx-spotlight", color: "#2767d7", bg: "#eaf2ff", kind: "background" },
  { id: "dots-loader", name: "점 로더", en: "Bouncing dots", category: "로딩", level: "쉬움", description: "차례로 튀는 세 개의 점", className: "fx-dots-loader", color: "#e95076", bg: "#fff1f4", kind: "loading" },
  { id: "orbit-loader", name: "오빗 로더", en: "Orbit loader", category: "로딩", level: "보통", description: "작은 행성이 도는 로딩 표시", className: "fx-orbit-loader", color: "#5263dc", bg: "#eef0ff", kind: "loading" },
  { id: "image-zoom", name: "이미지 줌", en: "Image zoom", category: "이미지", level: "쉬움", description: "마우스를 올리면 사진이 부드럽게 확대", className: "fx-image-zoom", color: "#d95955", bg: "#fff1ed", kind: "image" },
  { id: "image-reveal", name: "커튼 리빌", en: "Curtain reveal", category: "이미지", level: "보통", description: "색상 커튼이 열리며 이미지 등장", className: "fx-image-reveal", color: "#765eea", bg: "#f2efff", kind: "image" },
  { id: "image-compare", name: "전후 비교", en: "Before & after", category: "이미지", level: "보통", description: "슬라이더로 두 이미지를 비교", className: "fx-image-compare", color: "#1b9071", bg: "#edf9f5", kind: "image" },
  { id: "scroll-reveal", name: "스크롤 등장", en: "Scroll reveal", category: "스크롤", level: "쉬움", description: "내리면 카드가 차례로 나타나는 장면", className: "fx-scroll-reveal", color: "#ee4b75", bg: "#fff0f4", kind: "scroll" },
  { id: "scroll-progress", name: "읽기 진행선", en: "Reading progress", category: "스크롤", level: "쉬움", description: "스크롤한 만큼 상단 선이 채워짐", className: "fx-scroll-progress", color: "#5969df", bg: "#eef0ff", kind: "scroll" },
  { id: "horizontal-scroll", name: "가로 갤러리", en: "Horizontal gallery", category: "스크롤", level: "보통", description: "옆으로 밀어 탐색하는 카드 갤러리", className: "fx-horizontal-scroll", color: "#dc7c18", bg: "#fff6e9", kind: "scroll" },
  { id: "menu-underline", name: "따라가는 밑줄", en: "Sliding underline", category: "메뉴", level: "쉬움", description: "메뉴를 따라 부드럽게 움직이는 선", className: "fx-menu-underline", color: "#795ae8", bg: "#f3efff", kind: "menu" },
  { id: "menu-expand", name: "펼쳐지는 메뉴", en: "Expanding menu", category: "메뉴", level: "보통", description: "버튼을 누르면 메뉴가 활짝 열림", className: "fx-menu-expand", color: "#ec4f72", bg: "#fff0f4", kind: "menu" },
  { id: "menu-pill", name: "필 메뉴 전환", en: "Pill navigation", category: "메뉴", level: "쉬움", description: "선택 항목이 알약 모양으로 강조", className: "fx-menu-pill", color: "#178667", bg: "#edf9f4", kind: "menu" },
  { id: "cursor-follow", name: "커서 팔로워", en: "Cursor follower", category: "포인터", level: "보통", description: "포인터를 따라오는 부드러운 원", className: "fx-cursor-follow", color: "#6651eb", bg: "#f0edff", kind: "cursor" },
  { id: "cursor-spot", name: "커서 조명", en: "Cursor light", category: "포인터", level: "쉬움", description: "움직이는 곳을 밝혀주는 조명", className: "fx-cursor-spot", color: "#f15979", bg: "#201e28", kind: "cursor" },
  { id: "tilt-panel", name: "3D 틸트 패널", en: "3D tilt panel", category: "포인터", level: "보통", description: "포인터 방향으로 기울어지는 패널", className: "fx-tilt-panel", color: "#2679d7", bg: "#edf6ff", kind: "cursor" },
];

const CATEGORIES = ["전체", "타이포", "텍스트", "이미지", "버튼", "카드", "스크롤", "메뉴", "포인터", "배경", "로딩", "강조", "등장", "모션", "저장함"];
const FILTER_CATEGORIES = CATEGORIES.filter(item => item !== "전체" && item !== "저장함");
const INTERACTIONS = ["전체", "자동 재생", "클릭·선택", "마우스 반응", "스크롤·드래그"];

function interactionFor(effect: Effect) {
  if (["button", "menu"].includes(effect.kind || "")) return "클릭·선택";
  if (["card", "cursor"].includes(effect.kind || "") || effect.id === "spotlight" || effect.id === "image-zoom") return "마우스 반응";
  if (effect.kind === "scroll" || effect.id === "image-compare") return "스크롤·드래그";
  return "자동 재생";
}
const ICONS = {
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5a5.5 5.5 0 0 0 1.1-8.9Z"/>,
  arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
  copy: <><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"/></>,
  close: <><path d="m6 6 12 12"/><path d="m18 6-12 12"/></>,
  play: <path d="m8 5 11 7-11 7Z"/>,
};

function Icon({ name, filled = false }: { name: keyof typeof ICONS; filled?: boolean }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{ICONS[name]}</svg>;
}

function EffectPreview({ effect, text, style, interactive = false }: { effect: Effect; text: string; style?: React.CSSProperties; interactive?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(0);
  const [compare, setCompare] = useState(52);
  const pointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty("--x", `${x}px`);
    event.currentTarget.style.setProperty("--y", `${y}px`);
    event.currentTarget.style.setProperty("--rx", `${(y / rect.height - .5) * -12}deg`);
    event.currentTarget.style.setProperty("--ry", `${(x / rect.width - .5) * 12}deg`);
  };
  if (effect.kind === "button") return <button className={effect.className} style={style} onClick={(event) => {
    if (effect.id !== "ripple") return;
    const target = event.currentTarget;
    target.classList.remove("is-rippling");
    void target.offsetWidth;
    target.classList.add("is-rippling");
  }}>{text || "눌러보세요"}<span aria-hidden="true">↗</span></button>;
  if (effect.kind === "card") return <div className={effect.className} style={style}><small>INTERACTION</small><strong>{text || "Hover me"}</strong><p>마우스를 올려보세요</p></div>;
  if (effect.id === "mesh") return <div className="fx-mesh" style={style}><i></i><i></i><i></i><b>{text || "Color in motion"}</b></div>;
  if (effect.id === "spotlight") return <div className="fx-spotlight" style={style} onPointerMove={interactive ? (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
  } : undefined}><b>{text || "빛을 움직여보세요"}</b><span>MOVE YOUR POINTER</span></div>;
  if (effect.id === "dots-loader") return <div className="fx-dots-loader" style={style}><i></i><i></i><i></i></div>;
  if (effect.id === "orbit-loader") return <div className="fx-orbit-loader" style={style}><i></i><span></span></div>;
  if (effect.id === "image-zoom") return <div className="fx-image-zoom" style={style}><div className="demo-landscape"><i></i><b></b><span></span></div><em>EXPLORE</em></div>;
  if (effect.id === "image-reveal") return <div className="fx-image-reveal" style={style}><div className="demo-landscape sunset"><i></i><b></b><span></span></div><i className="curtain"></i><em>REVEAL</em></div>;
  if (effect.id === "image-compare") return <div className="fx-image-compare" style={style}>
    <div className="compare-before"><div className="demo-landscape"><i></i><b></b><span></span></div></div>
    <div className="compare-after" style={{ width: `${compare}%` }}><div className="demo-landscape sunset"><i></i><b></b><span></span></div></div>
    <input aria-label="전후 비교 슬라이더" type="range" min="8" max="92" value={compare} onChange={event => setCompare(Number(event.target.value))}/>
    <i className="compare-line" style={{ left: `${compare}%` }}></i><small>BEFORE</small><small>AFTER</small>
  </div>;
  if (effect.id === "scroll-reveal") return <div className="fx-scroll-reveal" style={style} onScroll={event => event.currentTarget.classList.add("scrolled")}><p>아래로 스크롤해보세요 ↓</p><i></i><i></i><i></i></div>;
  if (effect.id === "scroll-progress") return <div className="fx-scroll-progress" style={style} onScroll={event => {
    const target = event.currentTarget;
    const progress = target.scrollTop / (target.scrollHeight - target.clientHeight);
    target.style.setProperty("--progress", `${progress * 100}%`);
  }}><b></b><p>SCROLL STORY</p><span>천천히 아래로 내려보세요.<br/><br/>움직인 거리만큼<br/>상단의 선이 채워집니다.<br/><br/>계속 스크롤해보세요.<br/><br/>거의 다 왔어요!</span></div>;
  if (effect.id === "horizontal-scroll") return <div className="fx-horizontal-scroll" style={style}><p>옆으로 밀어보세요 →</p><div><i>01</i><i>02</i><i>03</i><i>04</i></div></div>;
  if (effect.id === "menu-underline") return <div className="fx-menu-underline" style={style}>{["Home","Work","About"].map((item, index) => <button key={item} className={activeMenu === index ? "active" : ""} onClick={() => setActiveMenu(index)}>{item}</button>)}</div>;
  if (effect.id === "menu-expand") return <div className={`fx-menu-expand ${menuOpen ? "open" : ""}`} style={style}><button aria-label="메뉴 열기" onClick={() => setMenuOpen(value => !value)}><i></i><i></i></button><nav><span>PROJECTS</span><span>STORY</span><span>CONTACT</span></nav></div>;
  if (effect.id === "menu-pill") return <div className="fx-menu-pill" style={style}>{["탐색","저장","설정"].map((item, index) => <button key={item} className={activeMenu === index ? "active" : ""} onClick={() => setActiveMenu(index)}>{item}</button>)}</div>;
  if (effect.id === "cursor-follow") return <div className="fx-cursor-follow" style={style} onPointerMove={pointerMove}><b></b><span>여기서 움직여보세요</span></div>;
  if (effect.id === "cursor-spot") return <div className="fx-cursor-spot" style={style} onPointerMove={pointerMove}><b>DISCOVER</b><span>MOVE TO LIGHT</span></div>;
  if (effect.id === "tilt-panel") return <div className="fx-tilt-zone" style={style} onPointerMove={pointerMove} onPointerLeave={event => { event.currentTarget.style.setProperty("--rx","0deg"); event.currentTarget.style.setProperty("--ry","0deg"); }}><div className="fx-tilt-panel"><small>INTERACTIVE</small><b>Move around</b><i>↗</i></div></div>;
  if (effect.id === "wave") return <span className={effect.className} style={style}>{[...text].map((c, i) => <i key={i} style={{ animationDelay: `${i * .07}s` }}>{c === " " ? "\u00a0" : c}</i>)}</span>;
  return <span className={effect.className} data-text={text} style={style}>{text}</span>;
}

export default function Home() {
  const [category, setCategory] = useState("전체");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("추천순");
  const [level, setLevel] = useState("전체");
  const [interaction, setInteraction] = useState("전체");
  const { favorites, toggleFavorite } = useFavorites();
  const dialogRef = useRef<HTMLElement>(null);
  const [copyError, setCopyError] = useState(false);
  const [selected, setSelected] = useState<Effect | null>(null);
  const [demoText, setDemoText] = useState("아이디어를 움직이다");
  const [size, setSize] = useState(56);
  const [speed, setSpeed] = useState(1.4);
  const [accent, setAccent] = useState("#6d5dfc");
  const [copied, setCopied] = useState(false);
  const [replay, setReplay] = useState(0);

  useEffect(() => {
    if (!selected) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLButtonElement>(".close")?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
      if (event.key !== "Tab") return;
      const elements = dialogRef.current?.querySelectorAll<HTMLElement>('button, input, a[href], [tabindex="0"]');
      if (!elements?.length) return;
      const first = elements[0], last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [selected]);

  const filtered = useMemo(() => {
    const results = EFFECTS.filter(effect => {
      const categoryMatch = category === "전체" || (category === "저장함" ? favorites.includes(effect.id) : effect.category === category);
      const queryMatch = `${effect.name} ${effect.en} ${effect.description} ${effect.category}`.toLowerCase().includes(query.toLowerCase());
      const levelMatch = level === "전체" || effect.level === level;
      const interactionMatch = interaction === "전체" || interactionFor(effect) === interaction;
      return categoryMatch && queryMatch && levelMatch && interactionMatch;
    });
    if (sort === "이름순") return results.sort((a, b) => a.name.localeCompare(b.name, "ko"));
    if (sort === "쉬운순") return results.sort((a, b) => (a.level === "쉬움" ? -1 : 1) - (b.level === "쉬움" ? -1 : 1));
    if (sort === "저장순") return results.sort((a, b) => Number(favorites.includes(b.id)) - Number(favorites.includes(a.id)));
    return results;
  }, [category, query, level, interaction, sort, favorites]);

  const activeFilterCount = [category !== "전체", level !== "전체", interaction !== "전체", Boolean(query)].filter(Boolean).length;
  function resetFilters() {
    setCategory("전체");
    setQuery("");
    setLevel("전체");
    setInteraction("전체");
    setSort("추천순");
  }

  function openEffect(effect: Effect) {
    setSelected(effect);
    setDemoText(effect.kind === "button" ? "눌러보세요" : effect.kind === "card" ? "새로운 아이디어" : effect.kind ? "Playground" : effect.id === "typing" ? "상상을 현실로" : "아이디어를 움직이다");
    setAccent(effect.color);
    setCopied(false);
    setCopyError(false);
  }
  function codeFor(effect: Effect) {
    const markup = renderToStaticMarkup(<EffectPreview effect={effect} text={demoText} style={{ fontSize: `clamp(30px, 6vw, ${size}px)` }} />);
    return exportEffect(markup, accent, speed, size);
  }
  async function copyCode() {
    if (!selected) return;
    try {
      await navigator.clipboard.writeText(codeFor(selected));
      setCopyError(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch { setCopyError(true); }
  }
  function downloadCode() {
    if (!selected) return;
    const content = '<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Effectary demo</title><body>' + codeFor(selected) + '</body></html>';
    const url = URL.createObjectURL(new Blob([content], { type: "text/html;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = selected.id + ".html"; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <main>
      <header className="site-header compact-header">
        <a className="brand" href="#top" aria-label="Effectary 홈"><span className="brand-mark">E</span><span>effectary</span></a>
        <nav aria-label="주요 메뉴">
          <a href="#library" className="active">효과 탐색</a>
          <Link href="/systems">디자인 시스템</Link>
          <Link href="/resources">자료실</Link>
          <button onClick={() => { setCategory("저장함"); document.getElementById("library")?.scrollIntoView({ behavior: "smooth" }); }}>저장함 <span className="count">{favorites.length}</span></button>
          <a href="#guide" onClick={() => { const guide = document.getElementById("guide") as HTMLDetailsElement | null; if (guide) guide.open = true; }}>사용법</a>
        </nav>
        <span className="header-note">움직임을 보고, 코드로 가져가세요.</span>
      </header>

      <section className="gallery-hero resource-hero" id="top">
        <div className="resource-hero-copy">
          <div className="eyebrow">DESIGN RESOURCES <span className="resource-count">32 EFFECTS</span></div>
          <h1>웹 디자인 효과 사전<span className="title-dot">.</span></h1>
        <p>효과를 골라 직접 조절하고, 내 웹사이트에 적용하세요.</p>
        </div>
        <HeroVideo />
      </section>

      <section className="library" id="library">
        <div className="gallery-shell">
          <aside className="filter-panel" aria-label="효과 필터">
            <div className="filter-heading"><span>⚙</span><strong>필터</strong>{activeFilterCount > 0 && <b>{activeFilterCount}</b>}</div>
            <fieldset className="filter-block"><legend>난이도</legend><div className="filter-options">{["전체", "쉬움", "보통"].map(item => <button type="button" key={item} className={level === item ? "selected" : ""} onClick={() => setLevel(item)}>{item}</button>)}</div></fieldset>
            <fieldset className="filter-block"><legend>작동 방식</legend><div className="filter-list">{INTERACTIONS.map(item => <button type="button" key={item} className={interaction === item ? "selected" : ""} onClick={() => setInteraction(item)}><i></i>{item}</button>)}</div></fieldset>
            <fieldset className="filter-block category-filter"><legend>카테고리</legend><div className="filter-list"><button type="button" className={category === "전체" ? "selected" : ""} onClick={() => setCategory("전체")}><i></i>전체 효과 <em>{EFFECTS.length}</em></button>{FILTER_CATEGORIES.map(item => <button type="button" key={item} className={category === item ? "selected" : ""} onClick={() => setCategory(item)}><i></i>{item}<em>{EFFECTS.filter(effect => effect.category === item).length}</em></button>)}</div></fieldset>
            <button className={`saved-filter ${category === "저장함" ? "selected" : ""}`} onClick={() => setCategory("저장함")}><Icon name="heart" filled={category === "저장함"}/> 저장한 효과 <span>{favorites.length}</span></button>
            <button className="reset-filter" onClick={resetFilters}>필터 초기화</button>
          </aside>

          <div className="gallery-results">
            <div className="results-head"><div><div><h2>{category === "전체" ? "모든 효과" : category}</h2><p><strong>{filtered.length}</strong>개의 효과를 찾았어요</p></div></div>{activeFilterCount > 0 && <button onClick={resetFilters}>모두 지우기 ×</button>}</div>
            <div className="search-toolbar">
              <div className="catalog-search"><Icon name="search"/><input aria-label="효과 검색" placeholder="효과 이름, 키워드로 검색" value={query} onChange={e => setQuery(e.target.value)}/>{query && <button onClick={() => setQuery("")} aria-label="검색어 지우기"><Icon name="close"/></button>}</div>
              <select value={sort} onChange={e => setSort(e.target.value)} aria-label="효과 정렬"><option>추천순</option><option>이름순</option><option>쉬운순</option><option>저장순</option></select>
            </div>
            <details className="mobile-filters"><summary>상세 필터{level !== "전체" || interaction !== "전체" ? " · 적용 중" : ""}</summary><div><label>난이도<select value={level} onChange={e => setLevel(e.target.value)}><option>전체</option><option>쉬움</option><option>보통</option></select></label><label>작동 방식<select value={interaction} onChange={e => setInteraction(e.target.value)}>{INTERACTIONS.map(item => <option key={item}>{item}</option>)}</select></label></div></details>
            <div className="mobile-category-strip" role="tablist" aria-label="효과 카테고리">{CATEGORIES.map(item => <button key={item} role="tab" aria-selected={category === item} className={category === item ? "selected" : ""} onClick={() => setCategory(item)}>{item}{item === "저장함" && favorites.length > 0 ? ` ${favorites.length}` : ""}</button>)}</div>
        {filtered.length > 0 ? <div className="effect-grid">
          {filtered.map((effect, index) => (
            <article className="effect-card" key={effect.id} style={{ "--accent": effect.color, "--wash": effect.bg, animationDelay: `${index * .035}s` } as React.CSSProperties}>
              <button className={`heart ${favorites.includes(effect.id) ? "saved" : ""}`} onClick={() => toggleFavorite(effect.id)} aria-label={`${effect.name} 저장`} aria-pressed={favorites.includes(effect.id)}><Icon name="heart" filled={favorites.includes(effect.id)}/></button>
              <div className="preview">
                <div className="preview-stage"><EffectPreview effect={effect} text={effect.kind ? (effect.kind === "button" ? "눌러보세요" : effect.kind === "card" ? "Hover me" : "Playground") : effect.id === "typing" ? "HELLO" : effect.id === "marker" ? "중요한 순간" : effect.id === "wave" ? "WAVE" : "Make it vivid"} /></div>
                <button className="preview-open" onClick={() => openEffect(effect)} aria-label={`${effect.name} 자세히 보기`}>자세히 보기 <Icon name="arrow"/></button>
              </div>
              <div className="card-copy"><div><small>{effect.category} · {effect.level}</small><h3>{effect.name}</h3><p>{effect.en}</p></div><button className="open-btn" onClick={() => openEffect(effect)} aria-label={`${effect.name} 열기`}><Icon name="arrow"/></button></div>
            </article>
          ))}
        </div> : <div className="empty"><span>∿</span><h3>조건에 맞는 효과가 없어요</h3><p>필터를 하나씩 줄여보거나 초기화해보세요.</p><button onClick={resetFilters}>필터 초기화</button></div>}
          </div>
        </div>
      </section>

      <details className="quick-guide" id="guide">
        <summary><span>사용법</span><span>선택 → 조절 → 복사</span></summary>
        <div className="quick-steps">
          <div><b>01</b><p><strong>효과 선택</strong>카드의 화살표를 눌러 편집기를 엽니다.</p></div>
          <div><b>02</b><p><strong>스타일 조절</strong>문구, 크기, 속도와 색상을 바꿔봅니다.</p></div>
          <div><b>03</b><p><strong>코드 가져오기</strong>코드를 복사하거나 HTML 파일로 저장합니다.</p></div>
        </div>
      </details>
      <footer className="compact-footer"><span>© 2026 Shiny Peace</span><p>웹 디자인을 위한 작은 효과 사전</p><a href="#top">맨 위로 ↑</a></footer>

      {selected && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setSelected(null); }}>
        <section ref={dialogRef} className="studio" role="dialog" aria-modal="true" aria-label={`${selected.name} 효과 편집기`}>
          <header className="studio-header"><div><small>{selected.category} EFFECT</small><h2>{selected.name}</h2></div><button className="close" onClick={() => setSelected(null)} aria-label="닫기"><Icon name="close"/></button></header>
          <div className="studio-body">
            <div className="canvas" style={{ "--custom-accent": accent, "--custom-speed": `${speed}s` } as React.CSSProperties}>
              <div key={replay} className={`canvas-effect ${selected.kind ? "visual-effect" : ""}`}><EffectPreview effect={selected} text={demoText} interactive style={{ fontSize: `clamp(30px, 6vw, ${size}px)` }}/></div>
              <button className="replay" onClick={() => setReplay(n => n + 1)}><Icon name="play"/> 다시 보기</button>
            </div>
            <aside className="controls">
              <label><span>{selected.kind ? "표시 문구" : "미리보기 문구"}</span><input value={demoText} maxLength={24} onChange={e => setDemoText(e.target.value || " ")}/></label>
              <label><span>{selected.kind ? "효과 크기" : "글자 크기"} <output>{size}px</output></span><input type="range" min="32" max="82" value={size} onChange={e => setSize(Number(e.target.value))}/></label>
              <label><span>움직임 속도 <output>{speed.toFixed(1)}s</output></span><input type="range" min="0.5" max="3" step="0.1" value={speed} onChange={e => setSpeed(Number(e.target.value))}/></label>
              <label><span>포인트 색상</span><div className="color-input"><input type="color" value={accent} onChange={e => setAccent(e.target.value)}/><code>{accent.toUpperCase()}</code></div></label>
              <div className="code-box"><div><span>HTML + CSS + JS</span><button onClick={copyCode}><Icon name="copy"/>{copied ? "복사됨!" : "코드 복사"}</button></div><pre>{codeFor(selected)}</pre></div>
              <button className="download-code" onClick={downloadCode}>HTML 파일 다운로드 ↗</button>
              {copyError && <p role="status">복사가 허용되지 않았어요. HTML 파일을 다운로드해 주세요.</p>}
            </aside>
          </div>
        </section>
      </div>}
    </main>
  );
}
