<p align="center">
  <img src="https://feboriq.github.io/document/common/flame.png" width="144" alt="">
</p>
<h1 align="center">FEBORIQ</h1>
<p align="center">
  <strong>Official Website · 페보리큐 공식 홈페이지</strong><br>
  <a href="https://feboriq.github.io/">feboriq.github.io ↗</a>
</p>

## About

페보리큐의 시작과 개발 방향을 소개하는 공식 웹사이트입니다. 방문자는 홈에서 브랜드 이야기를 읽고, [전체 앱 페이지](https://feboriq.github.io/apps/)에서 관심 있는 분야를 골라 소개와 정책 문서를 확인할 수 있습니다.

## Preview

[![페보리큐 공식 홈페이지의 상단 메뉴와 브랜드 소개 화면](docs/homepage.png)](https://feboriq.github.io/)

## Technology

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=222222)
![JSON](https://img.shields.io/badge/JSON-35465C?logo=json&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-08295B?logo=githubpages&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=githubactions&logoColor=white)

## Architecture

홈에 표시할 두 앱과 순서는 `catalog.js`에서 지정합니다. 홈과 전체 앱 페이지는 같은 [공개 데이터](https://feboriq.github.io/document/apps.json)를 읽습니다. [문서 저장소](https://github.com/Feboriq/document)에서 정보를 갱신하고 배포하면 전체 앱 목록과 홈에 선정된 앱의 정보가 자동으로 갱신됩니다.

```mermaid
flowchart LR
    docs["Feboriq/document"] -->|배포| data["/document/apps.json"]
    data -->|브라우저에서 읽기| catalog["catalog.js"]
    catalog --> home["홈 · 대표 항목"]
    catalog --> list["전체 앱 · 분류별 목록"]
    classDef page fill:#08295b,stroke:#08295b,color:#fff
    classDef source fill:#fff3de,stroke:#ff591d,color:#08295b
    class home,list page
    class data source
```

## Structure

```text
├── index.html       홈
├── apps/index.html  전체 앱 페이지
├── catalog.js       데이터 조회와 목록 표시
├── site.css         공통 반응형 스타일
├── docs/            README 미리보기 이미지
└── .github/         자동 검사와 워크플로
```

## Development

저장소 루트에서 실행한 뒤 브라우저로 `http://127.0.0.1:8000/`을 엽니다.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

로컬에서 이미지와 목록까지 확인하려면 같은 서버의 `/document/` 경로에 문서 사이트의 배포 결과물이 필요합니다.

## Deployment

[GitHub Actions](.github/workflows/home.yml)가 링크와 목록 동작을 검사합니다. 검토 후 `main`에 병합하면 GitHub Pages가 저장소 루트에서 사이트를 배포합니다.

<details>
<summary>로컬에서 같은 검사 실행하기</summary>

```sh
python3 -I .github/check.py
node .github/test.mjs
```

</details>

---

<p align="center">
  <a href="https://feboriq.github.io/">Website</a> ·
  <a href="https://feboriq.github.io/document/">Documents</a> ·
  <a href="mailto:kjuns1@naver.com">Contact</a>
  <br>© 2026 FEBORIQ
</p>
