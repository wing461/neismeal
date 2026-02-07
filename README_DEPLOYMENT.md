# Netlify 배포 가이드

## 📋 사전 준비사항

1. **GitHub 계정** - [github.com](https://github.com)에서 가입
2. **Netlify 계정** - [netlify.com](https://netlify.com)에서 가입
3. **필요한 API 키**:
   - NEIS API Key: [https://open.neis.go.kr/](https://open.neis.go.kr/) 에서 발급
   - Gemini API Key: Google AI Studio에서 발급

---

## 🔑 API 키 발급 방법

### 1. NEIS API 키 발급
- [https://open.neis.go.kr/](https://open.neis.go.kr/) 접속
- "인증키 요청" → 개인인증 또는 기관인증
- 승인 후 API 키 복사 (약 1-2시간 소요)

### 2. Gemini API 키 발급
- [Google AI Studio](https://aistudio.google.com/app/apikey) 접속
- "새 API 키 만들기"
- 새 프로젝트에서 키 생성
- API 키 복사

---

## 📦 배포 단계

### 1단계: GitHub 저장소 생성 및 코드 푸시

```bash
# 로컬 저장소를 git 초기화 (이미 되어 있다면 생략)
git init

# 모든 파일 스테이징
git add .

# 첫 번째 커밋
git commit -m "Initial commit: NEIS 급식 조회 웹앱"

# GitHub에서 새 저장소 생성 후, 아래 명령어 실행
# (USERNAME과 REPO_NAME 부분을 자신의 계정과 저장소명으로 변경)
git branch -M main
git remote add origin https://github.com/USERNAME/REPO_NAME.git
git push -u origin main
```

### 2단계: Netlify 배포

#### 방법 A: GitHub 연결 (권장)

1. [Netlify](https://netlify.com)에 로그인
2. **"Sites"** 탭 클릭
3. **"Add new site"** → **"Import an existing project"** 클릭
4. **GitHub 선택** → GitHub 계정 인증
5. 배포할 저장소 선택
6. **빌드 설정**:
   - Build command: `npm run build`
   - Publish directory: `dist`
7. **"Environment"** 섹션에서 환경 변수 추가:
   ```
   VITE_NEIS_API_KEY=발급받은_NEIS_API_키
   ```
8. **"Deploy"** 클릭

#### 방법 B: Netlify CLI 사용

```bash
# Netlify CLI 설치
npm install netlify-cli -g

# Netlify에 로그인
netlify login

# 프로젝트 연결 및 배포
netlify deploy --prod
```

배포 시 환경 변수 입력 요청이 나오면:
- `VITE_NEIS_API_KEY`: 발급받은 NEIS API 키

### 3단계: 환경 변수 설정 (Netlify 대시보드)

1. 배포된 사이트 클릭
2. **"Site settings"** 탭
3. **"Build & deploy"** → **"Environment"**
4. **"Edit variables"** 클릭
5. 다음과 같이 추가:
   ```
   VITE_NEIS_API_KEY = your_neis_api_key
   ```
6. 저장 후 자동으로 재배포됨

---

## ✅ 배포 확인

1. Netlify 대시보드에서 배포 상태 확인
2. 제공된 URL(예: `https://your-site-name.netlify.app`)로 접속
3. 웹앱이 정상 작동하는지 확인

---

## 🔄 코드 업데이트 및 재배포

1. 로컬에서 코드 수정
2. GitHub에 푸시:
   ```bash
   git add .
   git commit -m "설명"
   git push
   ```
3. Netlify가 자동으로 감지하여 재배포

---

## 📝 중요 보안 사항

⚠️ **API 키는 절대 코드에 포함하지 마세요!**
- `.env.local` 파일은 `.gitignore`에 포함되어 있음
- 환경 변수는 Netlify 대시보드에서 설정
- GitHub에 절대 API 키를 노출하지 않도록 주의

---

## 🆘 문제 해결

### 1. 빌드 실패
- 콘솔에서 에러 메시지 확인
- 환경 변수가 올바르게 설정되었는지 확인
- `npm run build`를 로컬에서 실행해 확인

### 2. API 호출 실패
- NEIS API 키가 유효한지 확인
- API 키 발급이 실제로 완료되었는지 확인 (1-2시간 소요)
- Netlify 대시보드의 환경 변수가 올바른지 확인

### 3. 페이지 렌더링 안 됨
- 브라우저 콘솔에서 에러 확인
- Netlify 대시보드의 Deploy logs 확인

---

## 🚀 완료!

축하합니다! 이제 NEIS 급식 조회 웹앱이 Netlify에서 실시간으로 서비스되고 있습니다.

추가 도움이 필요하면:
- [Netlify 문서](https://docs.netlify.com/)
- [Vite 문서](https://vitejs.dev/)
