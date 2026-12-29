import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MOTION_WORKS, findMotionWork } from "../../../lib/motion-works";
import MotionHeader from "../motion-header";
import MotionPlayer, { type MotionBeats } from "../motion-player";
import MotionPrompt from "../motion-prompt";
import motionData from "../../../lib/motion-data.json";
import "../motion.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return MOTION_WORKS.map(work => ({ slug: work.slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const work = findMotionWork((await params).slug);
  if (!work) return {};
  return { title: `${work.title} (${work.subject}) · 모션 갤러리 · Effectary`, description: work.summary, openGraph: { images: [`/motion/${work.slug}.jpg`] } };
}

export default async function Page({ params }: Props) {
  const work = findMotionWork((await params).slug);
  if (!work) notFound();
  const index = MOTION_WORKS.indexOf(work);
  const prev = MOTION_WORKS[(index - 1 + MOTION_WORKS.length) % MOTION_WORKS.length];
  const next = MOTION_WORKS[(index + 1) % MOTION_WORKS.length];
  const data = (motionData as Record<string, MotionBeats & { prompt: string }>)[work.slug];
  const variants = work.variants ?? [{ label: "가로 16:9", file: work.slug, ratio: "16:9" as const }];

  return <main className="motion-page" id="top">
    <MotionHeader />
    <article className="motion-detail">
      <Link className="motion-back" href="/motion">← 모션 갤러리</Link>
      <MotionPlayer title={work.title} variants={variants} beats={data} />
      <div className="motion-detail-body">
        <div className="motion-detail-main">
          <div className="motion-card-kind">{work.kind}</div>
          <h1>{work.title}</h1>
          <p className="motion-effect">{work.effect}</p>
          <div className="motion-subject">{work.subject}</div>
          <p className="motion-lead">{work.summary}</p>
          <p>{work.story}</p>
          <h2>쓴 기법</h2>
          <dl className="motion-techniques">{work.techniques.map(item => <div key={item.name}><dt>{item.name}</dt><dd>{item.note}</dd></div>)}</dl>
          {data?.prompt ? <MotionPrompt text={data.prompt} /> : work.prompt && <MotionPrompt text={work.prompt} title="따라 만드는 프롬프트" note={`같은 방식으로 만들어 볼 수 있는 요청문입니다. ${work.prompt.includes("[") ? "사진을 한 장 붙이고 대괄호 안을" : "등장하는 물건과 장소를"} 바꿔서 써 보세요.`} />}
        </div>
        <aside className="motion-facts" aria-label="작품 정보">
          <dl>
            <div><dt>소재</dt><dd>{work.subject}</dd></div>
            <div><dt>길이</dt><dd>{work.seconds}초</dd></div>
            <div><dt>화면</dt><dd>{variants.map(item => item.ratio).join(" · ")} · 30fps</dd></div>
            <div><dt>만든 방법</dt><dd>{work.method}</dd></div>
            <div><dt>음악</dt><dd>코드로 합성{data ? ` · ${data.bpm} BPM` : ""}</dd></div>
          </dl>
          <div className="motion-facts-skills"><span>기법</span>{work.skills.map(name => <Link key={name} href={`/motion?skill=${encodeURIComponent(name)}`}>{name}</Link>)}</div>
          <ul>{work.tags.map(tag => <li key={tag}><Link href={`/motion?q=${encodeURIComponent(tag)}`}>{tag}</Link></li>)}</ul>
        </aside>
      </div>
      <nav className="motion-pager" aria-label="다른 작품">
        <Link href={`/motion/${prev.slug}`}><span>← 이전</span><strong>{prev.title}</strong><em>{prev.subject}</em></Link>
        <Link href={`/motion/${next.slug}`}><span>다음 →</span><strong>{next.title}</strong><em>{next.subject}</em></Link>
      </nav>
    </article>
    <footer className="compact-footer"><span>© 2026 Shiny Peace</span><p>코드로 만든 모션그래픽 갤러리</p><Link href="/motion">갤러리로 ↑</Link></footer>
  </main>;
}
