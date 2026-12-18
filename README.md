# FEBORIQ 공식 홈페이지

[**feboriq.github.io**](https://feboriq.github.io/)는 페보리큐의 시작과 개발 방향을 소개하고, 방문자가 앱별 소개와 정책 문서를 찾아볼 수 있도록 만든 웹사이트입니다.

이 저장소에서 홈페이지의 화면 구성, 디자인, 탐색 기능을 관리합니다. HTML, CSS, JavaScript로 구성된 정적 사이트이며 GitHub Pages에서 별도 빌드 과정 없이 배포합니다.

## 페이지 구성

| 페이지 | 역할 | 소스 |
| --- | --- | --- |
| [홈](https://feboriq.github.io/) | 브랜드 이야기와 대표 앱을 보여주고 후원 및 문의 경로를 안내합니다. | [index.html](index.html) |
| [전체 앱](https://feboriq.github.io/apps/) | 공개 목록을 게임과 생활 도구로 나누어 보여줍니다. 분류를 선택하면 주소에도 반영되어 같은 화면을 공유할 수 있습니다. | [apps/index.html](apps/index.html) |

두 페이지는 [site.css](site.css)의 반응형 레이아웃과 [catalog.js](catalog.js)의 목록 표시 기능을 공유합니다.

## 홈페이지와 문서 저장소의 역할

앱 이름, 설명, 아이콘과 정책 문서는 [Feboriq/document](https://github.com/Feboriq/document)에서 관리합니다. 문서 사이트를 배포하면 앱별 `card.json`을 모아 [공개 목록](https://feboriq.github.io/document/apps.json)을 생성합니다.

방문자가 페이지를 열면 브라우저가 이 목록을 읽습니다. 홈에는 `featured` 순서에 따라 최대 세 개를 표시하고, 전체 앱 페이지에는 선택한 분류에 맞는 항목을 표시합니다. **앱을 추가하거나 설명을 바꿀 때는 문서 저장소만 갱신하면 됩니다.** 홈페이지나 README에 같은 내용을 다시 작성할 필요가 없습니다.

목록이 표시되지 않으면 먼저 `/document/apps.json`의 응답과 경로의 대소문자를 확인하세요. JavaScript가 꺼져 있거나 데이터를 불러오지 못해도 두 페이지에서 [문서 목록](https://feboriq.github.io/document/)으로 이동할 수 있습니다.

## 로컬 미리보기

저장소 루트에서 다음 명령을 실행하고 브라우저에서 `http://127.0.0.1:8000/`을 엽니다.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

이 저장소만 실행하면 별도 사이트가 제공하는 `/document/` 경로가 없어 이미지와 앱 목록이 표시되지 않습니다. 전체 화면을 확인하려면 같은 서버의 `/document/` 경로에서 문서 사이트의 배포 결과물도 제공해야 합니다.

## 검증과 배포

변경 사항을 제출하기 전에 저장소 루트에서 두 검사를 실행합니다.

```sh
python3 -I .github/check.py
node .github/test.mjs
```

- [페이지 검사](.github/check.py)는 내부 링크와 이동 대상, 후원 안내 및 연결 주소를 확인합니다.
- [목록 테스트](.github/test.mjs)는 대표 항목 선정, 분류와 정렬, 아이콘 및 문서 경로 생성을 확인합니다.

[GitHub Actions](.github/workflows/home.yml)에서도 두 검사를 실행합니다. 검토를 거쳐 `main`에 병합하면 GitHub Pages가 저장소 루트의 파일을 배포합니다. 배포 후 홈과 전체 앱 페이지에서 모바일 레이아웃, 분류 전환, 문서 링크를 확인합니다.
