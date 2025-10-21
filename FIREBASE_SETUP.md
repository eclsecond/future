# Firebase 설정 가이드

## 1. Firebase 프로젝트 생성

1. [Firebase Console](https://console.firebase.google.com/)에 접속
2. "프로젝트 추가" 클릭
3. 프로젝트 이름 입력 (예: "future-scientists-academy")
4. Google Analytics 설정 (선택사항)
5. 프로젝트 생성 완료

## 2. Firebase 서비스 활성화

### Firestore Database
1. Firebase Console에서 "Firestore Database" 선택
2. "데이터베이스 만들기" 클릭
3. 보안 규칙: "테스트 모드에서 시작" 선택
4. 위치: "asia-northeast3 (서울)" 선택

### Authentication (선택사항)
1. Firebase Console에서 "Authentication" 선택
2. "시작하기" 클릭
3. "Sign-in method" 탭에서 원하는 로그인 방법 활성화

## 3. 웹 앱 등록

1. Firebase Console에서 "프로젝트 설정" (톱니바퀴 아이콘) 클릭
2. "일반" 탭에서 "내 앱" 섹션의 웹 아이콘 클릭
3. 앱 닉네임 입력 (예: "Future Scientists Academy Web")
4. "Firebase SDK 설정"에서 "구성" 선택
5. 설정 정보 복사

## 4. 환경 변수 설정

프로젝트 루트에 `.env` 파일 생성:

```env
VITE_FIREBASE_API_KEY=your-api-key-here
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=your-app-id
```

## 5. Firestore 보안 규칙 설정

Firebase Console > Firestore Database > 규칙 탭에서 다음 규칙 설정:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // 문의 데이터 - 모든 사용자가 읽기/쓰기 가능
    match /contacts/{document} {
      allow read, write: if true;
    }
    
    // 뉴스레터 구독 - 모든 사용자가 읽기/쓰기 가능
    match /newsletter/{document} {
      allow read, write: if true;
    }
  }
}
```

## 6. 컬렉션 구조

### contacts 컬렉션
```javascript
{
  name: string,
  email: string,
  phone?: string,
  grade?: string,
  subject: string,
  message: string,
  createdAt: Timestamp,
  status: 'pending' | 'replied' | 'closed'
}
```

### newsletter 컬렉션
```javascript
{
  email: string,
  subscribedAt: Timestamp,
  isActive: boolean
}
```

## 7. 개발 서버 실행

```bash
npm run dev
```

## 8. 관리자 페이지 접근

개발 서버 실행 후 다음 URL로 접근:
- 관리자 대시보드: `http://localhost:5173/admin`

## 9. 배포 시 주의사항

1. `.env` 파일을 `.gitignore`에 추가
2. 실제 배포 시에는 보안 규칙을 더 엄격하게 설정
3. 환경 변수를 배포 플랫폼에 설정

## 10. 문제 해결

### 일반적인 오류들:

1. **Firebase 연결 오류**: 환경 변수가 올바르게 설정되었는지 확인
2. **권한 오류**: Firestore 보안 규칙 확인
3. **CORS 오류**: Firebase 프로젝트 설정에서 도메인 허용 확인

### 디버깅:
- 브라우저 개발자 도구의 콘솔에서 오류 메시지 확인
- Firebase Console에서 데이터가 올바르게 저장되는지 확인
