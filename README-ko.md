<div align="center">

# dsh-patent-fto

**DSH용 오프라인 우선 BYOD 특허·FTO 예비 비교 플러그인: 제19조 비밀유지심사 게이트, 중국 3종 특허 라우팅, 기술 특징 비교 매트릭스 및 심사관 X/Y 인용 스노볼링 제공**

> Digital Staff Hub (DSH) `0.3.x / 0.4.x` 호환 · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-patent-fto`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · **한국어** · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## 주요 기능

- **제19조 비밀유지심사 게이트**: `patent_fto_preflight_check`로 미출원 발명 여부와 심사 통과 상태를 확인해 미승인 외부 조회를 차단하고 `offline-byod`로 안내합니다.
- **오프라인 BYOD 특허 배치 분석**: `patent_fto_analyze_byod`로 로컬 PatSnap / IncoPat / Espacenet CSV·JSON을 처리해 기술 문서를 기기 밖으로 내보내지 않습니다.
- **3종 특허 라우팅 및 특징 매트릭스**: 문언/균등 위험 예비 비교 매트릭스와 심사관 X/Y 인용 단서를 생성합니다.
- **선택적 EPO OPS 서브패스**: `dsh-patent-fto/epo-ops`는 `ART19_CONFIDENTIALITY_BLOCK`, 주간 `3.5 GB` 상한, 정제된 CQL 쿼리를 강제합니다.

## 빠른 시작

DSH 프로필에 플러그인을 설치합니다:

```bash
dsh plugin --profile <name> add dsh-patent-fto
```

DSH 세션에서 `patent_fto_preflight_check`를 먼저 실행한 뒤 `technicalFeatures`와 로컬 특허 CSV/JSON을 `patent_fto_analyze_byod`에 전달하세요.

## 도구 목록

| 도구 이름 | 권한 경계 | 설명 |
| :--- | :--- | :--- |
| `patent_fto_preflight_check` | 로컬 읽기 전용 | 미출원 발명 및 비밀유지심사 상태를 점검해 `offline-byod` / `external-ops` 경계 판정 |
| `patent_fto_analyze_byod` | 로컬 읽기 전용 | 로컬 특허 JSON/CSV를 파싱해 예비 특징 매트릭스와 X/Y 인용 단서 생성 |

## 설정

기본 BYOD 모드는 무설정(`cordis.patch.yml`의 `config: {}`)이며 API 키나 네트워크 요청이 필요하지 않습니다. 자세한 파라미터와 CSV 헤더는 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 보안 및 격리

- **기본 `network:none` 및 `credentials:none`**: 핵심 BYOD 검토는 완전 오프라인으로 실행됩니다.
- **강제 비밀유지심사 게이트**: 사전 점검과 선택적 `epo-ops` 어댑터 모두 제19조 차단을 우선 적용합니다.
- **법률 자문 아님**: 출력은 내부 예비 검토 참고용이며 **공식 FTO 법률 의견서가 아닙니다**.

## 문서 및 라이선스

- 파라미터 및 CSV 참고: [docs/configuration.md](docs/configuration.md)
- 마켓 소개 문서: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- 스크린샷 스토리보드: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 라이선스: [LICENSE](LICENSE)
