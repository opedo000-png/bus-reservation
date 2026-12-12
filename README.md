# 트레킹 버스 좌석 예약 프로그램

정기 트레킹 모임의 미니버스 좌석 예약 웹 앱입니다. 좌석 현황 확인, 예약 등록·수정·취소, 탑승 장소별 집계와 명단 정렬을 지원합니다. 예약은 Firebase Realtime Database에 실시간 저장됩니다.

## 주요 기능

- 미니버스 좌석 배치 및 잔여 정원 확인
- Firebase 익명 인증으로 별도 로그인 없이 사용
- 본인 예약 등록·수정·이동·취소, 총무의 전체 예약 관리
- 탑승 장소별 집계와 탑승자 명단 정렬
- 총무 설정, 예약 현황 복사 및 독립 HTML 다운로드

## Firebase 설정

Firebase 프로젝트 설정은 `index.html`에 클라이언트용 `firebaseConfig`로 포함되어 있습니다. Firebase 웹 설정의 API 키는 브라우저에 공개되는 값이며, 보안은 Realtime Database 규칙과 인증으로 적용합니다.

Firebase Console에서 다음을 설정해야 익명 인증과 데이터 권한이 동작합니다.

1. **Authentication → 로그인 방법**에서 익명(Anonymous) 로그인을 활성화합니다.
2. **Authentication → 설정 → 승인된 도메인**에 `opedo000-png.github.io`를 추가합니다. 로컬 테스트 시에는 `localhost`도 추가합니다.
3. **Realtime Database → 규칙**에서 [`database.rules.json`](./database.rules.json)의 내용을 붙여 넣고 게시합니다.
4. 총무로 지정할 브라우저에서 사이트를 열고 상단의 **계정 ID** 버튼을 눌러 UID를 복사합니다. Realtime Database의 데이터에 `/admins/<UID>` 경로를 만들고 값 `true`(문자열이 아닌 boolean)를 넣으면 해당 브라우저가 총무가 됩니다.

익명 인증은 별도의 로그인 화면 없이 방문자별 Firebase UID를 만듭니다. 좌석 현황과 예약자 이름은 모든 방문자에게 보이며, 예약자는 같은 브라우저에서 만든 본인 예약만 수정·취소할 수 있습니다. 총무 UID는 모든 예약과 설정을 관리합니다.

> **주의:** 규칙을 게시하기 전에는 운영 데이터를 입력하지 마세요. GitHub Pages 설정 화면에서 Firebase 관련 키는 누구나 볼 수 있으므로 비공개 서비스 계정 키를 프런트엔드에 넣으면 안 됩니다. 익명 방문자는 예약자 이름을 볼 수 있습니다. 기존 브라우저 저장소나 ntfy 데이터는 Firebase로 자동 이전되지 않습니다.

## 실행

- 로컬: `index.html`을 브라우저에서 열거나 VS Code Live Server를 사용합니다.
- 배포: [GitHub Pages 사이트](https://opedo000-png.github.io/bus-reservation/)

Tailwind CSS, 글꼴 및 Firebase SDK는 CDN에서 불러오므로 인터넷 연결이 필요합니다.

## 파일 구성

- `index.html`: 페이지, 스타일, 인증 및 좌석 예약 동작
- `database.rules.json`: Firebase Realtime Database 보안 규칙
- `styles.css`, `app.js`: 이전 버스 조회 화면의 미사용 파일
