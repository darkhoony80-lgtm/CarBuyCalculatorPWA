# 중고차 매입 계산기 PWA

모바일 브라우저에서 앱처럼 사용할 수 있는 중고차 매입 계산기입니다. Vercel 정적 호스팅에 바로 배포할 수 있습니다.

## 구성

- `index.html`: 앱 화면
- `style.css`: 모바일 우선 반응형 디자인
- `app.js`: 계산 로직
- `manifest.json`: 홈 화면 추가용 PWA 매니페스트
- `service-worker.js`: 오프라인 캐시
- `icons/`: PWA 아이콘
- `vercel.json`: Vercel 정적 사이트 설정

## 로컬 확인

파일을 직접 열어도 계산기는 동작합니다. 다만 서비스워커와 홈 화면 추가 기능은 HTTPS 또는 localhost 환경에서 정상 동작합니다.

간단한 로컬 서버 예시:

```powershell
cd C:\CarBuyCalculatorPWA
python -m http.server 8080
```

브라우저에서 `http://localhost:8080` 접속 후 확인합니다.

## GitHub 업로드

1. GitHub에서 새 저장소를 만듭니다.
2. `C:\CarBuyCalculatorPWA` 폴더의 전체 파일을 저장소에 업로드합니다.
3. 저장소 루트에 `index.html`, `manifest.json`, `service-worker.js`, `vercel.json`이 있어야 합니다.

Git 명령 예시:

```powershell
cd C:\CarBuyCalculatorPWA
git init
git add .
git commit -m "Initial PWA release"
git branch -M main
git remote add origin https://github.com/사용자명/저장소명.git
git push -u origin main
```

## Vercel 연결

1. [Vercel](https://vercel.com)에 로그인합니다.
2. `Add New Project`를 선택합니다.
3. GitHub 저장소를 Import합니다.
4. Framework Preset은 `Other` 또는 기본값을 사용합니다.
5. Build Command는 비워둡니다.
6. Output Directory도 비워둡니다.
7. Deploy를 누릅니다.

배포 후 URL은 다음 형태입니다.

```text
https://xxxxx.vercel.app
```

## 모바일 홈 화면 추가

### iPhone Safari

1. Vercel 배포 URL을 Safari로 엽니다.
2. 공유 버튼을 누릅니다.
3. `홈 화면에 추가`를 선택합니다.

### Android Chrome / Samsung Internet

1. Vercel 배포 URL을 엽니다.
2. 메뉴를 누릅니다.
3. `앱 설치` 또는 `홈 화면에 추가`를 선택합니다.

## 오프라인 동작

첫 접속 후 서비스워커가 앱 파일을 캐시합니다. 이후 네트워크가 없어도 마지막으로 캐시된 계산기 화면을 열 수 있습니다.