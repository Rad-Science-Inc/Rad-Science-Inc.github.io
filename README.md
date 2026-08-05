# 래드사이언스 (Rad Science) 공식 웹사이트

`radscience.ai.kr` — Next.js 정적 사이트, GitHub Pages로 배포.

이 문서는 유지보수 담당자가 코드를 처음 봐도 바로 작업할 수 있도록 개발 환경, 페이지 구조, 코딩 컨벤션, 한/영 다국어 처리 방식, 이미지 자산 경로를 정리한 것입니다.

---

## 1. 개발 환경

### 기술 스택
- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/postcss` 플러그인 방식, 구버전 `@tailwind base/components/utilities` 문법 안 씀)
- **framer-motion** — 스크롤/호버 애니메이션
- **three.js** — 홈페이지 3D 파티클 비주얼 (`components/WovenCanvas.tsx`)
- **@emailjs/browser** — 문의(Contact) 폼 이메일 발송 (백엔드 서버 없이 브라우저에서 직접 발송)
- **Pretendard** 폰트 (한글 본문용), Google Fonts **Play** (로고 워드마크 전용)

### 로컬 실행
```bash
npm ci          # package-lock.json 기준 설치 (npm install 아님, 반드시 ci 사용)
npm run dev     # http://localhost:3000
```

### 빌드
```bash
npm run build   # next.config.ts의 output:"export" 설정에 따라 ./out 폴더에 정적 HTML로 빌드됨
```
> **주의**: 이 프로젝트는 `output: "export"` (정적 export) 모드입니다. Node 서버로 도는 `next start`는 로컬 확인용일 뿐 실제 배포에는 쓰이지 않습니다. API Route, 서버 컴포넌트의 요청별(cookies/headers) 로직 등 서버가 필요한 기능은 사용할 수 없습니다.

### Node 버전
- 로컬에 버전을 고정하는 `.nvmrc`는 없습니다.
- CI(GitHub Actions)는 **Node 20**을 사용합니다 (`.github/workflows/nextjs.yml`). 로컬도 Node 20 이상을 권장합니다.

### 배포 (완전 자동, 수동 배포 없음)
- `main` 브랜치에 push하면 **GitHub Actions**(`.github/workflows/nextjs.yml`)가 자동으로:
  1. `npm ci` → `next build` (아래 환경변수 3개 주입) → `./out` 생성
  2. GitHub Pages로 업로드/배포
- 저장소: [`Rad-Science-Inc/Rad-Science-Inc.github.io`](https://github.com/Rad-Science-Inc/Rad-Science-Inc.github.io) — GitHub Pages 조직 루트 사이트 저장소이며, `public/CNAME`에 지정된 커스텀 도메인 `radscience.ai.kr`로 서빙됩니다.
- **배포 상태 확인**: 저장소의 Actions 탭에서 워크플로 실행 결과 확인.

### 환경 변수 (필수, `.env.example` 없음 — 아래가 유일한 문서)
Contact 폼(`components/Contact.tsx`)이 EmailJS로 메일을 보내는 데 다음 3개가 필요합니다:
```
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
```
- **로컬 개발**: 저장소 루트에 `.env.local` 파일을 만들고 위 3개 값을 채워 넣으세요 (이 파일은 `.gitignore`에 포함되어 커밋되지 않습니다). 값은 [EmailJS 대시보드](https://emailjs.com)에서 확인합니다.
- **운영(CI) 값 변경/교체**: GitHub 저장소 **Settings → Secrets and variables → Actions**에서 동일한 이름의 Secret 3개를 수정합니다. 로컬 `.env.local`을 고쳐도 배포된 사이트에는 반영되지 않으니 주의하세요.
- `NEXT_PUBLIC_` 접두사이므로 빌드 시 클라이언트 번들에 그대로 노출됩니다 — EmailJS는 원래 브라우저에서 직접 호출하는 구조라 의도된 설계입니다.

---

## 2. 페이지 구조 (`app/`, App Router)

| 경로 | 파일 | 내용 |
|---|---|---|
| `/` | `app/page.tsx` | 홈: Hero, 3D 파티클 쇼케이스, 서비스 프로세스 벤토그리드, WhyUs, CTA 배너 |
| `/about` | `app/about/page.tsx` | 회사 소개: 조직도, CEO 커리어, 사업 영역, 협력기관 로고 |
| `/services` | `app/services/page.tsx` | 서비스 소개 (4단계 프로세스 상세) |
| `/contact` | `app/contact/page.tsx` | 문의 폼 (EmailJS 연동) |
| 사용 안 함 | `app/_portfolio/page.tsx` | 포트폴리오 페이지 — **의도적으로 비활성화됨** (아래 참고) |
| — | `app/layout.tsx` | 루트 레이아웃. `<html lang>`, 폰트, JSON-LD, Navbar/Footer, 다국어 Provider 세팅 |
| — | `app/sitemap.ts` | `/sitemap.xml` 자동 생성 (정적 export이므로 `dynamic = "force-static"` 필수) |
| — | `app/icon.png` / `app/apple-icon.png` | 파비콘 / 애플 터치 아이콘 (Next.js 파일 컨벤션, 코드 수정 없이 파일만 교체하면 반영됨) |
| — | `app/opengraph-image.png` | 카카오톡/SNS 공유 시 노출되는 OG 이미지 |

### ⚠️ 포트폴리오 페이지는 왜 안 보이나요?
`app/_portfolio/` 처럼 폴더명 앞에 `_`가 붙으면 Next.js App Router가 **라우팅에서 완전히 제외**합니다 (공식 규칙, 버그 아님). 코드 자체는 멀쩡히 남아 있습니다 (`components/Portfolio.tsx`도 존재). 다시 켜려면:
1. `app/_portfolio` → `app/portfolio` 로 폴더명 변경
2. `components/Navbar.tsx`, `components/Footer.tsx`의 주석 처리된 `/portfolio` 링크 해제
3. `app/page.tsx`의 주석 처리된 `PortfolioHighlights` import/사용 해제
4. `app/sitemap.ts`의 `ROUTES` 배열에 `/portfolio` 추가
5. `public/demos/*.mp4` (호버 시 재생되는 데모 영상, 용량이 커서 `.gitignore` 처리되어 있음 — 로컬에만 존재) 를 다시 커밋하거나 별도 호스팅으로 옮기기

---

## 3. 컴포넌트 구조 (`components/`)

| 파일 | 역할 |
|---|---|
| `Navbar.tsx` | 상단 네비게이션, 로고, 한/영 언어 토글, 모바일 햄버거 메뉴 |
| `Footer.tsx` | 하단 푸터 (링크, 연락처, 사업자 정보) |
| `Hero.tsx` | 홈 상단 히어로 (배경 영상 `public/videos/hero-bg.mp4`) |
| `About.tsx` | 회사소개 페이지 본문 (조직도/팀 사진, 연혁, 협력기관) |
| `Services.tsx` | 서비스 페이지 본문 |
| `Contact.tsx` | 문의 폼 + EmailJS 발송 로직 |
| `Portfolio.tsx` | 포트폴리오 페이지 본문 (현재 라우팅 비활성 상태) |
| `PageHeader.tsx` | about/services/contact/portfolio 공통 상단 배너 |
| `IconBadge.tsx` | 재사용 아이콘 배지 (크기/스타일 프리셋) |
| `ParticlesBackground.tsx` | PageHeader 뒤 파티클 배경 효과 (Canvas) |
| `SiteBackground.tsx` | 전체 페이지 뒤에 고정되는 배경 그라데이션/그리드 |
| `WovenCanvas.tsx` | three.js 3D 파티클 비주얼 (홈 전용) |
| `landing/ParticleShowcase.tsx` | 홈: WovenCanvas + 키워드 뱃지 섹션 |
| `landing/ProcessBento.tsx` | 홈: 서비스 4단계 벤토그리드 |
| `landing/WhyUs.tsx` | 홈: 강점/차별점 섹션 |
| `landing/CtaBanner.tsx` | 홈: 하단 상담 신청 CTA |

**현재 사용되지 않는(orphaned) 컴포넌트** — 삭제하지 말고 참고만 하세요, 향후 재사용 가능성 있음:
- `HeroFlow.tsx` — 어디서도 import되지 않음
- `landing/ServicesPreview.tsx` — 다국어 미적용(한글 하드코딩), `ProcessBento.tsx`로 대체된 것으로 보임
- `landing/PortfolioHighlights.tsx` — 포트폴리오 비활성화와 함께 주석 처리됨

---

## 4. 한/영 다국어(i18n) 처리 방식

**외부 라이브러리(next-intl 등) 없이 직접 구현한 Context + 사전(dictionary) 방식**입니다. 관련 파일은 모두 `lib/i18n/`에 있습니다.

- **`lib/i18n/dictionaries.ts`** — 유일한 번역 소스. `{ ko: {...}, en: {...} }` 형태의 객체 하나에 모든 텍스트가 들어 있습니다 (nav, hero, about, services, contact, footer 등 섹션별로 중첩).
- **`lib/i18n/LanguageContext.tsx`** — `LanguageProvider`가 현재 언어(`lang`)와 `dict`(선택된 언어의 사전)를 Context로 제공. `useLanguage()` 훅으로 어디서든 꺼내 씁니다.
- **`lib/i18n/constants.ts`** — `LOCALES = ["ko", "en"]`, 기본값 `FALLBACK_LOCALE = "ko"`, 쿠키 이름 `rad_lang`.
- **`lib/i18n/server.ts`** — `resolveInitialLocale()`는 **항상 `"ko"`를 반환**합니다. 정적 export는 요청별 서버가 없어 쿠키를 미리 읽을 수 없기 때문에, 빌드 시점엔 무조건 한국어로 렌더링하고 브라우저에서 로드된 직후 `LanguageContext`가 쿠키(`rad_lang`) 또는 브라우저 언어 설정을 보고 실제 언어로 교체합니다.
  → **즉, JS 없이 접속하는 크롤러/사용자는 항상 한국어 버전만 보게 됩니다.** (한국 시장이 메인이라 의도된 동작)

### 새 번역 문구 추가하는 법
`lib/i18n/dictionaries.ts`에서 **`ko`와 `en` 두 블록에 동일한 키를 각각 추가**하세요.
```ts
export const dictionaries = {
  ko: { ..., myNewSection: { title: "제목" } },
  en: { ..., myNewSection: { title: "Title" } },
};
```
그 다음 컴포넌트에서:
```tsx
const { dict } = useLanguage();
<p>{dict.myNewSection.title}</p>
```
> **주의**: 타입 체크가 `ko`쪽 형태 기준으로만 이뤄져서, `en` 쪽에 같은 키를 빠뜨려도 TypeScript가 에러를 내지 않습니다. **키를 추가할 땐 반드시 두 블록 모두 손으로 맞춰야 합니다.** (자동 번역/동기화 없음 — 실제로 과거에 영문이 구버전 그대로 남아있던 걸 한글에 맞춰 수동으로 동기화한 이력이 있습니다.)

### 새 페이지를 두 언어로 추가하는 법
1. `app/새경로/page.tsx` 생성 (`app/about/page.tsx`를 템플릿으로 복사 — `PageHeader` + 본문 컴포넌트 + `generateMetadata()` 패턴)
2. `dictionaries.ts`의 `ko`/`en` 양쪽에 해당 페이지용 키(및 `pageHeaders.새경로`) 추가
3. `Navbar.tsx`, `Footer.tsx`의 내비게이션 배열에 링크 추가
4. `app/sitemap.ts`의 `ROUTES` 배열에 경로 추가

---

## 5. 스타일 컨벤션

- **Tailwind CSS v4**, `tailwind.config.ts`에 브랜드 컬러 확장:
  - `primary.600` = `#0066CC` (메인 브랜드 블루)
  - `accent` = `#00AAFF` (보조 블루/시안)
  - `navy` = `#001a3d`
  - 다만 실제 컴포넌트 대부분은 위 커스텀 토큰 대신 Tailwind 기본 팔레트(`blue-600`, `slate-*`, `gray-*` 등)를 직접 사용합니다. 브랜드 컬러를 정확히 맞추고 싶으면 `#0066CC` / `#00AAFF`를 기준으로 하세요.
- **폰트**: 본문은 Pretendard(`lib/fonts.ts`, 가변 폰트, 한글 최적화), 로고 워드마크("Rad **Science**" 텍스트)만 Google Fonts의 **Play** 서체 사용.
- **`app/globals.css`**: Tailwind v4 신문법(`@import "tailwindcss";`), 커스텀 애니메이션 키프레임(`fade-up`, `float`, `gradient-shift` 등), `.glass-card`(글래스모피즘), `.section-reveal`/`.reveal-item`(스크롤 시 나타나는 효과 — IntersectionObserver로 각 섹션 컴포넌트에서 개별 구현, 별도 라이브러리 없음) 정의.

---

## 6. 이미지/정적 자산 경로 (`public/`)

```
public/
├── CNAME                     # "radscience.ai.kr" — 커스텀 도메인 설정, 수정 금지
├── robots.txt
├── videos/hero-bg.mp4        # 홈 히어로 배경 영상 (Hero.tsx)
├── demos/                    # ⚠️ .gitignore 처리됨 (용량 큼, 로컬에만 존재)
│   ├── APT_Demo.mp4          #    포트폴리오 페이지용 호버 데모 영상 (현재 비활성 페이지)
│   └── GVPT_Demo.mp4
└── images/
    ├── logo.png               # ✅ 현재 사용 중인 메인 로고 (Navbar/Footer/About/JSON-LD)
    ├── logo-blue.png          # 예전 로고 (더 이상 코드에서 참조 안 함, 보관용)
    ├── logo-gold.png          # 골드 톤 대체 로고 (아직 미사용, 보관용)
    ├── logo_line.svg          # 라인아트 로고 (아직 미사용, 보관용)
    ├── about/                 # 팀 프로필 사진 — 파일명 규칙: 이름_성.jpeg
    │   ├── jin_cho.jpeg       #   CEO
    │   ├── seongho_cho.jpeg
    │   ├── jay_kim.jpeg
    │   └── kijin_yeom.jpeg    #   순서가 About.tsx의 조직도 배열 순서와 정확히 일치해야 함
    ├── process/               # 서비스 4단계 프로세스 이미지 — 파일명 규칙: NN-슬러그.jpeg
    │   ├── 01-software.jpeg
    │   ├── 02-deep-learning.jpeg
    │   ├── 03-data-pipeline.jpeg
    │   └── 04-collaboration.jpeg   # 순서가 dict.services.items 배열 순서와 일치해야 함
    └── partners/              # 협력기관 로고 — 파일명 규칙: 기관명(소문자)
        ├── wisconsin.png
        ├── hanyang.png
        ├── manitoba.svg
        ├── iowa.svg
        └── xandar-kardian.png
```

**앱 파비콘/OG 이미지** (Next.js 파일 컨벤션, `public/`이 아닌 `app/`에 위치 — 파일만 같은 이름으로 교체하면 코드 수정 없이 자동 반영):
- `app/icon.png` — 브라우저 탭 파비콘
- `app/apple-icon.png` — iOS 홈 화면 아이콘
- `app/opengraph-image.png` — 카카오톡 등 링크 공유 시 미리보기 이미지

> **로고를 교체하고 싶을 때**: `public/images/logo.png`와 `app/icon.png`, `app/apple-icon.png` 세 파일을 같은 이름으로 덮어쓰면 됩니다. 이 프로젝트는 `next/image`를 쓰지 않고(순수 `<img>` 태그) 이미지 최적화 없이 그대로 서빙하므로, 웹용으로 미리 적절히 압축/리사이즈된 파일을 넣는 게 좋습니다.

**주의**: `public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`는 `create-next-app` 초기 생성 시 남은 미사용 샘플 파일입니다. 코드 어디에서도 참조하지 않으니 삭제해도 안전합니다.

---

## 7. SEO / 메타데이터

- 사이트 기본 URL은 `https://radscience.ai.kr`로 **`app/layout.tsx`와 `app/sitemap.ts` 두 곳에 각각 하드코딩**되어 있습니다 (공유 상수 없음 — 도메인이 바뀌면 두 파일 모두 수정 필요).
- `app/layout.tsx`: 기본 메타데이터(title 템플릿, OG, Twitter 카드), Google/Naver/Bing 사이트 인증 메타 태그, JSON-LD `Organization` 구조화 데이터.
- 각 하위 페이지(`about`/`services`/`contact`)는 `generateMetadata()`에서 `title.absolute`를 써서 상위 title 템플릿과 브랜드명이 중복되지 않게 처리합니다.
- `app/sitemap.ts`가 빌드 시 `/sitemap.xml`을 자동 생성 (현재 `/portfolio`는 비활성 상태라 목록에서 제외).
- `public/robots.txt`에 사이트맵 경로 및 Daum 웹마스터 인증 코드 포함.

---

## 8. 자주 하는 작업 요약

| 하고 싶은 것 | 어디를 고치나 |
|---|---|
| 텍스트(한/영) 수정 | `lib/i18n/dictionaries.ts` (ko/en 둘 다) |
| 로고 교체 | `public/images/logo.png`, `app/icon.png`, `app/apple-icon.png` |
| 협력기관 로고 추가 | `public/images/partners/`에 파일 추가 + `About.tsx`/사전의 `partners.items`에 항목 추가 |
| 팀원 사진/소개 변경 | `public/images/about/이름_성.jpeg` + `About.tsx` 조직도 배열 |
| 새 페이지 추가 | 2장, 4장 "새 페이지 추가하는 법" 참고 |
| EmailJS 키 교체 | 로컬: `.env.local` / 운영: GitHub 저장소 Settings → Secrets |
| 포트폴리오 페이지 재활성화 | 2장 "포트폴리오 페이지" 항목 참고 |
