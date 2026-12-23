export type BrandProfile = {
  accent: string; surface: string; ink: string; radius: number;
  font: "sans" | "serif" | "mono"; title: string; traits: string[];
};

// Independently authored study presets, not a copy of a vendor's component kit.
export const BRAND_PROFILES: Record<string, BrandProfile> = {
  shinhan: { accent: "#0046ff", surface: "#f3f6fc", ink: "#17243b", radius: 12, font: "sans", title: "새로운 소식을 확인하세요", traits: ["점·숫자·텍스트 유형 구분", "최대 99+ · 읽으면 해제", "배지는 클릭 영역에 포함"] },
  mui: { accent: "#1976d2", surface: "#f5f8fc", ink: "#182536", radius: 4, font: "sans", title: "프로젝트 시작하기", traits: ["버튼의 강조 단계", "외곽선 입력 필드", "상태 피드백"] },
  bootstrap: { accent: "#7952b3", surface: "#f8f7fb", ink: "#292433", radius: 6, font: "sans", title: "자주 묻는 질문", traits: ["접고 펼치는 정보", "명확한 테두리", "간결한 폼 구성"] },
  chakra: { accent: "#087f79", surface: "#f3faf8", ink: "#163c39", radius: 10, font: "sans", title: "아이디어가 자라는 공간", traits: ["조합 가능한 카드", "의미 있는 상태 색상", "서비스 중심 레이아웃"] },
  material: { accent: "#6750a4", surface: "#f5f1fa", ink: "#282331", radius: 24, font: "sans", title: "나를 위한 작은 루틴", traits: ["큰 둥근 면", "톤이 다른 컨테이너", "알약형 액션"] },
  toss: { accent: "#3182f6", surface: "#f4f6f8", ink: "#202632", radius: 20, font: "sans", title: "내 자산 한눈에", traits: ["숫자 중심 위계", "단일 블루 강조", "여유 있는 행 간격"] },
  apple: { accent: "#007aff", surface: "#f2f2f7", ink: "#202124", radius: 14, font: "sans", title: "나의 하루", traits: ["그룹형 설정 목록", "얇은 구분선", "명확한 토글 상태"] },
  kakao: { accent: "#fee500", surface: "#fffbee", ink: "#252020", radius: 12, font: "sans", title: "좋은 시작, 함께", traits: ["옐로 포인트", "짙은 레이블", "단순한 로그인 흐름"] },
  carbon: { accent: "#0f62fe", surface: "#f4f4f4", ink: "#161616", radius: 0, font: "mono", title: "운영 현황", traits: ["직각 그리드", "정보 밀도", "모노스페이스 수치"] },
  spectrum: { accent: "#5258e4", surface: "#e9e9ed", ink: "#26262b", radius: 6, font: "sans", title: "새로운 아이디어", traits: ["도구 패널 구조", "중립적인 작업대", "선명한 선택 상태"] },
  atlassian: { accent: "#0c66e4", surface: "#f5f6f8", ink: "#172b4d", radius: 5, font: "sans", title: "함께 만드는 프로젝트", traits: ["상태별 칸반", "작은 라벨", "협업 중심 구성"] },
  fluent: { accent: "#0f6cbd", surface: "#edf2f8", ink: "#242424", radius: 8, font: "sans", title: "오늘의 할 일", traits: ["반투명 패널", "가벼운 그림자", "선택 강조선"] },
  polaris: { accent: "#303030", surface: "#f1f1f1", ink: "#202223", radius: 8, font: "sans", title: "스토어 운영", traits: ["촘촘한 관리 화면", "상태 배지", "차분한 액션 버튼"] },
  base: { accent: "#151515", surface: "#f5f5f4", ink: "#141414", radius: 4, font: "sans", title: "어디로 떠날까요?", traits: ["흑백 대비", "굵은 헤드라인", "지도와 경로 중심"] },
  backpack: { accent: "#0062e3", surface: "#eff5fc", ink: "#05203c", radius: 12, font: "sans", title: "다음 여행을 찾아서", traits: ["검색 패널 중심", "항공편 정보 위계", "선명한 블루 액션"] },
  dropbox: { accent: "#0061ff", surface: "#f7f5f2", ink: "#1e1919", radius: 2, font: "sans", title: "팀의 아이디어를 모으다", traits: ["큰 타이포", "블록형 컬러", "파일 중심 그리드"] },
};

export const DEMO_FONTS = {
  sans: '"Segoe UI", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',
  serif: 'Georgia, "Batang", serif',
  mono: '"Cascadia Code", Consolas, "Malgun Gothic", monospace',
};
