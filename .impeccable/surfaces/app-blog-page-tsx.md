---
version: 1
slug: "app-blog-page-tsx"
primary_target: "app/blog/page.tsx"
related_targets: ["app/page.tsx","app/blog/[slug]/page.tsx","app/layout.tsx"]
---

## Scope

블로그 전체. 대상: `/`, `/blog`, `/blog/[slug]`, 404·에러. Visitor mode: **Read**.

## Audience, job, constraints

- 1차 독자 = 1년 뒤의 나, 2차 = 같은 길 가는 1인 메이커.
- 첫 번째 일: **새 글이 뭔지 바로 아는 것.** 두 번째: 편하게 읽는 것.
- 유지: NoMoreViolence 워드마크, Pretendard, 푸터 연락처 3종, URL 구조(`?tag=` 포함), 글 내용·문체, 홈 소개 문구.

## Direction contract

THESIS: 맨 위 장이 늘 최신 글인 일력. 오래된 순서와 통계 열을 거부한다.

OWN-WORLD: 무채색 바탕, 달마다 정해진 색면, Archivo Condensed 날짜 숫자, 뜯는 자국. 본문은 Pretendard.

STORY: 들어오자마자 새 글을 보고, 아래로 지난 글을 최신순으로 훑고, 읽는 동안 옆의 날짜 숫자가 차오른다.

FIRST VIEWPORT: 색면 전체가 최신 글. 왼쪽 날짜, 오른쪽 제목·요약·"최신 글" 표시. 색면 전체가 글로 가는 링크.

FORM: 일력. seed: none (unavailable) — 배정 스크립트가 사용 통계 동의를 먼저 요구해 돌리지 않음. 사용자가 형태를 전적으로 맡김(2026-12-23).

FINISH: 자체 실측(정렬선, 대비, 넘침, 테마 전환)으로 확인. 별도 리뷰어는 돌리지 않음.
