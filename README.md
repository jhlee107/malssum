# 말씀 곁
개역한글판(1961)과 영어 역본(WEB·BSB·KJV·FBV)을 절별로 함께 읽는 정적 웹앱입니다.
- 실행: dist/index.html을 브라우저에서 열면 됩니다. 별도 서버와 API 키가 필요 없습니다.
- 예: 시편 23:4 → 주석 / 관련 설교, 요한복음 15:5 → 주석 / 관련 설교.
- 검색: 한국어 책 이름과 장절, 개역한글판·영어(WEB) 본문 부분 문자열 검색. 보고 있는 책·장 기준으로 숫자만 입력하면 해당 절(1, 3절)이나 구간(3-10, 3절-10절)으로 바로 이동하고, 책 이름 없이 23장·23:4·23:1-6 같은 장절도 현재 책에서 찾습니다. 구간 검색(시편 23:1–6, 요한복음 14:31–15:9)과 구간 선택 버튼을 지원합니다. 같은 책 안에서는 장을 넘겨 선택할 수 있습니다. 전권 66권 1,189장 각 장에 장별 주석·설교 아카이브 링크가 자동으로 연결됩니다. 주요 56개 장에는 편집 해설(notes), 참고 주석(commentary), 설교(sermons), 매튜 헨리 한국어 요지(henryKo)를 추가로 제공합니다.
- 소스: index.template.html(화면), dist/app.js(검색·자료 연결·한국어 해설), build.py(WEB 데이터 빌드), build_korean_krv.py(개역한글판 빌드), build_english_compare.py(BSB·KJV·FBV 빌드).
- 재빌드: https://ebible.org/Scriptures/engwebp_vpl.zip 을 받은 뒤 python3 build.py /path/to/engwebp_vpl.zip.
- 본문: 영어는 https://ebible.org/details.php?id=engwebp 및 https://ebible.org/engwebp/copyright.htm, 한국어는 저작재산권이 만료된 성경전서 개역한글판(대한성서공회, 1961)입니다. 판권 허용이 확인되지 않은 한국어 번역과 현대 설교 전문은 포함하지 않습니다. 설교는 원출처 링크와 독자적 짧은 한국어 요약만 제공합니다.

## 전권 장별 주석·설교 아카이브
- 주석(모든 1,189장): 성서하우의 매튜 헨리 한국어 전권 주석(장별)에 더해, 장 전체 절 범위로 Bible Gateway Matthew Henry(영어), Bible Hub John Gill 주석(영어), Bible Hub 장별 주석 모음을 자동 생성합니다. 시편 1–150편에는 스펄전 『다윗의 보고』(Spurgeon Archive, 시편 119편은 treasuryofdavid.com)를 함께 연결합니다.
- 설교(모든 1,189장): SermonAudio 성경/장별 설교 모음과 Ligonier Ministries 성경 본문 자료를 기본으로 연결하고, Desiring God은 메시지가 확인된 485개 장, Spurgeon Library는 설교가 확인된 830개 장에 추가로 연결합니다(2026-12-21 확인).
- 주요 56개 장(창세기 1·3·12·22, 출애굽기 3·20, 여호수아 1, 시편 1·8·19·27·46·51·90·91·103·121·139, 잠언 3, 전도서 3, 이사야 6·40·53·55, 예레미야 29, 미가 6, 마태복음 5·7·11·28, 마가복음 10, 누가복음 10, 요한복음 1·10·14, 사도행전 1·2, 로마서 1·5·12, 고린도전서 15, 갈라디아서 2·5, 에베소서 2·6, 빌립보서 2·4, 골로새서 1·3, 히브리서 11·12, 야고보서 1·2, 베드로전서 2, 요한일서 4, 요한계시록 21)에 편집 해설·참고 주석·설교·한국어 요지를 보강했습니다.
- 2026-12-21 기준으로 정적 추가 자료의 외부 URL 277개를 모두 응답 200으로 확인했습니다. 동적 링크 중 Bible Gateway Matthew Henry 1,189개, Bible Hub John Gill 1,189개, Bible Hub 장별 1,189개, Ligonier 1,189개는 전수 확인했고, SermonAudio는 66권 표본 확인, Desiring God·Spurgeon은 공식 색인/검색 페이지의 링크 형식을 사용했습니다. WEB과 판본별 절 수가 다른 곳은 Bible Gateway Matthew Henry 링크를 로마서 14장(23절), 로마서 16장(27절), 요한삼서 1장(15절)으로 보정합니다.

## 원각주와 간추린 주석
- WEB 번역 각주 및 교차참조: https://ebible.org/Scriptures/engwebp_usfx.zip
- 매튜 헨리 간추린 영어 주석: https://crosswire.org/sword/modules/ModInfo.jsp?modName=MHCC (배포원 Public Domain). 주석 판본의 절 구성이 WEB과 다르거나 절 범위가 불명확한 경우 장 단위 참고로 표시합니다. 레위기 19장과 시편 108편은 별도의 주석 원문 링크를 제공합니다.
- 재빌드: python3 build_study.py engwebp_usfx.zip MHCC.zip. 주석 ZIP 원본: https://crosswire.org/ftpmirror/pub/sword/packages/rawzip/MHCC.zip

## 한국어 각주
- ‘각주·참조’ 탭에서 WEB 원각주 1,221건(서로 다른 영어 문구 613개)을 비공식 한국어 번역으로 먼저 표시합니다. 각 노트에서 영어 원문을 펼칠 수 있습니다.
- 교차참조는 한국어 성경 책 이름과 원래 장절 번호로 표시합니다. TR은 공인본문, NU는 네슬레알란트·세계성서공회 계열 그리스어 비평판, 신약의 MT는 다수본문을 뜻합니다.
- dist/footnotes-ko.js의 번역은 정확한 영어 원문 문자열과 연결됩니다. 원본 데이터 재빌드 후 새로 들어온 각주는 번역을 추가하고 node test.js로 누락 여부를 확인합니다. 각주의 원출처인 WEB 영어 판본과 고전 주석의 언어는 그대로입니다.

## 개역한글판 한글 본문
- 한국어: 성경전서 개역한글판 (대한성서공회, 1961 · 저작재산권 만료). 공개 데이터 https://github.com/yuhwan/Bible-krv (books.json + 66권 JSON)에서 내려받아 검증했습니다.
- 변환: python3 build_korean_krv.py /path/to/Bible-krv. 원문 절 텍스트는 수정하지 않고 절별 JSON 구조로만 재편성해 dist/korean-krv.js로 빌드합니다. 원본이 누락 절에 표시한 ‘(없음)’은 화면에서 ‘개역한글판에는 이 절이 없습니다’ 안내로 처리합니다.
- 개역한글판은 66권·1,189장·31,102절입니다. 화면 기준은 기존 WEB의 장절입니다. WEB 로마서 14:24–26의 한글 대응은 개역한글판 로마서 16:25–27이며, WEB 요한삼서 1:14는 개역한글판 1:14–15, WEB 아가 6:13은 6:13–14, WEB 고린도후서 13:14는 13:13, WEB 사무엘상 30:31은 30:30(30–31절 합본)에 대응합니다. 한글판의 절 번호가 다른 곳은 해당 절에 별도로 표기합니다. 각주·주석·설교 연결 기준은 기존 WEB 체계를 유지합니다.

## 개역한글판 + 영어 역본 체크박스 화면
- 페이지를 열면 왼쪽에 개역한글판 본문과 영어 WEB(기본 체크), 오른쪽(모바일은 아래)에 주석·각주·설교 패널이 바로 표시됩니다.
- 본문 위의 ‘영어 성경’ 체크박스로 WEB · BSB · KJV · FBV를 각각 켜고 끌 수 있습니다. 체크된 영어 역본마다 WEB/BSB/KJV/FBV 라벨과 본문이 각 절에 함께 표시되며, 모두 해제하면 개역한글판만 표시됩니다. 기본 체크는 WEB만입니다.
- 출처·라이선스: WEB은 eBible.org engwebp_vpl.zip(퍼블릭 도메인, bible-data에 내장), BSB는 eBible.org engbsb_vpl.zip(BSB Publishing, LLC, Public Domain), KJV는 eBible.org eng-kjv2006_vpl.zip(1769 표준본, Public Domain), FBV는 eBible.org engfbv_vpl.zip(Free Bible Version, © 2018 Dr. Jonathan Gallagher, CC BY-SA 4.0)입니다. FBV VPL은 초기 사본에 없는 17개 절을 빈 본문으로 두고 있어 빌드할 때 제외하며(비어 있는 절 0개, 66권·1,189장·31,087절), 화면에서는 BSB와 같은 ‘이 역본에는 이 절의 본문이 없습니다.’ 안내로 표시됩니다. `python3 build_english_compare.py engbsb_vpl.zip eng-kjv2006_vpl.zip engfbv_vpl.zip`로 `dist/english-compare.js`를 재빌드합니다.
- 저작권이 있는 개역개정·NIV·NASB 2020·The Message 본문은 앱에 저장하거나 직접 표시하지 않으며, 외부 링크 전용 화면도 두지 않습니다.

## 선택 구간의 한국어 주석
- 모든 메뉴에서 선택 구간을 유지한 채 ‘주석’을 열 수 있습니다. 한국어 주석 영역은 선택 범위가 포함된 장에 맞춰 성서하우의 매튜 헨리 전권 주석 한국어판 링크를 생성합니다.
- 앱 안의 ‘매튜 헨리 요지’는 퍼블릭 도메인 간추린 영어 주석을 바탕으로 앱이 새로 작성한 일부 구간의 요약입니다. 성서하우 번역 전문을 복제하지 않으며, 영어 간추린 원문과 기존 성경 편집 해설은 그대로 둡니다.
