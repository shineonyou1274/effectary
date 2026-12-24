import Link from "next/link";

export default function MotionHeader() {
  return <header className="site-header compact-header">
    <Link className="brand" href="/" aria-label="Effectary 홈"><span className="brand-mark">E</span><span>effectary</span></Link>
    <nav aria-label="주요 메뉴">
      <Link href="/">효과 탐색</Link>
      <Link href="/systems">디자인 시스템</Link>
      <Link href="/motion" aria-current="page">모션</Link>
      <Link href="/resources">자료실</Link>
    </nav>
    <span className="header-note">보고, 뜯어보고, 가져가세요.</span>
  </header>;
}
