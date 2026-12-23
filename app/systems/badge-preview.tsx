"use client";
import { useState } from "react";

export default function BadgePreview({ title, interactive }: { title: string; interactive: boolean }) {
  const [count, setCount] = useState(120);
  const [read, setRead] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const entries = [
    { id: "dot", label: "업데이트", icon: "↻", description: "새 소식의 유무" },
    { id: "number", label: "알림", icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/><path d="M10 21h4"/></svg>, description: "미확인 알림 수" },
    { id: "text", label: "서비스 안내", icon: "", description: "새로운 서비스" },
  ];
  return <><div className="bd-nav"><b className="bd-accent">SOLID / 알림 센터</b><span>BADGE STUDY</span></div><h2>{title}</h2><p className="bd-muted">각 항목을 확인하면 해당 배지가 사라집니다.</p><div className="bd-badge-examples">{entries.map(item => {
    const visible = !read.includes(item.id) && (item.id === "text" || count > 0);
    const label = `${item.label}, ${visible ? item.id === "number" ? `미확인 ${count}개` : "새 소식 있음" : "확인 완료"}`;
    const content = <><span className={`bd-badge-anchor ${item.id === "text" ? "text-anchor" : ""}`}><span aria-hidden="true">{item.icon || item.label}</span><span className={`bd-notification-badge badge-${item.id}`} aria-hidden="true" hidden={!visible}>{item.id === "number" ? count > 99 ? "99+" : count : item.id === "text" ? "새 소식" : ""}</span></span>{item.id !== "text" && <strong>{item.label}</strong>}<small>{item.description}</small></>;
    return interactive ? <button key={item.id} className="bd-badge-item" aria-label={label} data-badge-read={item.id} data-badge-label={item.label} onClick={() => { setRead(value => [...new Set([...value,item.id])]); setMessage(`${item.label} 확인 완료`); }}>{content}</button> : <div className="bd-badge-item" key={item.id}>{content}</div>;
  })}</div>{interactive && <div className="bd-badge-controls"><label>미확인 알림 수<input type="number" min="0" max="999" value={count} data-badge-count="true" onChange={event => { setCount(Math.min(999,Math.max(0,Number(event.target.value)||0))); setRead([]); setMessage("알림 수를 변경했어요"); }}/></label><button className="bd-action bd-secondary" data-badge-reset="true" onClick={() => { setCount(120); setRead([]); setMessage("미확인 상태로 되돌렸어요"); }}>미확인으로 되돌리기</button></div>}<div className="bd-badge-rules"><span><b>99+</b> 표시 상한</span><span><b>읽음</b> 배지 해제</span><span><b>전체 항목</b> 클릭 영역</span></div><p className="bd-small bd-muted">색상만으로 의미를 전달하지 않고, 항목 이름과 알림 상태를 함께 제공합니다.</p>{interactive && <p className="bd-badge-feedback" role="status">{message || "점·숫자·텍스트 예제를 각각 눌러보세요."}</p>}</>;
}
