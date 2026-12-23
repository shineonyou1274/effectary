"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import HeroVideo from "../components/hero-video";
import { DESIGN_SYSTEMS, REFERENCES } from "../../lib/design-systems";
import { useFavorites } from "../../lib/favorites";
import BrandPreview from "./brand-preview";
import BrandStudio from "./brand-studio";
import "./systems.css";

const filterGroups = [
  { key: "region", label: "지역", options: ["전체", "국내", "해외"] },
  { key: "kind", label: "자료 유형", options: ["전체", "디자인 시스템", "UI 가이드", "브랜드 가이드"] },
  { key: "industry", label: "분야", options: ["전체", ...new Set(DESIGN_SYSTEMS.map(item => item.industry))] },
  { key: "tone", label: "색감", options: ["전체", "블루", "퍼플", "옐로", "모노"] },
] as const;
type FilterKey = typeof filterGroups[number]["key"];
const initialFilters = { region: "전체", kind: "전체", industry: "전체", tone: "전체" };

export default function SystemsGallery() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState(initialFilters);
  const [savedOnly, setSavedOnly] = useState(false);
  const [sort, setSort] = useState("추천순");
  const [dark, setDark] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const { favorites, toggleFavorite } = useFavorites("effectary-systems-favorites");
  const count = Object.values(filters).filter(value => value !== "전체").length + Number(savedOnly) + Number(Boolean(query.trim()));
  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    const items = DESIGN_SYSTEMS.filter(item =>
      (!savedOnly || favorites.includes(item.id)) &&
      filterGroups.every(group => filters[group.key] === "전체" || filters[group.key] === item[group.key]) &&
      [item.brand, item.ko, item.name, item.description, ...item.tags].join(" ").toLowerCase().includes(keyword));
    if (sort === "이름순") items.sort((a, b) => a.brand.localeCompare(b.brand));
    if (sort === "국내 먼저") items.sort((a, b) => Number(b.region === "국내") - Number(a.region === "국내"));
    return items;
  }, [query, filters, savedOnly, sort, favorites]);
  function reset() { setQuery(""); setFilters(initialFilters); setSavedOnly(false); setSort("추천순"); }
  function update(key: FilterKey, value: string) { setFilters(current => ({ ...current, [key]: value })); }

  return <main className="systems-page">
    <header className="site-header compact-header">
      <Link className="brand" href="/" aria-label="Effectary 홈"><span className="brand-mark">E</span><span>effectary</span></Link>
      <nav aria-label="주요 메뉴"><Link href="/">효과 탐색</Link><Link href="/systems" className="active" aria-current="page">디자인 시스템</Link><Link href="/resources">자료실</Link><button onClick={() => { setSavedOnly(value => !value); document.getElementById("systems-library")?.scrollIntoView({ behavior: "smooth" }); }}>저장함 <span className="count">{favorites.length}</span></button></nav>
      <span className="header-note">보고, 바꾸고, 내 디자인으로.</span>
    </header>
    <section className="gallery-hero resource-hero" id="top"><div className="resource-hero-copy">
      <div className="eyebrow">DESIGN PLAYGROUND <span className="resource-count">{DESIGN_SYSTEMS.length} UI STUDIES</span></div>
      <h1>좋은 디자인, 직접 만져보세요<span className="title-dot">.</span></h1>
      <p>브랜드별 UI를 비교하고, 색상·서체·모서리를 바꿔 내 코드로 가져가세요.</p>
      <div className="reference-links"><span>참고한 자료</span>{REFERENCES.map(item => <a key={item.url} href={item.url} target="_blank" rel="noopener noreferrer" title={item.description}>{item.title} ↗</a>)}</div>
    </div><HeroVideo /></section>
    <section className="library" id="systems-library"><div className="gallery-shell">
      <aside className="filter-panel" aria-label="디자인 시스템 필터">
        <div className="filter-heading"><strong>필터</strong>{count > 0 && <b>{count}</b>}</div>
        {filterGroups.map(group => <fieldset key={group.key} className="filter-block"><legend>{group.label}</legend><div className="filter-list">{group.options.map(option => <button key={option} className={filters[group.key] === option ? "selected" : ""} aria-pressed={filters[group.key] === option} onClick={() => update(group.key, option)}><i />{option}</button>)}</div></fieldset>)}
        <button className={`saved-filter ${savedOnly ? "selected" : ""}`} aria-pressed={savedOnly} onClick={() => setSavedOnly(value => !value)}>♡ 저장한 자료 <span>{favorites.length}</span></button>
        <button className="reset-filter" onClick={reset}>필터 초기화</button>
      </aside>
      <div className="gallery-results">
        <div className="results-head"><div><div><h2>{savedOnly ? "저장한 자료" : "모든 자료"}</h2><p aria-live="polite"><strong>{filtered.length}</strong>개의 자료</p></div></div>{count > 0 && <button onClick={reset}>모두 지우기 ×</button>}</div>
        <div className="search-toolbar"><div className="catalog-search"><span aria-hidden="true">⌕</span><input aria-label="디자인 시스템 검색" placeholder="브랜드, 키워드로 검색" value={query} onChange={e => setQuery(e.target.value)} />{query && <button onClick={() => setQuery("")} aria-label="검색어 지우기">×</button>}</div><select aria-label="자료 정렬" value={sort} onChange={e => setSort(e.target.value)}><option>추천순</option><option>이름순</option><option>국내 먼저</option></select></div>
        <details className="mobile-filters"><summary>상세 필터{count > 0 ? ` · ${count}` : ""}</summary><div>{filterGroups.map(group => <label key={group.key}>{group.label}<select aria-label={group.label} value={filters[group.key]} onChange={e => update(group.key, e.target.value)}>{group.options.map(option => <option key={option}>{option}</option>)}</select></label>)}</div></details>
        <div className="system-view-bar"><div className="system-type-tabs" aria-label="자료 유형 빠른 선택">{filterGroups[1].options.map(option => <button key={option} aria-pressed={filters.kind === option} className={filters.kind === option ? "selected" : ""} onClick={() => update("kind", option)}>{option}</button>)}</div><div className="studio-theme" aria-label="갤러리 테마"><button aria-pressed={!dark} onClick={() => setDark(false)}>☀ 라이트</button><button aria-pressed={dark} onClick={() => setDark(true)}>☾ 다크</button></div></div>
        {filtered.length ? <div className="effect-grid system-grid">{filtered.map(item => <article className="effect-card system-card" key={item.id} style={{ "--system-accent": item.color, "--system-wash": item.background } as React.CSSProperties}>
          <button className={`heart ${favorites.includes(item.id) ? "saved" : ""}`} onClick={() => toggleFavorite(item.id)} aria-label={`${item.brand} 저장`} aria-pressed={favorites.includes(item.id)}>{favorites.includes(item.id) ? "♥" : "♡"}</button>
          <div className="brand-thumbnail"><div aria-hidden="true"><BrandPreview id={item.id} dark={dark} /></div><button className="brand-open" onClick={() => setSelected(item.id)} aria-label={`${item.brand} 디자인 체험`}><span>직접 편집하기 ↗</span></button></div>
          <div className="system-copy"><span className="system-kind">{item.brand} · {item.region}</span><h3><button className="system-title-button" onClick={() => setSelected(item.id)}>{item.name} <span>→</span></button></h3><p>{item.description}</p><div className="system-card-bottom"><div className="system-tags">{item.tags.slice(0,2).map(tag => <button key={tag} onClick={() => setQuery(tag)} aria-label={`${tag} 관련 자료 검색`}>{tag}</button>)}</div><a href={item.url} target="_blank" rel="noopener noreferrer">공식 가이드 ↗</a></div></div>
        </article>)}</div> : <div className="empty"><h3>조건에 맞는 자료가 없어요</h3><p>검색어나 필터를 줄여보세요.</p><button onClick={reset}>필터 초기화</button></div>}
        <p className="systems-note">각 브랜드의 특징을 재구성한 학습용 UI입니다. 카드를 눌러 직접 편집하고 비교해 보세요. 정확한 규격과 사용 조건은 공식 가이드에서 확인할 수 있습니다.</p>
      </div>
    </div></section>
    <footer className="compact-footer"><span>© 2026 Shiny Peace</span><p>{DESIGN_SYSTEMS.length}가지 디자인 체험 · HTML / CSS 내보내기</p><a href="#top">맨 위로 ↑</a></footer>
    {selected && <BrandStudio key={selected} id={selected} initialDark={dark} onClose={() => setSelected(null)} />}
  </main>;
}


