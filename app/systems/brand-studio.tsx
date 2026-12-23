"use client";

import { useEffect, useRef, useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BRAND_PROFILES, DEMO_FONTS, type BrandProfile } from "../../lib/brand-profiles";
import { DESIGN_SYSTEMS } from "../../lib/design-systems";
import brandCss from "../../lib/brand-css.json";
import BrandPreview from "./brand-preview";
import { BADGE_SCRIPT } from "../../lib/badge-script";

export default function BrandStudio({ id, initialDark, onClose }: { id: string; initialDark: boolean; onClose: () => void }) {
  const item = DESIGN_SYSTEMS.find(item => item.id === id)!;
  const preset = BRAND_PROFILES[id];
  const [title, setTitle] = useState(preset.title);
  const [accent, setAccent] = useState(preset.accent);
  const [hex, setHex] = useState(preset.accent);
  const [radius, setRadius] = useState(preset.radius);
  const [font, setFont] = useState<BrandProfile["font"]>(preset.font);
  const [dark, setDark] = useState(initialDark);
  const [compare, setCompare] = useState("");
  const [notice, setNotice] = useState("");
  const [showCode, setShowCode] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  useEffect(() => { closeRef.current = onClose; }, [onClose]);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.focus();
    function keydown(event: KeyboardEvent) {
      if (event.key === "Escape") closeRef.current();
      if (event.key !== "Tab") return;
      const elements = Array.from(dialog.current?.querySelectorAll<HTMLElement>('button, input, select, textarea, summary, a[href], [tabindex="0"]') ?? []).filter(node => node.getClientRects().length && !node.hasAttribute("disabled"));
      const first = elements[0], last = elements.at(-1);
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog.current)) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || document.activeElement === dialog.current)) { event.preventDefault(); first?.focus(); }
    }
    document.addEventListener("keydown", keydown);
    return () => { document.body.style.overflow = overflow; document.removeEventListener("keydown", keydown); previous?.focus(); };
  }, []);
  const props = { id, title, accent, radius, font, dark, interactive: true };
  const markup = renderToStaticMarkup(<BrandPreview {...props} />);
  const customizedCss = `.brand-ui{--bd-accent:${accent};--bd-bg:${dark ? "#17191f" : preset.surface};--bd-ink:${dark ? "#f2f3f7" : preset.ink};--bd-card:${dark ? "#252932" : "#ffffff"};--bd-line:${dark ? "#414651" : "#dedfe4"};--bd-muted:${dark ? "#b3b8c5" : "#69707d"};--bd-radius:${radius}px;--bd-font:${DEMO_FONTS[font]}}\n${brandCss}`;
  const html = `<!doctype html>\n<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Effectary UI study</title><style>body{margin:0;padding:24px;background:#e9e9ec}.brand-ui{max-width:760px;margin:auto} @media(max-width:620px){body{padding:8px}.brand-ui{min-width:560px}body{overflow-x:auto}}\n${brandCss}</style></head><body>\n${markup}\n<script>document.addEventListener('click',function(e){var t=e.target.closest('[data-demo-action],[data-demo-tab],[data-demo-switch]');if(!t)return;var root=t.closest('.brand-ui');if(t.hasAttribute('data-demo-switch')){var on=t.getAttribute('aria-checked')!=='true';t.setAttribute('aria-checked',String(on));t.classList.toggle('on',on);return}if(t.hasAttribute('data-demo-tab')){t.parentElement.querySelectorAll('[data-demo-tab]').forEach(function(b){b.classList.remove('chosen')});t.classList.add('chosen')}var toast=root.querySelector('.bd-toast');if(!toast){toast=document.createElement('div');toast.className='bd-toast';toast.setAttribute('role','status');root.appendChild(toast)}toast.textContent='샘플 UI 동작 · 실제 서비스와 연결되지 않습니다';});</script>\n</body></html>`;
  const exportHtml = id === "shinhan" ? html.replace("</body>", `<script>${BADGE_SCRIPT}</script></body>`) : html;
  async function copy(value: string, label: string) {
    try { await navigator.clipboard.writeText(value); setNotice(`${label}를 복사했어요`); }
    catch { setShowCode(true); setNotice("코드 영역을 선택해 직접 복사해 주세요"); }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([exportHtml], { type: "text/html;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = `effectary-${id}.html`; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000); setNotice("HTML 파일을 다운로드했어요");
  }
  return <div className="studio-overlay" onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="brand-studio" ref={dialog} role="dialog" aria-modal="true" aria-labelledby="studio-title" tabIndex={-1}>
      <header className="studio-header"><div><span>DESIGN PLAYGROUND</span><h2 id="studio-title">{item.brand} <small>{item.name}</small></h2></div><button onClick={onClose} aria-label="디자인 편집기 닫기">×</button></header>
      <div className="studio-body">
        <aside className="studio-controls"><h3>나만의 스타일</h3>
          <label>화면 문구<input value={title} maxLength={40} onChange={event => setTitle(event.target.value)} /></label>
          <div className="studio-color-control"><span>강조 색상</span><div className="studio-color"><input aria-label="강조 색상 선택" type="color" value={accent} onInput={event => { setAccent(event.currentTarget.value); setHex(event.currentTarget.value); }}/><input aria-label="강조 색상 HEX" value={hex} maxLength={7} spellCheck={false} onChange={event => { setHex(event.target.value); if (/^#[0-9a-f]{6}$/i.test(event.target.value)) setAccent(event.target.value); }} onBlur={() => setHex(accent)}/></div></div>
          <label>모서리 <output>{radius}px</output><input aria-label="모서리" type="range" min="0" max="32" value={radius} onChange={event => setRadius(Number(event.target.value))} /></label>
          <label>서체<select value={font} onChange={event => setFont(event.target.value as BrandProfile["font"])}><option value="sans">산세리프 · 깔끔하게</option><option value="serif">세리프 · 클래식하게</option><option value="mono">모노 · 정밀하게</option></select></label>
          <div className="studio-theme" aria-label="편집기 테마"><button aria-pressed={!dark} onClick={() => setDark(false)}>☀ 라이트</button><button aria-pressed={dark} onClick={() => setDark(true)}>☾ 다크</button></div>
          <label>다른 디자인과 비교<select value={compare} onChange={event => setCompare(event.target.value)}><option value="">비교 안 함</option>{DESIGN_SYSTEMS.filter(system => system.id !== id).map(system => <option key={system.id} value={system.id}>{system.brand}</option>)}</select></label>
          <button className="studio-reset" onClick={() => { setTitle(preset.title); setAccent(preset.accent); setHex(preset.accent); setRadius(preset.radius); setFont(preset.font); setDark(initialDark); setNotice("기본 스타일로 되돌렸어요"); }}>기본 스타일로 되돌리기 ↺</button>
          <div className="studio-traits"><h3>눈여겨볼 특징</h3>{preset.traits.map(trait => <span key={trait}>{trait}</span>)}</div>
          <a className="studio-source" href={item.url} target="_blank" rel="noopener noreferrer">공식 가이드 ↗</a>
        </aside>
        <section className="studio-workspace" aria-label="실시간 디자인 미리보기"><div className={`studio-canvases ${compare ? "comparing" : ""}`}>
          <div><div className="studio-canvas-label">{item.brand}<span>편집 중 · 버튼을 눌러보세요</span></div><div className="studio-canvas-scroll"><BrandPreview {...props} /></div></div>
          {compare && <div><div className="studio-canvas-label">{DESIGN_SYSTEMS.find(system => system.id === compare)?.brand}<span>같은 문구 · 기본 스타일</span></div><div className="studio-canvas-scroll"><BrandPreview key={compare} id={compare} title={title} dark={dark} interactive /></div></div>}
        </div><p className="studio-disclaimer">브랜드의 디자인 특징을 재구성한 학습용 예시입니다. 공식 컴포넌트가 아니며, 화면 속 데이터와 동작은 샘플입니다.</p>
        <div className="studio-export"><button className="primary" onClick={download}>HTML 다운로드 ↓</button><button onClick={() => copy(exportHtml, "HTML 코드")}>HTML 복사</button><button onClick={() => copy(customizedCss, "CSS")}>CSS 복사</button><button aria-expanded={showCode} onClick={() => setShowCode(value => !value)}>코드 {showCode ? "접기" : "보기"}</button></div>
        <p className="studio-notice" role="status">{notice || "현재 편집한 화면을 독립 HTML 파일로 가져갈 수 있어요."}</p>
        {showCode && <textarea className="studio-code" aria-label="내보낼 HTML 코드" value={exportHtml} readOnly onFocus={event => event.target.select()} />}
        </section>
      </div>
    </div>
  </div>;
}

