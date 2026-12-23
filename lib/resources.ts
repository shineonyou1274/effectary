export const RESOURCE_CATEGORIES = ["전체", "색상·조합", "폰트", "이미지·이모지", "아바타", "배우기"] as const;
export const RESOURCES = [
  { name: "Adobe Color", category: "색상·조합", mark: "◐", description: "색상 테마와 어울리는 조합을 찾을 때", how: "원하는 분위기의 테마를 고르고 색상 코드를 가져오세요.", url: "https://color.adobe.com/", type: "웹 도구" },
  { name: "Google Fonts", category: "폰트", mark: "Aa", description: "한글·영문 웹폰트를 함께 고를 때", how: "미리보기 문장을 입력하고 굵기를 고른 뒤 웹 연결 코드나 폰트 파일을 사용하세요.", url: "https://fonts.google.com/", type: "웹폰트·다운로드" },
  { name: "눈누", category: "폰트", mark: "가", description: "한글 제목과 본문에 맞는 서체를 찾을 때", how: "한글 문장으로 비교한 뒤 해당 서체의 사용 범위와 웹폰트 코드를 확인하세요.", url: "https://noonnu.cc/", type: "한글 폰트 검색" },
  { name: "Unsplash", category: "이미지·이모지", mark: "▧", description: "배경이나 콘텐츠에 쓸 사진을 찾을 때", how: "주제로 검색하고 필요한 크기를 내려받으세요. 사용 조건은 원문에서 확인하세요.", url: "https://unsplash.com/", type: "사진" },
  { name: "unDraw", category: "이미지·이모지", mark: "✳", description: "설명 화면에 어울리는 일러스트가 필요할 때", how: "일러스트와 강조색을 고른 뒤 SVG 또는 PNG를 가져오세요.", url: "https://undraw.co/illustrations", type: "일러스트" },
  { name: "Google Noto Emoji", category: "이미지·이모지", mark: "☺", description: "Google 스타일 이모지 파일이 필요할 때", how: "공식 저장소에서 SVG·PNG 자산과 라이선스를 확인하세요. 문자 복사와 이미지 파일은 달라요.", url: "https://github.com/googlefonts/noto-emoji", type: "SVG·PNG·폰트" },
  { name: "DiceBear", category: "아바타", mark: "◉", description: "여러 사람의 프로필 이미지를 일관되게 만들 때", how: "스타일과 설정을 고르고 아바타를 생성하세요. 스타일별 이용 조건을 확인하세요.", url: "https://www.dicebear.com/", type: "생성기·API" },
  { name: "React Kawaii", category: "아바타", mark: "♡", description: "표정이 있는 귀여운 캐릭터를 앱에 넣을 때", how: "React에서 캐릭터 컴포넌트의 표정·색상·크기를 설정하는 개발용 도구입니다.", url: "https://github.com/elizabetdev/react-kawaii", type: "React 라이브러리" },
  { name: "React Nice Avatar", category: "아바타", mark: "◡", description: "얼굴·머리·의상을 조합한 프로필이 필요할 때", how: "프로젝트 문서의 온라인 편집기에서 먼저 체험하고, 앱에는 React 컴포넌트로 넣으세요.", url: "https://github.com/dapi-labs/react-nice-avatar", type: "편집기·React" },
  { name: "Notion Faces", category: "아바타", mark: "✎", description: "Notion 공식 초상화 도구를 찾을 때", how: "공식 안내에서 초상화 만들기로 이동해 얼굴과 소품을 조합하세요.", url: "https://www.notion.com/help/notion-faces", type: "Notion 공식" },
  { name: "Notion Avatar Maker", category: "아바타", mark: "◎", description: "Notion풍 아바타를 만드는 별도 도구", how: "얼굴·머리·소품을 조합해 사용하세요. Notion 공식 서비스와는 별개 프로젝트입니다.", url: "https://notion-avatar.app/", type: "커뮤니티 도구" },
  { name: "Bootstrap", category: "배우기", mark: "B", description: "준비된 버튼·카드·메뉴로 웹 화면을 만들 때", how: "아래 시작 예제를 복사해서 index.html로 저장한 뒤 브라우저에서 열어보세요.", url: "https://getbootstrap.com/docs/5.3/getting-started/introduction/", type: "UI 부품 도구" },
  { name: "Codecademy", category: "배우기", mark: "</>", description: "코드를 직접 입력하면서 웹 제작을 배울 때", how: "HTML & CSS부터 시작해 페이지 구조와 꾸미기를 익히세요. 강좌별 이용 범위는 사이트에서 확인하세요.", url: "https://www.codecademy.com/", type: "코딩 학습" },
];
const sitesBase = "https://sites.google.com/u/0/d/1ZDJz53Ch6o-LEhpBS-Zpv1Ti7CSMYYcd/p/";
export const MY_AVATAR_LINKS = [
  { name: "avatar preview", url: sitesBase + "1bwtaJjE7oPrGDfHtsvzMjwWKHZDIEigj/preview" },
  { name: "dicebear", url: sitesBase + "1k5JtNvIIkwrXIUwvjt69-l121rzafSlD/preview" },
  { name: "react kawaii", url: sitesBase + "1gsfmz5gWi8sPtV4qPI3sP6GrO21jVJbC/preview" },
  { name: "react nice avatar", url: sitesBase + "1u257xzlaTnuFT1Cnu8yOCZCmpR4_DDbm/preview" },
  { name: "notion avatar", url: sitesBase + "1jEtIjUWj0BHfUXu-llpCVprkjUi6oBVO/preview" },
];
export const PALETTES = [
  { name: "차분한 라벤더", mood: "포트폴리오 · 자료실", colors: ["#FAF8FC", "#FFFFFF", "#302538", "#71578C"] },
  { name: "맑은 블루", mood: "교육 · 업무", colors: ["#F1F6FC", "#FFFFFF", "#172B45", "#245CA8"] },
  { name: "따뜻한 테라코타", mood: "브랜드 · 라이프스타일", colors: ["#FCF5EE", "#FFFFFF", "#3C2A21", "#A0442D"] },
  { name: "깊은 포레스트", mood: "기록 · 웰니스", colors: ["#F1F6F0", "#FFFFFF", "#24372B", "#356744"] },
];
export const FONT_PAIRS = [
  { name: "또렷한 안내", heading: "Noto Sans KR", body: "Noto Sans KR", reason: "한 서체의 굵기로 제목과 본문 구분", fallback: "sans-serif" },
  { name: "차분한 읽기", heading: "Noto Serif KR", body: "Noto Sans KR", reason: "명조 제목 + 고딕 본문", fallback: "serif" },
  { name: "따뜻한 기록", heading: "Gowun Batang", body: "Noto Sans KR", reason: "부드러운 제목 + 단정한 본문", fallback: "serif" },
];
export const BOOTSTRAP_STARTER = `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>나의 첫 Bootstrap 화면</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
</head>
<body class="bg-light">
  <main class="container py-5">
    <h1 class="mb-3">반가워요, 나의 첫 웹페이지!</h1>
    <p>아래 버튼을 누르면 안내가 펼쳐집니다.</p>
    <button class="btn btn-primary" type="button" data-bs-toggle="collapse" data-bs-target="#hello" aria-expanded="false" aria-controls="hello">안내 열기</button>
    <div class="collapse mt-3" id="hello">
      <div class="card card-body">글자와 버튼 색상부터 바꿔보세요.</div>
    </div>
  </main>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
</body>
</html>`;
