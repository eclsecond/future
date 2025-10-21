# 미래공학자학원 웹사이트 배포 가이드

## 🚀 빌드 완료!

### ✅ 빌드 결과
- **빌드 폴더**: `dist/`
- **총 크기**: ~660KB (압축 후 ~171KB)
- **이미지 최적화**: 자동으로 해시가 추가된 파일명으로 변환
- **CSS/JS 번들링**: 최적화된 단일 파일로 생성

### 📁 빌드된 파일들
```
dist/
├── index.html                    # 메인 HTML 파일
├── assets/
│   ├── index-CUJZsGKt.js        # 번들된 JavaScript
│   ├── index-CsCpJRrq.css        # 번들된 CSS
│   ├── 주현돈원장-Dn5aDfaS.jpg    # 원장 사진 (최적화됨)
│   └── 김준형부원장-BTYhmpbn.jpeg # 부원장 사진 (최적화됨)
└── images/teachers/              # 추가 이미지 폴더
```

## 🌐 무료 배포 옵션 (권장)

### 1. **Netlify** (가장 쉬운 방법) ⭐
1. [netlify.com/drop](https://netlify.com/drop) 접속
2. `dist` 폴더를 드래그 앤 드롭
3. **즉시 배포 완료!** (무료)
4. 자동으로 HTTPS, CDN 제공

### 2. **Vercel** (GitHub 연동)
1. [Vercel](https://vercel.com) 회원가입
2. GitHub에 코드 푸시
3. Vercel에서 GitHub 저장소 연결
4. **자동 배포 완료!** (무료)

### 3. **GitHub Pages** (완전 무료)
1. GitHub 저장소 생성
2. `dist` 폴더 내용을 `gh-pages` 브랜치에 푸시
3. GitHub Pages 활성화
4. **무료 도메인 제공**

### 4. **Surge.sh** (CLI 배포)
```bash
npm install -g surge
cd dist
surge
```
**즉시 배포!** (무료)

### 2. 클라우드 서비스

#### **AWS S3 + CloudFront**
1. S3 버킷 생성
2. `dist` 폴더 내용 업로드
3. 정적 웹사이트 호스팅 활성화
4. CloudFront로 CDN 설정

#### **Google Cloud Storage**
1. 버킷 생성
2. `dist` 폴더 업로드
3. 공개 액세스 설정

### 3. 서버 호스팅

#### **Apache/Nginx**
1. `dist` 폴더 내용을 웹 서버 루트에 복사
2. SPA 라우팅을 위한 설정 추가

## ⚙️ 배포 전 체크리스트

### ✅ 필수 설정
- [ ] Firebase 프로젝트 생성 및 설정
- [ ] 환경 변수 설정 (`.env` 파일)
- [ ] 도메인 설정 (선택사항)
- [ ] SSL 인증서 설정 (HTTPS)

### 🔧 Firebase 설정 (선택사항)
> **주의**: Firebase Hosting은 결제가 필요합니다. 대신 Netlify, Vercel 등 무료 서비스를 사용하세요.

1. Firebase Console에서 프로젝트 생성
2. Firestore Database 활성화 (무료 플랜 사용 가능)
3. 환경 변수 설정 (배포 시):
```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=your-app-id
```

**Firebase 없이도 웹사이트는 정상 작동합니다!** (문의 폼, 뉴스레터 구독 기능만 비활성화)

## 📱 기능 확인

### ✅ 구현된 기능들
- [x] 반응형 웹 디자인
- [x] 문의 폼 (Firebase 연동)
- [x] 뉴스레터 구독 (Firebase 연동)
- [x] 관리자 대시보드 (`/admin`)
- [x] 강사진 프로필 사진
- [x] SEO 최적화

### 🧪 테스트 방법
1. 문의 폼 제출 테스트
2. 뉴스레터 구독 테스트
3. 관리자 대시보드 접근 테스트
4. 모바일 반응형 테스트

## 🚀 빠른 배포 (Netlify)

1. **Netlify Drop** 사용:
   - [netlify.com/drop](https://netlify.com/drop) 접속
   - `dist` 폴더를 드래그 앤 드롭
   - 즉시 배포 URL 생성!

2. **자동 배포 설정**:
   - GitHub 저장소 연결
   - 빌드 명령어: `npm run build`
   - 배포 폴더: `dist`

## 📊 성능 최적화

### ✅ 최적화 완료
- 이미지 압축 및 최적화
- CSS/JS 번들링
- Gzip 압축
- 캐싱 헤더 설정

### 🔧 추가 최적화 (선택사항)
- CDN 사용
- 이미지 지연 로딩
- 코드 스플리팅
- 서비스 워커 추가

## 🎯 배포 완료 후

1. **도메인 연결** (선택사항)
2. **Google Analytics** 설정
3. **SEO 검증**
4. **모바일 테스트**
5. **Firebase 기능 테스트**

---

**배포 준비 완료!** 🎉
`dist` 폴더의 내용을 원하는 호스팅 서비스에 업로드하면 됩니다.
