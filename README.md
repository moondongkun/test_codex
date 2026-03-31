# PulseKPI

AI-based KPI systems와 performance analytics를 빠르게 시연할 수 있는 단일 페이지 웹사이트입니다.

## 기능
- KPI 데이터 입력/수정
- 평균 달성률, 평균 성장률, 리스크 KPI 자동 계산
- 현재값 vs 목표값 차트 시각화 (Chart.js)
- 간단한 AI 스타일 인사이트/3개월 예측 생성

## 실행 방법
정적 파일 기반이라 별도 빌드 없이 브라우저에서 `index.html`을 열면 됩니다.

간단한 로컬 서버 예시:

```bash
python3 -m http.server 8000
```

이후 `http://localhost:8000` 접속.
