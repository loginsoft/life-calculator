# Netlify: Git 연결(Import from Git) 가이드

이 문서는 Netlify에서 GitHub 저장소를 직접 연결하여 빌드 & 배포하는 방법을 단계별로 안내합니다. 화면의 버튼 이름과 위치를 가능한 한 정확히 적었습니다.

---

## 요약
- Netlify UI → **New site** → **Import from Git** → **GitHub**
- 빌드 설정: `npm run build`
- Publish directory: `.next`
- 환경 변수: `NODE_VERSION=20` (필요 시 추가)

아래의 단계별 지침을 따라하세요.

## 1단계 — Netlify에 로그인
1. https://app.netlify.com 에 접속 후 로그인합니다.
2. 로그인 후 대시보드에서 오른쪽 상단 또는 중앙에 보이는 **New site** 또는 **Add new site** 버튼을 찾습니다.

## 2단계 — 저장소 가져오기(Import from Git)
1. **New site** 클릭 → 나타나는 페이지에서 **Import from Git** 섹션으로 이동합니다.
2. Git 제공자 버튼들 중 **GitHub** 버튼을 클릭합니다. (버튼은 보통 'GitHub', 'GitLab', 'Bitbucket' 등으로 나열되어 있습니다.)
3. 처음 연결하는 경우 Netlify가 GitHub 계정 접근 권한을 요청합니다. **Authorize**(또는 Allow) 버튼을 눌러 권한을 부여하세요.

참고 이미지: Netlify의 'Let's create your new project' 화면에서 가운데에 있는 **GitHub** 버튼을 클릭합니다.

## 3단계 — 저장소 선택
1. 권한을 부여하면 Netlify가 GitHub 저장소 목록을 불러옵니다.
2. 배포할 저장소(예: `life-calculator`)를 선택합니다.
3. 브랜치 선택은 보통 `main` 또는 `master`를 선택합니다.

## 4단계 — 빌드 설정 (Site settings)
Import 설정 화면에서 다음 필드를 채웁니다.

- **Build command**: `npm run build`
- **Publish directory**: `.next`
- **Base directory**: 비워둡니다(또는 저장소 루트가 아니라면 해당 경로)

환경 변수(Env vars)를 추가하려면 `Environment variables` 또는 `Advanced build settings` 섹션에서 다음을 추가하세요:

- `NODE_VERSION` = `20`

예: Build command 칸에 `npm run build`를 입력하고, Publish directory에 `.next` 입력.

> 주의: App Router(Next.js app/)를 사용하는 경우 Netlify에서 Next.js 플러그인이나 최신 빌드 환경을 사용해야 합니다. `.next`를 퍼블리시 디렉토리로 설정하면 Netlify가 빌드 후 `.next`를 업로드합니다.

## 5단계 — 배포 시작
1. 설정을 저장한 뒤 **Deploy site** 버튼을 클릭합니다.
2. Netlify가 저장소를 체크아웃하고 `npm ci` → `npm run build`를 수행한 뒤 배포를 진행합니다.

## 6단계 — Site ID와 토큰(자동화용)
CI/CD 자동화(예: GitHub Actions에서 `netlify deploy`)를 하려면 다음 두 값이 필요합니다.

- **NETLIFY_AUTH_TOKEN** (Personal Access Token)
  - Netlify 우측 상단 사용자 메뉴 → **User settings** → **Applications** → **Personal access tokens** → `New access token` 생성
  - 생성된 토큰을 복사해 GitHub 저장소의 Secrets에 `NETLIFY_AUTH_TOKEN`으로 저장하세요.

- **NETLIFY_SITE_ID**
  - Netlify 사이트 대시보드 → 배포된 사이트 선택 → **Site settings** → **Site information** 항목에서 `Site ID`를 복사
  - 이 값을 GitHub Secrets에 `NETLIFY_SITE_ID`로 추가하세요.

## 7단계 — 권장 GitHub Secrets 설정
1. GitHub 저장소 → `Settings` → `Secrets and variables` → `Actions` → `New repository secret`
2. 다음 두 값을 추가:
   - `NETLIFY_AUTH_TOKEN` : Netlify Personal Access Token
   - `NETLIFY_SITE_ID` : Site ID

## 8단계 — 배포 확인 및 로그
1. Netlify 대시보드에서 해당 사이트의 **Deploys** 탭으로 이동하면 빌드 로그를 확인할 수 있습니다.
2. 빌드 실패 시 로그의 마지막 오류 메시지를 확인하고, 의존성 문제면 `package.json`/`node` 버전, 스크립트 문제면 `build command`를 점검하세요.

## 빠른 문제해결 팁
- `next.config.js`에 `experimental.appDir` 같은 deprecated 옵션이 있으면 제거하세요.
- 모듈 경로 에러가 나면 `import` 경로를 점검하세요 (App Router에서 상대경로 혼란 주의).
- Netlify 빌드 환경에서 `NODE` 버전이 맞지 않으면 `build.environment` 또는 `NODE_VERSION` 환경변수로 조정하세요.

## Netlify 대신 GitHub Actions로 deploy(대체 방법)
앞서 프로젝트에 추가한 `.github/workflows/netlify-deploy.yml`은 GitHub Actions가 `npm run build`한 다음 `npx netlify deploy`로 `.next`를 업로드합니다. 이 방식을 쓰려면 `NETLIFY_AUTH_TOKEN`과 `NETLIFY_SITE_ID`를 GitHub Secrets에 추가하면 됩니다.

---

필요하시면 제가 이 문서를 한국어로 더 상세히(스크린샷 예시 포함) 편집하거나, 직접 Netlify UI에서 복사해 넣을 수 있도록 스크린샷 예시 이미지를 만들어 드리겠습니다. 어떤 형식으로 추가할까요? 
