[포트폴리오 과제] 2023100904 이동근

1. 기능 체크리스트
- Header
  · 로고(LEE DONGGEUN 李東根) + ABOUT / PROJECT / CONCLUSION 메뉴
  · position: fixed로 상단 고정, 메뉴 클릭 시 해당 섹션으로 부드럽게 이동(scroll-behavior)
  · 1024px 이하에서 햄버거 메뉴로 변경, 클릭으로 열고 닫기
    (메뉴 링크 클릭 시 자동으로 닫힘, max-height/opacity transition으로 펼침)

- Hero (#one)
  · 이름 / 한 줄 소개 / PORTFOLIO 2026 타이포그래피

- About (#two)
  · 프로필 사진, 이름, 생년월일, 연락처(E-mail, TEL, INSTAGRAM, YOUTUBE)
  · ABOUT ME / EDUCATION / SKILLS / EXPERIENCE 탭 메뉴 (data-tab + addEventListener)
  · Skills: About의 SKILLS 탭 / Contact: About 왼쪽 연락처 영역

- Projects (#three)
  · 프로젝트 4개를 #NUM1~#NUM4 탭으로 전환
    #1 그린이니셔티브 60초 영화제 삼다수 부문
    #2 오픈소스 프로젝트 - 교내 셔틀버스 이용자 수
    #3 윈도우 폼 프로젝트 - 중계 미래탐구 조교업무
    #4 유튜브 운영 - 이뉴오
  · 프로젝트별 이미지 / 제목 / 설명, 제목 클릭 시 관련 자료로 이동(새 탭)
  · 이미지 크기 통일(object-fit: contain) 

- Footer (#four)
  · THANK YOU! 마무리 문구

- 애니메이션
  · 직접: 이름 오른쪽 테두리 깜빡임(@keyframes blink_border)
          탭 전환 시 fadeUp(@keyframes)
          탭 버튼 hover 확대(transform + transition)
  · 라이브러리: AOS - About/Projects/Footer 섹션 fade-up, zoom-in

- 반응형
  · 1024px 이하(태블릿·휴대폰): 햄버거 메뉴, About·Projects 좌우 배치를 세로로 변경, 스크롤 스냅 해제 (768px 이하 조건을 포함하되, 노트북·태블릿 화면의 가독성을 위해 1024px부터 적용)
  · 480px 이하: 탭 버튼 간격·글자 크기 조정
  · 글자 크기 clamp() 적용, 375px 화면에서 가로 스크롤 없음 확인
  · PC에서 섹션 단위 스크롤 스냅(scroll-snap)
  · 이미지 파일마다 크기가 달라 틀 크기를 고정하고 object-fit: contain으로 전체가 보이게 함.

2. 사용한 라이브러리
- AOS 2.3.1
  https://unpkg.com/aos@2.3.1/dist/aos.css
  https://unpkg.com/aos@2.3.1/dist/aos.js

3. 참고 사이트
- 수업 자료: 1주차 DOM과 함수, 2주차 이벤트와 메뉴, 3주차 애니메이션과 포트폴리오,
             8~14강 CSS(박스모델, 배경, 반응형, 플렉스박스, 고급 선택자, 트랜지션과 애니메이션)
- MDN scroll-snap-type  https://developer.mozilla.org/ko/docs/Web/CSS/scroll-snap-type
- MDN z-index           https://developer.mozilla.org/ko/docs/Web/CSS/z-index
- MDN object-fit        https://developer.mozilla.org/ko/docs/Web/CSS/object-fit
- MDN clamp()           https://developer.mozilla.org/ko/docs/Web/CSS/clamp
- AOS 공식 사이트       https://michalsnik.github.io/aos/
- 이전 웹프로그래밍 과제(토스 비즈니스 페이지 클론)의 햄버거 메뉴 코드
- 이미지: 본인 프로젝트 결과물 캡처 및 본인 사진

4. 배포 주소 (가산점)
- https://leedg912.github.io/portfolio/
- https://leedg912.dothome.co.kr/

[AI 사용 서약]
본 과제의 코드, 디자인, 글은 생성형 AI(ChatGPT, Claude,
Gemini, Copilot 등)를 사용하지 않고 직접 작성했습니다.
참고한 자료는 아래 "참고 사이트"에 모두 적었으며,
제출한 코드에 대해 설명을 요청받으면 직접 설명할 수 있습니다.

학번: 2023100904
이름: 이동근
날짜: 2026. 12. 15.