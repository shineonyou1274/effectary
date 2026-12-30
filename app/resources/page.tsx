import type { Metadata } from "next";
import ResourceLibrary from "./resource-library";
export const metadata: Metadata = { title: "디자인 자료실 · Effectary", description: "색상 조합, 한글 폰트, 이미지·이모지, 아바타, 디자인 시스템 사례와 Bootstrap 시작 가이드." };
export default function Page() { return <ResourceLibrary />; }
