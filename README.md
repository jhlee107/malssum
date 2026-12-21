# 말씀 곁
한글 Open Translation Bible(OTB)과 영어 World English Bible(WEB)을 절별로 비교하는 정적 웹앱입니다.
- 실행: dist/index.html을 브라우저에서 열면 됩니다. 별도 서버와 API 키가 필요 없습니다.
- 예: 시편 23:4 → 주석 / 관련 설교, 요한복음 15:5 → 주석 / 관련 설교.
- 검색: 한국어 책 이름과 장절, 한글·영어 본문 부분 문자열 검색. 구간 검색(시편 23:1–6, 요한복음 14:31–15:9)과 구간 선택 버튼을 지원합니다. 같은 책 안에서는 장을 넘겨 선택할 수 있습니다. 편집 해설·참고 주석·설교는 시편 23편, 요한복음 3·15장, 마태복음 6장, 누가복음 15장, 로마서 8장, 고린도전서 13장에서 일부 제공합니다. 연결되지 않은 구절은 미등록으로 표시합니다.
- 소스: index.template.html(화면), dist/app.js(검색·자료 연결·한국어 해설), build.py(데이터 빌드).
- 재빌드: https://ebible.org/Scriptures/engwebp_vpl.zip 을 받은 뒤 python3 build.py /path/to/engwebp_vpl.zip.
- 본문: https://ebible.org/details.php?id=engwebp 및 https://ebible.org/engwebp/copyright.htm. 판권 허용이 확인되지 않은 한국어 번역과 현대 설교 전문은 포함하지 않습니다. 설교는 원출처 링크와 독자적 짧은 한국어 요약만 제공합니다.

## 원각주와 간추린 주석
- WEB 번역 각주 및 교차참조: https://ebible.org/Scriptures/engwebp_usfx.zip
- 매튜 헨리 간추린 영어 주석: https://crosswire.org/sword/modules/ModInfo.jsp?modName=MHCC (배포원 Public Domain). 주석 판본의 절 구성이 WEB과 다르거나 절 범위가 불명확한 경우 장 단위 참고로 표시합니다. 레위기 19장과 시편 108편은 별도의 주석 원문 링크를 제공합니다.
- 재빌드: python3 build_study.py engwebp_usfx.zip MHCC.zip. 주석 ZIP 원본: https://crosswire.org/ftpmirror/pub/sword/packages/rawzip/MHCC.zip

## 한국어 각주
- ‘각주·참조’ 탭에서 WEB 원각주 1,221건(서로 다른 영어 문구 613개)을 비공식 한국어 번역으로 먼저 표시합니다. 각 노트에서 영어 원문을 펼칠 수 있습니다.
- 교차참조는 한국어 성경 책 이름과 원래 장절 번호로 표시합니다. TR은 공인본문, NU는 네슬레알란트·세계성서공회 계열 그리스어 비평판, 신약의 MT는 다수본문을 뜻합니다.
- dist/footnotes-ko.js의 번역은 정확한 영어 원문 문자열과 연결됩니다. 원본 데이터 재빌드 후 새로 들어온 각주는 번역을 추가하고 node test.js로 누락 여부를 확인합니다. 각주의 원출처인 WEB 영어 판본과 고전 주석의 언어는 그대로입니다.

## 한영 병기 본문
- 한국어: OpenBible.uk의 Open Translation Bible(OTB), CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). https://github.com/OpenTranslationBible/open-bible · 원본 한국어 언어팩 https://api.openbible.uk/ko-KR.zip
- 변환: python3 build_korean.py /path/to/ko-KR.zip. 원문을 절별 JSON으로 편성하고 인용·구분선 마크업만 정리합니다. 생성된 한글 본문 데이터에도 CC BY-SA 4.0이 적용됩니다.
- 두 판본 모두 66권·1,189장입니다. 화면 기준은 기존 WEB의 장절입니다. WEB 로마서 14:24–26의 한글 대응은 OTB 로마서 16:25–27이며, WEB 요한삼서 1:14에는 OTB의 1:14–15가 대응합니다. 한글판의 절 번호가 다른 경우 별도로 표기합니다. 각주·주석·설교 연결 기준은 기존 WEB 체계를 유지합니다.

## 개역개정·NIV와 영문판 비교
- 첫 메뉴는 대한성서공회의 개역개정(선택 구간의 첫 절)과 Bible Gateway의 NIV(선택 구간)로 연결합니다.
- ‘영문 성경 비교’는 Bible Gateway에서 NIV, NASB 2020, The Message를 한 페이지에 함께 엽니다. 이 네 번역의 본문은 앱이 저장하거나 직접 표시하지 않습니다. 앱 안의 동시 표시는 역본별 이용 허가 또는 허가된 공식 API 통합이 선행되어야 합니다.
- 기존 OTB·WEB 본문과 각주·주석·설교는 ‘공개 본문 · 주석’에 있습니다.

## 선택 구간의 한국어 주석
- 모든 메뉴에서 선택 구간을 유지한 채 ‘주석’을 열 수 있습니다. 한국어 주석 영역은 선택 범위가 포함된 장에 맞춰 성서하우의 매튜 헨리 전권 주석 한국어판 링크를 생성합니다.
- 앱 안의 ‘매튜 헨리 요지’는 퍼블릭 도메인 간추린 영어 주석을 바탕으로 앱이 새로 작성한 일부 구간의 요약입니다. 성서하우 번역 전문을 복제하지 않으며, 영어 간추린 원문과 기존 성경 편집 해설은 그대로 둡니다.
