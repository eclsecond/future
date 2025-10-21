# 미래과학자학원 웹사이트

React + TypeScript + TailwindCSS + Firebase를 기반으로 한 과학학원 웹사이트입니다.

## 🚀 기술 스택

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: TailwindCSS
- **Backend**: Firebase (Authentication, Firestore)
- **Icons**: Lucide React
- **Routing**: React Router DOM

## 📁 프로젝트 구조

```
src/
├── components/          # 재사용 가능한 컴포넌트
│   ├── Navbar.tsx      # 네비게이션 바
│   └── Footer.tsx      # 푸터
├── pages/              # 페이지 컴포넌트
│   ├── Home.tsx        # 홈페이지
│   ├── About.tsx       # 학원소개
│   ├── Courses.tsx     # 강의안내
│   └── Contact.tsx     # 문의하기
├── firebase/           # Firebase 설정
│   └── config.ts       # Firebase 구성
├── App.tsx             # 메인 앱 컴포넌트
├── main.tsx            # 앱 진입점
└── index.css           # 글로벌 스타일
```

## 🛠️ 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. Firebase 설정
1. [Firebase Console](https://console.firebase.google.com/)에서 새 프로젝트 생성
2. `src/firebase/config.ts` 파일에서 Firebase 설정 정보 업데이트

### 3. 개발 서버 실행
```bash
npm run dev
```

### 4. 프로덕션 빌드
```bash
npm run build
```

## 🎨 주요 기능

### 홈페이지
- 히어로 섹션
- 학원 특징 소개
- 수강생 후기
- CTA 섹션

### 학원소개
- 학원 연혁 및 성과
- 교육 철학
- 강사진 소개

### 강의안내
- 다양한 강의 과정
- 주간 시간표
- 수강 신청 안내

### 문의하기
- 연락처 정보
- 온라인 문의 폼
- 학원 위치 안내

## 🎯 디자인 특징

- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모든 기기 지원
- **현대적 UI**: TailwindCSS를 활용한 깔끔하고 모던한 디자인
- **접근성**: 웹 접근성 가이드라인 준수
- **성능 최적화**: Vite를 활용한 빠른 빌드 및 개발 환경

## 📱 반응형 브레이크포인트

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 개발 도구

- **ESLint**: 코드 품질 관리
- **TypeScript**: 타입 안정성
- **Vite**: 빠른 개발 서버 및 빌드
- **TailwindCSS**: 유틸리티 퍼스트 CSS 프레임워크

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 있습니다.
