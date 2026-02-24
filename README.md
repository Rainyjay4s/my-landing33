# Rainyjay Project - IT 개발자 전문 강사 프로필 사이트

![Hero Section](https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=400&fit=crop)

## 🎯 프로젝트 개요

**Rainyjay Project**는 이동희 강사의 IT 개발 교육 경력과 전문성을 홍보하는 프로페셔널 포트폴리오 웹사이트입니다. 카카오와 네이버에서 8년간의 실무 경험을 바탕으로 한 강의 이력, 수강생 리뷰, 그리고 강의 문의 기능을 제공합니다.

### 주요 목표
- ✅ 강사 프로필 및 경력 체계적 전시
- ✅ 강의 레퍼런스 및 실적 시각화
- ✅ 실시간 수강생 리뷰 관리
- ✅ 강의 문의 접수 시스템
- ✅ 반응형 디자인으로 모든 디바이스 지원

---

## ✨ 주요 기능

### 1. **인터랙티브 메인 배너**
- Spline 3D 애니메이션을 활용한 몰입형 히어로 섹션
- 주요 통계 정보 시각화 (교육생 500+, 취업률 95%, 만족도 4.9/5.0)
- 스크롤 애니메이션 효과 (AOS 라이브러리 사용)

### 2. **강사 프로필 섹션**
- 학력: KAIST 컴퓨터공학과 (4.0/4.5)
- 자격증: AWS Solutions Architect Professional, Developer Associate 등
- 경력: 네이버 Senior Engineer, 카카오 Software Engineer
- 소셜 미디어 링크 (GitHub, LinkedIn, Email)

### 3. **전문 분야 소개**
- 백엔드 개발 (Java/Spring Boot, Python, Node.js)
- AWS 클라우드 아키텍처
- MSA 마이크로서비스 설계
- 대규모 트래픽 처리
- DevOps & CI/CD
- 데이터베이스 최적화

### 4. **강의 레퍼런스 (DB 연동)**
- RESTful API를 통한 실시간 데이터 로딩
- 강의 제목, 주최 기관, 기간, 상세 설명
- 사용 기술 스택 태그
- 수강생 수 및 만족도 통계
- 썸네일 이미지와 호버 효과

### 5. **수강생 리뷰 시스템 (CRUD 기능)**
- **조회(Read)**: 등록된 모든 리뷰 실시간 표시
- **작성(Create)**: 별점(1-5), 이름, 소속, 과정명, 리뷰 내용 입력
- 아바타 자동 생성 (UI Avatars API)
- 리뷰 제출 후 즉시 화면 업데이트
- 성공/실패 알림 시스템

### 6. **강의 문의 폼 (DB 저장)**
- 이름, 이메일, 전화번호, 제목, 내용 입력
- RESTful API POST 요청으로 데이터베이스 저장
- 문의 상태 관리 (미처리/처리중/완료)
- 응답 시간 안내 및 상담 가능 분야 표시

### 7. **반응형 디자인**
- 모바일, 태블릿, 데스크톱 완벽 지원
- 모바일 네비게이션 토글 메뉴
- 유동적인 그리드 레이아웃
- 터치 친화적 UI

---

## 🗂️ 프로젝트 구조

```
rainyjay-project/
├── index.html              # 메인 HTML 파일
├── css/
│   └── style.css          # 통합 스타일시트 (변수, 컴포넌트, 반응형)
├── js/
│   └── main.js            # JavaScript 기능 (API 연동, 폼 처리, 애니메이션)
└── README.md              # 프로젝트 문서
```

---

## 📊 데이터베이스 스키마

### 1. **inquiries** (문의 테이블)
| 필드 | 타입 | 설명 |
|------|------|------|
| id | text | 고유 ID (UUID) |
| name | text | 문의자 이름 |
| email | text | 문의자 이메일 |
| phone | text | 문의자 전화번호 |
| subject | text | 문의 제목 |
| message | rich_text | 문의 내용 |
| status | text | 처리 상태 (미처리/처리중/완료) |
| created_at | datetime | 문의 일시 |

### 2. **reviews** (리뷰 테이블)
| 필드 | 타입 | 설명 |
|------|------|------|
| id | text | 고유 ID (UUID) |
| author | text | 작성자 이름 |
| company | text | 소속 회사/기관 |
| course | text | 수강 과정 |
| rating | number | 평점 (1-5) |
| content | rich_text | 리뷰 내용 |
| avatar | text | 프로필 이미지 URL |
| created_at | datetime | 작성 일시 |

### 3. **references** (레퍼런스 테이블)
| 필드 | 타입 | 설명 |
|------|------|------|
| id | text | 고유 ID (UUID) |
| title | text | 강의/프로젝트 제목 |
| organization | text | 주최 기관 |
| period | text | 진행 기간 |
| description | rich_text | 상세 설명 |
| tech_stack | array | 사용 기술 스택 |
| achievements | rich_text | 주요 성과 |
| student_count | number | 수강생 수 |
| satisfaction_rate | number | 만족도 (0-5) |
| thumbnail | text | 썸네일 이미지 URL |
| created_at | datetime | 등록 일시 |

---

## 🔌 API 엔드포인트

### RESTful Table API 사용

#### 1. 레퍼런스 목록 조회
```
GET /tables/references?limit=100&sort=-created_at
```

#### 2. 리뷰 목록 조회
```
GET /tables/reviews?limit=100&sort=-created_at
```

#### 3. 리뷰 작성
```
POST /tables/reviews
Content-Type: application/json

{
  "author": "홍길동",
  "company": "ABC회사",
  "course": "백엔드 부트캠프",
  "rating": 5,
  "content": "정말 유익한 강의였습니다!",
  "avatar": "https://ui-avatars.com/api/?name=홍길동",
  "created_at": "2024-01-15T10:00:00Z"
}
```

#### 4. 문의 접수
```
POST /tables/inquiries
Content-Type: application/json

{
  "name": "김철수",
  "email": "example@email.com",
  "phone": "010-1234-5678",
  "subject": "기업 강의 문의",
  "message": "강의 문의드립니다...",
  "status": "미처리",
  "created_at": "2024-01-15T10:00:00Z"
}
```

---

## 🎨 기술 스택

### Frontend
- **HTML5**: 시맨틱 마크업
- **CSS3**: 
  - CSS Variables (커스텀 속성)
  - Flexbox & Grid 레이아웃
  - 애니메이션 & 트랜지션
  - 반응형 미디어 쿼리
- **JavaScript (ES6+)**:
  - Async/Await API 호출
  - DOM 조작
  - 이벤트 핸들링
  - 폼 검증

### 라이브러리 & 도구
- **Google Fonts**: Noto Sans KR, Inter
- **Font Awesome 6.4.0**: 아이콘
- **AOS 2.3.1**: 스크롤 애니메이션
- **Spline Design**: 3D 인터랙티브 배너
- **UI Avatars API**: 자동 아바타 생성

### Backend (제공됨)
- **RESTful Table API**: 데이터 CRUD 작업
- **Database**: 프로젝트 세션 스토리지

---

## 🚀 현재 완료된 기능

✅ **메인 페이지 전체 구조**
- Hero 섹션 (Spline 3D 배너)
- About 섹션 (프로필, 학력, 자격증, 경력)
- Expertise 섹션 (6개 전문 분야 카드)
- References 섹션 (DB 연동)
- Reviews 섹션 (DB 연동 + 리뷰 작성 폼)
- Contact 섹션 (문의 폼)
- Footer (링크 및 연락처)

✅ **반응형 디자인**
- 데스크톱 (1200px+)
- 태블릿 (768px - 1024px)
- 모바일 (< 768px)

✅ **인터랙션 기능**
- 스크롤 네비게이션 (active 링크 표시)
- 스크롤 투 탑 버튼
- 모바일 햄버거 메뉴
- 별점 입력 (호버 & 클릭)
- 폼 제출 알림 시스템

✅ **데이터 관리**
- 3개 레퍼런스 초기 데이터
- 3개 리뷰 초기 데이터
- 실시간 데이터 조회 및 생성

---

## 📝 기능 URI 요약

### 페이지 섹션 (앵커 링크)
| 섹션 | URI | 설명 |
|------|-----|------|
| 홈 | `/#home` | 메인 배너 섹션 |
| 소개 | `/#about` | 강사 프로필 및 경력 |
| 전문분야 | `/#expertise` | 강의 전문 분야 6개 |
| 레퍼런스 | `/#references` | 강의 이력 (DB 연동) |
| 리뷰 | `/#reviews` | 수강생 리뷰 (CRUD) |
| 문의 | `/#contact` | 강의 문의 폼 |

### API 엔드포인트
| 기능 | Method | URI | 설명 |
|------|--------|-----|------|
| 레퍼런스 목록 | GET | `/tables/references` | 강의 이력 조회 |
| 리뷰 목록 | GET | `/tables/reviews` | 리뷰 목록 조회 |
| 리뷰 작성 | POST | `/tables/reviews` | 새 리뷰 등록 |
| 문의 접수 | POST | `/tables/inquiries` | 문의 데이터 저장 |

---

## 🔮 향후 개발 계획

### 우선순위 높음 (Phase 2)
- [ ] **관리자 대시보드**
  - 문의 목록 조회 및 상태 변경
  - 리뷰 관리 (수정/삭제)
  - 레퍼런스 CRUD 기능
  
- [ ] **리뷰 페이지네이션**
  - 더보기 버튼 또는 무한 스크롤
  - 리뷰 검색 및 필터링
  
- [ ] **이미지 갤러리**
  - 강의 현장 사진
  - 수료증 및 자격증 이미지

### 우선순위 중간 (Phase 3)
- [ ] **강의 일정 캘린더**
  - 예정된 강의 일정 표시
  - Google Calendar 연동
  
- [ ] **블로그/아티클 섹션**
  - 기술 블로그 글 작성
  - Markdown 지원
  
- [ ] **다국어 지원**
  - 한국어/영어 전환
  - i18n 라이브러리 적용

### 우선순위 낮음 (Phase 4)
- [ ] **다크/라이트 모드 토글**
- [ ] **이메일 자동 응답 시스템**
- [ ] **수강생 포트폴리오 쇼케이스**
- [ ] **FAQ 섹션**
- [ ] **강의 비디오 임베드**

---

## 🛠️ 개발 가이드

### 로컬 개발 환경
이 프로젝트는 정적 웹사이트이므로 별도의 빌드 과정이 필요하지 않습니다.

1. **파일 열기**
   - `index.html`을 웹 브라우저에서 직접 열거나
   - Live Server 등의 로컬 서버 사용 권장

2. **API 테스트**
   - RESTful Table API는 배포 환경에서 자동으로 작동합니다
   - 로컬에서는 상대 경로(`/tables/*`)를 사용합니다

### 커스터마이징

#### 색상 변경
`css/style.css`의 `:root` 변수 수정:
```css
:root {
    --primary-color: #4F46E5;  /* 메인 색상 */
    --secondary-color: #06B6D4; /* 보조 색상 */
    --accent-color: #F59E0B;    /* 강조 색상 */
}
```

#### 초기 데이터 수정
데이터베이스에 직접 접근하거나 Admin 대시보드에서 수정 (추후 구현 예정)

---

## 📞 연락처

**이동희 강사**
- 📧 Email: donghee.lee@rainyjay.com
- 📱 Phone: 010-1234-5678
- 💼 LinkedIn: [프로필 링크]
- 🐙 GitHub: [프로필 링크]

**응답 시간**: 평일 09:00 - 18:00 (주말 및 공휴일 제외)

---

## 📄 라이선스

© 2024 Rainyjay Project. All rights reserved.

이 프로젝트는 이동희 강사의 개인 포트폴리오 웹사이트입니다.

---

## 🙏 감사의 말

- **Spline Design**: 3D 인터랙티브 배너 제공
- **Unsplash**: 고품질 이미지 제공
- **Font Awesome**: 아이콘 라이브러리
- **Google Fonts**: 웹폰트 제공
- **AOS Library**: 스크롤 애니메이션

---

**Last Updated**: 2024-01-15
**Version**: 1.0.0
**Status**: ✅ Production Ready
