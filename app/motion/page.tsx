import type { Metadata } from "next";
import MotionGallery from "./motion-gallery";

export const metadata: Metadata = {
  title: "모션 갤러리 · Effectary",
  description: "코드로 만든 모션그래픽 영상을 보고, 어떤 기법으로 만들었는지 살펴보세요.",
};

export default function Page() { return <MotionGallery />; }
