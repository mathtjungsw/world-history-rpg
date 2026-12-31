# PC 작업 복구 자료 · 2026-12-31

이 브랜치는 세계사 열전 PC 개발 종료 시점의 기록이다. **병합하거나 배포하지 않는다.** 실제 개발 기준은 최신 `main`과 진행 중인 PR이다. 이 폴더 밖은 [B8 기준판](https://github.com/mathtjungsw/world-history-rpg/commit/efc3a780e4233e742d7d5d5d5027928d3f903134)과 같다.

## 해전 실험

[아직 커밋하지 않았던 해전 실험 파일](naval-trials.mjs.txt)은 원래 `tools/balance/naval-trials.mjs`에 있던 PC 실험 코드의 원문이다. Git 파일 식별자는 `1c123f1b0d798b6a030aa9ebb10d3076eac22664`다. 같은 경로의 [클라우드 B9 파일](https://github.com/mathtjungsw/world-history-rpg/blob/317d433ea6ff97fdc3621ebd6ef6df5ff3d55e84/tools/balance/naval-trials.mjs)은 `5e48881151e1656f1611dc343640b943a9861ba6`이다. [PR #117](https://github.com/mathtjungsw/world-history-rpg/pull/117)의 파일과 결과를 사용한다. PC 실험을 다시 돌리거나 덮어쓰지 않는다.

## 예전 통합 전 기록

처음 두 행은 로컬 브랜치 `codex/history-drafts`, `local/g36-integration-snapshot`의 전체 변경분이다. 나머지 다섯 행은 임시 저장 당시 원본의 변경분이며, 다시 생성할 수 있는 `game.js`, `index.html`, `sw.js`는 제외했다. 각 파일은 원래 기준 커밋에서 독립적으로 만든 패치다. 원래 커밋과 임시 저장 자체는 PC에 남겨 두었다.

| 내용 | 원래 PC 식별자 | 기준 커밋 | 파일 수 | 복원한 Git 트리 |
|---|---|---|---:|---|
| [H3 역사 자료 수정 초안](history-drafts-8c8ba0a5.patch) | `8c8ba0a5e0fe29ae5ecb10c58f59bae1769c3836` | [eb4526ce10](https://github.com/mathtjungsw/world-history-rpg/commit/eb4526ce105e2e1a464a0e26582b0e14f2e60c5e) | 25 | `9b058211a8438e085c8d351a7216ed85227a541f` |
| [36묶음 통합 전 사본](g36-integration-028da576.patch) | `028da576ad0a4ca2df2eabd326cdff79faaedf91` | [5c8ed777fb](https://github.com/mathtjungsw/world-history-rpg/commit/5c8ed777fb8dff18e5d3b5248f2ab3252d37f044) | 71 | `a4325def1fb8ad7cbce3e8edd195b61b115768ed` |
| [38묶음 216편 반영 전](stash-38-adefa5e7.patch) | `adefa5e7e9d62bdf7da8f8637c1c0e89a2961a9e` | [b4fc9aa3dc](https://github.com/mathtjungsw/world-history-rpg/commit/b4fc9aa3dca595a802d7b52e6c0b495dcc030129) | 14 | `29ddf3bb015a51d373c36578a2dca02b9f6bb4e0` |
| [15묶음 통합 전](stash-15-74152157.patch) | `74152157414873db31933eb98f5a15f1f09271a6` | [5d9dd7a96b](https://github.com/mathtjungsw/world-history-rpg/commit/5d9dd7a96b3bb70628aee5e8daa99ccee85a49f9) | 10 | `7382335eceee6c7c2e6a6bc3a77bae2ce13a3796` |
| [13묶음 통합 전](stash-13-b1f3c7f6.patch) | `b1f3c7f6543175ba3c389e0c734dfcf96da07c43` | [88940e93dc](https://github.com/mathtjungsw/world-history-rpg/commit/88940e93dc68c033732008a77fc26213b5be5b12) | 11 | `282232e38c673f2e1d336cc7d43f00d07f2dd098` |
| [12묶음 119~123편·라젠드라 통합 전](stash-12-ad9f0599.patch) | `ad9f05992a0ccefe46d92203f494bd13d26241fc` | [56cad47cd0](https://github.com/mathtjungsw/world-history-rpg/commit/56cad47cd05021bef1ab4c34d61f7f1558b9233f) | 12 | `32fd3832f8897b6300f35adf7f5610928e3e6b9f` |
| [8묶음 이존욱 통합 전](stash-08-03aba78d.patch) | `03aba78db65de9534feb9ac13b281df0eb862465` | [dcccae7f66](https://github.com/mathtjungsw/world-history-rpg/commit/dcccae7f6625beced1ad811483cc34e906f87e81) | 13 | `cfc91edd4bef6275896bf25e6e7eac7761da13df` |

모든 패치를 각 기준 커밋의 별도 임시 인덱스에 적용해 위 트리를 확인했다. 비교가 필요하면 빈 작업 사본에서 해당 기준 커밋을 대상으로 패치 한 개만 `git apply --cached`로 적용하고 `git write-tree` 결과를 표와 대조한다. 최신 코드에 일괄 적용하지 않는다.

H3는 [채택된 변경](https://github.com/mathtjungsw/world-history-rpg/commit/22e81aa2)과 [이후 검토](../docs/history-h3-command.md), 36묶음은 [확정본](https://github.com/mathtjungsw/world-history-rpg/commit/c726ddf7)과 [검증 기록](../docs/history-group36.md)을 따른다. 중간본과 최종본의 차이를 미완료 작업으로 취급하지 않는다.
