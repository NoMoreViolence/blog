---
name: nomoreviolence
description: 맨 위 장이 늘 최신 글인 일력(하루 한 장 달력). 날짜가 주인공이고 달이 색을 정한다.
colors:
  ground: "#f7f7f9"
  tint: "#ecedf1"
  rule: "#dcdee5"
  ink: "#191a1f"
  ink-soft: "#5a5d68"
  on-field: "#f7f7f9"
  month: "oklch(0.5 0.15 <달의 hue>)"
  month-field: "oklch(0.45 0.14 <달의 hue>)"
  month-faint: "oklch(0.9 0.035 <달의 hue>)"
typography:
  leaf:
    fontFamily: "Archivo Condensed (digits)"
    fontSize: "14rem"
    fontWeight: 900
    lineHeight: 0.74
  day:
    fontFamily: "Archivo Condensed (digits)"
    fontSize: "3.5rem"
    fontWeight: 900
    lineHeight: 0.74
  headline:
    fontFamily: "Pretendard Variable, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Pretendard Variable, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.333
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Pretendard Variable, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.85
  label:
    fontFamily: "Pretendard Variable, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
rounded:
  none: "0px"
spacing:
  date-column: "14rem"
  date-column-md: "11rem"
  column-gap: "2rem"
  page: "56rem"
  gutter: "1.5rem"
---

# Design System: nomoreviolence

## Overview

**Creative North Star: "일력"**

하루 한 장씩 뜯는 달력이다. 맨 위 장이 늘 가장 새 글이고, 그 아래로 지난 날짜가 최신순으로 이어진다. 글마다 날짜가 큰 숫자로 찍히고, 색은 그 글을 쓴 달이 정한다. 나머지는 전부 무채색이라 읽는 건 글이다.

2026-12-23에 이전 디자인(통장 장부)을 통째로 대체했다. 바꾼 이유: 연도 안에서 오래된 글이 먼저 나와 새 글이 묻혔고, 작은 도트 숫자와 여러 열 때문에 정렬이 어긋나 보였다.

## Layout

정렬선은 세 개뿐이다. 날짜가 시작하는 왼쪽, 글이 시작하는 가운데, 모든 것이 끝나는 오른쪽. 1280px에서 192 / 448 / 1088px.

- `page-frame`: 최대 56rem + 좌우 1.5rem.
- `page-grid`: 날짜 14rem(md 11rem) + 간격 2rem + 글. 색면, 목록 행, 본문, 소개, 푸터가 모두 이 격자를 쓴다. md 미만은 한 열.
- 본문 폭은 40rem, 한 줄에 한글 35자 안팎.

**The Three Edges Rule.** 새 요소는 세 선 중 하나에 맞춘다. 별도 열이나 들여쓰기를 만들지 않는다.

**The Newest First Rule.** 모든 목록은 최신순이다. 연도로 묶어도 연도와 그 안의 글 모두 최신순.

## Colors

- 바탕 `ground`, 글자 `ink`, 보조 글자 `ink-soft`, 구분선 `rule`, 호버·코드 바탕 `tint`. 전부 무채색에 가깝다.
- 달 색은 `[data-month="1"]`–`[data-month="12"]`가 `--month-hue` 하나만 바꿔서 만든다. 명도와 채도를 공유하므로 열두 달이 한 벌로 보인다.
  - `month`: 바탕 위의 날짜 숫자, 본문 링크, 구획선.
  - `month-field`: 페이지 머리의 색면. 위 글자는 `on-field`.
  - `month-faint`: 링크 밑줄, 읽기 진행 숫자의 빈 부분.
- 3·4·8·9월은 밝은 색면에 검은 글자다. 노랑·분홍·주황은 어둡게 하면 탁해진다.
- 열두 달 모두 라이트·다크에서 글자 대비 4.5:1 이상(2026-12-23 실측 최저 4.8).

**The No Pure Tone Rule.** 완전한 흰색(`#ffffff`)과 검은색(`#000000`)은 바탕에도 글자에도 쓰지 않는다. 밝은 쪽 끝은 `#f7f7f9`, 어두운 쪽 끝은 `#15161a`다.

**The Month Rule.** 색은 날짜에서만 온다. 강조가 필요하다고 다른 색을 새로 들이지 않는다. 달이 없는 페이지(모든 글, 404, 오류)는 무채색이다.

## Light and Dark

기본은 시스템 설정을 따른다. 머리의 해·달 버튼을 누르면 `<html data-theme>`과 localStorage(`nmv:theme`)에 선택이 남고, 시스템과 같은 쪽으로 돌아오면 선택을 지우고 다시 시스템을 따른다. 첫 그리기 전에 `lib/theme.ts`의 인라인 스크립트가 적용해 깜빡이지 않는다.

**The One Block Rule.** 다크 값은 `globals.css`의 `@variant dark` 안에서 변수만 바꾼다. 컴포넌트에 `dark:` 색을 쓰지 않는다(해·달 아이콘 표시 전환만 예외).

## Typography

- **Pretendard Variable**: 모든 글자. 본문 1.125rem / 1.85, 400.
- **Archivo Condensed Black**: 날짜 숫자와 404에만. 숫자 10자만 담은 서브셋(`public/_fonts/ArchivoCondensed-digits.woff2`)이라 다른 글자에는 쓸 수 없다.
- 숫자는 `DayNumeral`로만 찍는다. 글자 옆 여백을 상쇄해 왼쪽 선에 정확히 붙는다(1로 시작하는 날은 보정값이 다르다).
- `word-break: keep-all`, 제목 `text-balance`, 문단 `text-pretty`.

## Components

- **PageHead**: 모든 페이지의 머리(워드마크, 모든 글, 테마 버튼). `month`를 주면 그 달의 색면이 되고 아래쪽에 뜯는 자국(`tear-edge`)이 생긴다.
- **LeafDate / RowDate**: 큰 날짜와 행 날짜.
- **PostRow**: 목록 한 줄. 행 전체가 링크. 호버는 `tint` 바탕과 제목 밑줄. `newest`인 행만 색이 채워진 "최신 글" 표시를 갖는다.
- **DayProgress**: 본문 왼쪽 여백의 작은 날짜. 읽은 만큼 아래에서부터 달 색으로 찬다. 스크롤 연동 CSS만 쓰고, 지원하지 않는 브라우저에서는 나타나지 않는다.
- **TagFilter**: `/blog?tag=`. 직각 칩, 현재 항목은 `ink`로 채운다.

## Do's and Don'ts

- **Do** 새 글이 첫 화면에서 가장 크게 보이게 둔다.
- **Do** Tailwind 클래스는 `@theme` 토큰이나 표준 스케일만 쓴다. `text-[13px]` 같은 임의 값은 금지.
- **Don't** 본문 뒤나 옆에 무늬·장식을 깐다.
- **Don't** 카드, 둥근 모서리, 그림자로 글을 감싼다.
- **Don't** 등장 애니메이션을 넣는다. 움직임은 읽기 진행 숫자와 화살표 호버뿐이다.
- **Don't** 글자 수·누적 같은 통계 열을 되살린다.
