"use client";

import { useState } from "react";

export default function MotionPrompt({ text, title = "만든 프롬프트", note = "이 영상을 만들 때 쓴 요청문입니다. 이름, 색, 문구를 바꿔서 써 보세요." }: { text: string; title?: string; note?: string }) {
  const [notice, setNotice] = useState("");
  async function copy() {
    try { await navigator.clipboard.writeText(text); setNotice("복사했어요"); }
    catch { setNotice("아래 글을 선택해 직접 복사해 주세요"); }
    window.setTimeout(() => setNotice(""), 2400);
  }
  return <section className="motion-prompt" aria-label={title}>
    <div className="motion-prompt-head">
      <h2>{title}</h2>
      <span role="status">{notice}</span>
      <button type="button" onClick={copy}>프롬프트 복사</button>
    </div>
    <p className="motion-prompt-note">{note}</p>
    <pre>{text}</pre>
  </section>;
}
