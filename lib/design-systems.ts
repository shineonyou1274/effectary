export type DesignSystem = {
  id: string; brand: string; ko: string; name: string; description: string;
  region: "국내" | "해외"; kind: "디자인 시스템" | "UI 가이드" | "브랜드 가이드";
  industry: string; tone: "블루" | "퍼플" | "옐로" | "모노";
  color: string; background: string; tags: string[]; url: string;
};

// Curated from the user's references; destinations checked on 2026-09-12.
// Colors are editorial card treatments, not official design tokens.
export const DESIGN_SYSTEMS: DesignSystem[] = [
  { id: "shinhan", brand: "Shinhan", ko: "신한 솔리드 배지", name: "SOLID · Badge", description: "점·숫자·텍스트 배지와 읽음 처리, 99+ 표시를 직접 체험하세요.", region: "국내", kind: "디자인 시스템", industry: "금융", tone: "블루", color: "#0046ff", background: "#f3f6fc", tags: ["배지", "알림", "접근성"], url: "https://ux.shinhan.com/155fe4737/p/45f2c2-badge-" },
  { id: "mui", brand: "MUI", ko: "머티리얼 유아이", name: "Material UI", description: "입력 폼과 버튼의 강조 단계를 조합한 프로젝트 생성 화면.", region: "해외", kind: "UI 가이드", industry: "개발 도구", tone: "블루", color: "#1976d2", background: "#f5f8fc", tags: ["버튼", "입력", "컴포넌트"], url: "https://mui.com/" },
  { id: "bootstrap", brand: "Bootstrap", ko: "부트스트랩", name: "Accordion & Forms", description: "질문을 접고 펼치며 긴 내용을 정리하는 도움말 화면.", region: "해외", kind: "UI 가이드", industry: "개발 도구", tone: "퍼플", color: "#7952b3", background: "#f8f7fb", tags: ["아코디언", "폼", "컴포넌트"], url: "https://getbootstrap.com/docs/5.3/components/accordion/" },
  { id: "chakra", brand: "Chakra UI", ko: "차크라", name: "Chakra Workspace", description: "카드·상태·진행률을 조합한 프로젝트 워크스페이스 예시.", region: "해외", kind: "UI 가이드", industry: "개발 도구", tone: "블루", color: "#087f79", background: "#f3faf8", tags: ["워크스페이스", "카드", "컴포넌트"], url: "https://chakra-ui.com/" },
  { id: "material", brand: "Google", ko: "구글", name: "Material Design 3", description: "컴포넌트와 색상 체계를 함께 살펴보는 구글의 디자인 시스템.", region: "해외", kind: "디자인 시스템", industry: "플랫폼", tone: "퍼플", color: "#6750a4", background: "#f0ebfa", tags: ["컴포넌트", "컬러", "모바일"], url: "https://m3.material.io/" },
  { id: "toss", brand: "Toss", ko: "토스", name: "Toss Design System", description: "앱인토스의 공통 UI와 컴포넌트 사용법을 안내하는 TDS 문서.", region: "국내", kind: "디자인 시스템", industry: "금융", tone: "블루", color: "#2469df", background: "#edf4ff", tags: ["모바일", "컴포넌트", "앱인토스"], url: "https://developers-apps-in-toss.toss.im/design/components.html" },
  { id: "apple", brand: "Apple", ko: "애플", name: "Human Interface Guidelines", description: "Apple 플랫폼에서 화면과 상호작용을 설계할 때 참고하는 가이드.", region: "해외", kind: "UI 가이드", industry: "플랫폼", tone: "모노", color: "#303238", background: "#f0f1f3", tags: ["인터랙션", "접근성", "모바일"], url: "https://developer.apple.com/design/human-interface-guidelines/" },
  { id: "kakao", brand: "Kakao", ko: "카카오", name: "카카오 로그인 디자인 가이드", description: "카카오 로그인 버튼의 색상, 구성, 배치 규칙을 확인하는 가이드.", region: "국내", kind: "UI 가이드", industry: "플랫폼", tone: "옐로", color: "#594500", background: "#fff6c4", tags: ["로그인", "버튼", "브랜드"], url: "https://developers.kakao.com/docs/ko/kakaologin/design-guide" },
  { id: "carbon", brand: "IBM", ko: "아이비엠", name: "Carbon Design System", description: "업무용 제품의 화면 구성과 재사용 가능한 UI를 살펴보는 시스템.", region: "해외", kind: "디자인 시스템", industry: "업무·협업", tone: "블루", color: "#0f62d6", background: "#edf3fc", tags: ["컴포넌트", "접근성", "데이터"], url: "https://carbondesignsystem.com/" },
  { id: "spectrum", brand: "Adobe", ko: "어도비", name: "Spectrum", description: "Adobe 제품의 공통 경험을 위한 디자인 원칙과 UI 리소스.", region: "해외", kind: "디자인 시스템", industry: "디자인·콘텐츠", tone: "퍼플", color: "#7654b3", background: "#f3eefb", tags: ["컴포넌트", "컬러", "접근성"], url: "https://spectrum.adobe.com/" },
  { id: "atlassian", brand: "Atlassian", ko: "아틀라시안", name: "Atlassian Design System", description: "협업 제품의 일관된 UI를 위한 컴포넌트와 디자인 기준.", region: "해외", kind: "디자인 시스템", industry: "업무·협업", tone: "블루", color: "#235dc3", background: "#edf2ff", tags: ["컴포넌트", "토큰", "협업"], url: "https://atlassian.design/" },
  { id: "fluent", brand: "Microsoft", ko: "마이크로소프트", name: "Fluent 2", description: "Microsoft의 제품 경험을 연결하는 디자인 언어와 리소스.", region: "해외", kind: "디자인 시스템", industry: "플랫폼", tone: "블루", color: "#176fa9", background: "#eaf5fa", tags: ["컴포넌트", "접근성", "플랫폼"], url: "https://fluent2.microsoft.design/" },
  { id: "polaris", brand: "Shopify", ko: "쇼피파이", name: "Polaris", description: "Shopify 앱 인터페이스를 위한 Polaris 컴포넌트 레퍼런스.", region: "해외", kind: "디자인 시스템", industry: "커머스", tone: "모노", color: "#24483b", background: "#eef4ee", tags: ["커머스", "컴포넌트", "앱"], url: "https://shopify.dev/docs/api/polaris" },
  { id: "base", brand: "Uber", ko: "우버", name: "Base", description: "Uber의 제품을 구성하는 공통 디자인 언어를 살펴보는 자료.", region: "해외", kind: "디자인 시스템", industry: "여행·이동", tone: "모노", color: "#242424", background: "#f0efec", tags: ["플랫폼", "UI", "이동"], url: "https://base.uber.com/" },
  { id: "backpack", brand: "Skyscanner", ko: "스카이스캐너", name: "Backpack", description: "여행 서비스의 화면을 위한 Skyscanner의 디자인 시스템.", region: "해외", kind: "디자인 시스템", industry: "여행·이동", tone: "블루", color: "#1665ba", background: "#ebf4ff", tags: ["여행", "컴포넌트", "웹"], url: "https://backpack.github.io/" },
  { id: "dropbox", brand: "Dropbox", ko: "드롭박스", name: "Dropbox Brand Guidelines", description: "Dropbox의 브랜드 표현과 시각적 아이덴티티를 참고하는 가이드.", region: "해외", kind: "브랜드 가이드", industry: "업무·협업", tone: "블루", color: "#245adb", background: "#edf1ff", tags: ["브랜드", "시각 언어", "아이덴티티"], url: "https://brand.dropbox.com/" },
];

export const REFERENCES = [
  { title: "Design Systems Repo", description: "디자인 시스템·스타일 가이드 모음", url: "https://designsystemsrepo.com/design-systems/" },
  { title: "Chakra · Showcase", description: "실제 서비스 화면을 보여주는 쇼케이스 구성 참고", url: "https://chakra-ui.com/showcase" },
  { title: "신한 UX", description: "사용자가 제공한 신한 UX 자료 링크", url: "https://ux.shinhan.com/155fe4737/p/260a2b-%20KRDS" },
  { title: "Bootstrap · Components", description: "Bootstrap 아코디언과 컴포넌트 문서", url: "https://getbootstrap.com/docs/5.3/components/accordion/" },
];
