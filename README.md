# 할일 관리 앱 (Todo App)

Firebase Realtime Database를 사용한 할일 관리 애플리케이션입니다.

## 기능

- ✅ 할일 추가
- ✏️ 할일 수정
- 🗑️ 할일 삭제
- ☑️ 할일 완료/미완료 토글
- 📊 실시간 통계 (전체, 완료, 미완료)
- 🔄 Firebase 실시간 동기화

## Firebase 설정 방법

### 1. Firebase 프로젝트 생성

1. [Firebase Console](https://console.firebase.google.com/)에 접속합니다.
2. **프로젝트 추가**를 클릭합니다.
3. 프로젝트 이름을 입력하고 프로젝트를 생성합니다.

### 2. Realtime Database 생성

1. Firebase Console에서 생성한 프로젝트를 선택합니다.
2. 왼쪽 메뉴에서 **빌드** > **Realtime Database**를 클릭합니다.
3. **데이터베이스 만들기**를 클릭합니다.
4. 위치를 선택하고 **다음**을 클릭합니다.
5. **테스트 모드에서 시작**을 선택하고 **사용 설정**을 클릭합니다.

### 3. 웹 앱 등록

1. Firebase Console에서 프로젝트 설정(⚙️)을 클릭합니다.
2. **일반** 탭에서 아래로 스크롤하여 **내 앱** 섹션을 찾습니다.
3. **웹** 아이콘(</\>)을 클릭합니다.
4. 앱 닉네임을 입력하고 **앱 등록**을 클릭합니다.
5. Firebase SDK 설정 코드가 표시됩니다.

### 4. 앱 설정 업데이트

`app.js` 파일을 열고 `firebaseConfig` 객체를 Firebase Console에서 복사한 값으로 업데이트합니다:

```javascript
const firebaseConfig = {
    apiKey: "여기에_API_KEY_입력",
    authDomain: "프로젝트ID.firebaseapp.com",
    databaseURL: "https://프로젝트ID-default-rtdb.firebaseio.com",
    projectId: "프로젝트ID",
    storageBucket: "프로젝트ID.appspot.com",
    messagingSenderId: "발신자ID",
    appId: "앱ID"
};
```

### 5. Database 규칙 설정 (선택사항)

테스트 목적으로 아래 규칙을 사용할 수 있습니다:

```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

⚠️ **주의**: 위 규칙은 테스트용입니다. 프로덕션 환경에서는 적절한 보안 규칙을 설정하세요.

## 실행 방법

1. 위의 Firebase 설정을 완료합니다.
2. `index.html` 파일을 웹 브라우저에서 열거나 로컬 서버를 실행합니다.

### Live Server 사용 (VS Code)
1. VS Code에서 Live Server 확장을 설치합니다.
2. `index.html` 파일을 우클릭하고 "Open with Live Server"를 선택합니다.

### Python 간단 서버 사용
```bash
# Python 3
python -m http.server 8000

# 브라우저에서 http://localhost:8000 접속
```

## 파일 구조

```
todo-firebase/
├── index.html    # 메인 HTML 파일
├── style.css     # 스타일시트
├── app.js        # JavaScript 로직 (Firebase 연동)
└── README.md     # 설명서
```

## 기술 스택

- HTML5
- CSS3 (CSS Variables, Flexbox, Grid, Animations)
- Vanilla JavaScript (ES6+)
- Firebase Realtime Database

## 라이선스

MIT License

