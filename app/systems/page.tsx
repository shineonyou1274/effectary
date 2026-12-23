import type { Metadata } from "next";
import SystemsGallery from "./systems-gallery";

export const metadata: Metadata = {
  title: "디자인 시스템 · Effectary",
  description: "브랜드별 UI를 직접 체험하고 색상·서체·모서리를 편집하세요. 디자인 비교와 HTML 내보내기를 제공합니다.",
};

export default function Page() { return <SystemsGallery />; }
