<p align="center">
  <a href="https://feboriq.github.io/"><img src="https://feboriq.github.io/document/common/flame.png" width="176" alt="페보리큐 공식 홈페이지"></a>
</p>

# FEBORIQ · 페보리큐

**2월에 태어난 한 개발자가, 좋아하는 것들을 만들기 시작했습니다.**

혼자서도 한 판 즐길 수 있는 장기, 차에 타면 알아서 내비게이션을 열어 주는 도구. 페보리큐는 제가 직접 쓰고 싶은 안드로이드 게임과 생활 도구를 만드는 개인 개발 브랜드입니다. 모든 앱을 광고 없이 무료로 이용할 수 있습니다.

[공식 홈페이지](https://feboriq.github.io/) · [이름에 담긴 이야기](https://feboriq.github.io/#story) · [전체 앱 보기](https://feboriq.github.io/apps/) · [페보리큐 응원하기](https://fairy.hada.io/@feboriq#support)

## 페보리큐가 만든 앱

| 아이콘 | 앱 | 주요 기능 |
|:---:|---|---|
| <img src="https://feboriq.github.io/document/chess/icon.png" width="48" alt=""> | [체스](https://feboriq.github.io/document/chess/intro/) | 로봇 기물로 컴퓨터와 대국하며 오프닝을 연습하고 급수에 도전하세요. |
| <img src="https://feboriq.github.io/document/fivemok/icon.png" width="48" alt=""> | [5mok · 오목](https://feboriq.github.io/document/fivemok/intro/) | 상대 급수와 제한 시간을 정하고 15×15 바둑판에서 정확히 다섯 돌을 이으세요. |
| <img src="https://feboriq.github.io/document/janggi/icon.png" width="48" alt=""> | [장기](https://feboriq.github.io/document/janggi/intro/) | 마와 상을 놓는 네 가지 차림 중 하나를 고르고 초를 맡아 한과 겨루세요. |
| <img src="https://feboriq.github.io/document/slotdefense/icon.png" width="48" alt=""> | [텍스트 전선 2013](https://feboriq.github.io/document/slotdefense/intro/) | 3분 동안 여덟 칸의 전선을 지키세요. 교체할 부대와 투입 시점이 승부를 가릅니다. |
| <img src="https://feboriq.github.io/document/autorun/icon.png" width="48" alt=""> | [AutoRun](https://feboriq.github.io/document/autorun/intro/) | 차량 블루투스가 연결되거나 충전이 시작되면 원하는 앱이 자동으로 열리도록 설정하세요. |

[게임 모아보기](https://feboriq.github.io/apps/#game) · [생활 도구 모아보기](https://feboriq.github.io/apps/#utility) · [앱별 개인정보처리방침과 이용약관](https://feboriq.github.io/document/)

## 광고 없이, 오래도록.

보내주신 후원은 새로운 앱을 만들고 기존 앱을 개선하는 데 소중히 사용됩니다. 후원은 선택 사항이며, 후원 여부에 따른 기능 차이나 별도 혜택은 없습니다.

- **웹에서** [Fairy 후원 페이지](https://fairy.hada.io/@feboriq#support)로 보내주신 후원은 페보리큐 전체 앱 개발에 쓰입니다.
- **앱에서** 후원 기능을 지원하는 버전에서 ‘♡ 개발자 응원하기’를 누르면 Google Play에서 선택한 금액만 한 번 결제됩니다. [앱별 후원 버튼 위치 보기](https://feboriq.github.io/#support)

## 문의와 제안

사용 중 불편한 점이나 다음에 만나고 싶은 기능을 [kjuns1@naver.com](mailto:kjuns1@naver.com)으로 보내 주세요. 오류를 알려 주실 때는 앱 이름과 버전, Android 버전, 문제가 발생한 순서를 함께 적어 주시면 재현에 도움이 됩니다.

---

<details>
<summary><strong>홈페이지 구조와 유지보수</strong></summary>

이 저장소는 GitHub Pages에 배포되는 [공식 홈페이지](https://feboriq.github.io/)의 소스입니다.

| 파일 | 역할 |
|---|---|
| [index.html](index.html) | 브랜드 소개, 대표 앱, 후원 및 문의 |
| [apps/index.html](apps/index.html) | 전체 앱 목록과 분류 필터 |
| [catalog.js](catalog.js) | 공개 앱 정보 읽기, 대표 앱 선정과 목록 정렬 |
| [site.css](site.css) | 홈과 앱 목록의 반응형 스타일 |

### 앱 정보 갱신

1. [앱 문서 저장소](https://github.com/Feboriq/document)에서 앱별 `card.json`, `icon.png`, `intro/`, `policy/`를 함께 검토합니다. 스토어 공개를 확인한 앱에만 Google Play 링크를 설정합니다.
2. 변경 사항을 병합하고 문서 사이트 배포가 끝나면 [공개 앱 목록](https://feboriq.github.io/document/apps.json)에 반영됩니다. 홈과 전체 앱 페이지는 이 목록을 읽어 표시합니다. 홈에는 `featured` 순서에 따라 최대 세 개가 표시됩니다.
3. 공개 페이지에서 아이콘과 소개·정책 링크를 확인합니다. 이 README의 표는 별도로 관리하므로 앱을 추가하거나 이름과 설명을 바꾸면 함께 갱신합니다.

### 변경 사항 검사

저장소 루트에서 다음 명령으로 홈페이지 링크와 후원 문구, 앱 분류와 정렬을 검사합니다.

```sh
python3 -I .github/check.py
node .github/test.mjs
```

</details>
