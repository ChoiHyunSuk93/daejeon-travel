# GitHub Pages 배포

## 전제

- 저장소: `ChoiHyunSuk93/daejeon-travel`
- 배포 방식: GitHub Actions artifact 기반 Pages 배포
- Vite base path: `/daejeon-travel/`

## 로컬 검증

```bash
npm install
npm run build
```

빌드가 성공하면 `dist/`가 생성된다. `dist/`는 배포 산출물이며 커밋하지 않는다.

## GitHub 설정

1. GitHub 저장소의 `Settings`로 이동한다.
2. `Pages` 메뉴를 연다.
3. `Build and deployment`의 source를 `GitHub Actions`로 설정한다.

## 배포

```bash
git push origin main
```

`main` 브랜치에 push되면 [.github/workflows/deploy-pages.yml](../../.github/workflows/deploy-pages.yml)이 실행된다.
workflow는 `npm ci`, `npm run build`, Pages artifact upload, Pages deploy 순서로 동작한다.

## 확인

- GitHub 저장소의 `Actions` 탭에서 `Deploy GitHub Pages` workflow가 성공했는지 확인한다.
- 배포 완료 후 Pages URL에서 화면이 열리는지 확인한다.
