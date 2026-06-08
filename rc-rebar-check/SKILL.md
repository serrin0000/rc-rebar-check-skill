---
name: rc-rebar-check
description: RC 부재(보·기둥·벽체·슬래브)의 철근비를 KDS 한국설계기준의 최소·최대 한계와 비교해 구조계산서 스타일 OK/NG 표로 출력한다. 단면(b,d,h)·철근량(As,Ast)·철근비(ρ) 같은 입력으로 "철근비 검토", "최소철근/최대철근 만족하는지", "이 단면 철근 적정한지"를 물을 때 사용한다. KDS 14 20 20 / 14 20 50 / 14 20 72 조항 근거를 함께 표기한다.
allowed-tools: Bash, Read, Grep, Glob
---

# rc-rebar-check — RC 부재 철근비 KDS 한계 빠른 검토

> **이 Skill은 "철근비 한계 1차 스크리닝" 도구다.** 강도(Mn/Vn)·DCR·정착/이음/간격
> 상세규정은 다루지 않는다. 권위 있는 최종 판정은 결정론 설계엔진 또는 KDS 원문으로 한다.

- 계산 로직: [scripts/check_rebar_ratio.py](scripts/check_rebar_ratio.py) — stdlib만 사용, 자체완결
- 한계값 근거: [references/kds_rebar_limits.md](references/kds_rebar_limits.md) — 조항·가정·예외 (필요 시에만 읽기)

## 언제 호출되는가

다음 중 하나라도 해당하면 본 Skill의 절차를 따른다.

- 사용자가 보/기둥/벽체/슬래브 단면과 철근을 주고 "철근비 검토해줘", "최소철근 만족해?",
  "최대철근비 넘었어?", "이 단면 철근 적정해?"를 물을 때
- `ρ`, `As/(b·d)`, `Ast/Ag`, 최소철근비·최대철근비·수축온도철근 같은 표현이 나올 때
- 설계 검토 보고서에 철근비 OK/NG 판정행을 넣어야 할 때

## 의무 절차

### Step 1 — 부재 종류와 입력값 확정

| member | 필요한 입력 |
|---|---|
| `beam`   (보)        | fck, fy, b, d, As |
| `column` (기둥)      | Ag, Ast |
| `wall`   (벽체)      | fy, rho_v, rho_h  (+ 선택 bar) |
| `slab`   (슬래브)    | fy, b, h, As |

입력이 부족하면 **추정하지 말고 사용자에게 되묻는다**. (단면치수 mm, 면적 mm², fck/fy MPa)

### Step 2 — 스크립트 실행 (직접 계산 금지)

LLM이 철근비 한계를 머릿속으로 계산해 본문에 적지 않는다. 반드시 스크립트를 실행한다.

```bash
# CLI 인자
python3 scripts/check_rebar_ratio.py --member beam --fck 24 --fy 400 --b 300 --d 540 --As 1520

# 또는 JSON 입력
python3 scripts/check_rebar_ratio.py --json examples/beam_sample.json
```

종료코드: **0 = 종합 OK**, **1 = NG(한계 위반)**. 스크립트 stdout(표)을 그대로 인용한다.

### Step 3 — 결과 해석과 KDS 조항 표기

- 표의 `근거: KDS …` 행을 응답에 그대로 옮긴다. 조항 번호를 임의로 바꾸거나 추가하지 않는다.
- NG가 있으면 어떤 한계를(최소/최대) 어느 방향으로 위반했는지 한 줄로 짚는다.
- 더 깊은 근거(가정·예외·β1 등)가 필요하면 [references/kds_rebar_limits.md](references/kds_rebar_limits.md)를 읽는다.

### Step 4 — 한계 고지 (필수)

응답 끝에 다음을 반드시 명시한다.

> 본 검토는 철근비 한계 1차 스크리닝이며 강도(Mn/Vn)·DCR·정착/이음/간격 상세는 포함하지 않음.
> 권위 판정은 설계엔진·KDS 원문으로 재확인 필요.

## 출력 형식

스크립트의 구조계산서 스타일 표를 그대로 보여주고, 아래 요약을 덧붙인다.

```
■ 검토 부재 : 보(휨부재), fck=24 / fy=400
■ 산정 철근비 : ρ = 0.00938 (0.938%)
■ 종합 판정 : OK
■ 근거 : KDS 14 20 20 4.2.2 (최소), KDS 14 20 20 4.1.2 (최대)
```

## 금지 사항

- LLM이 √fck/fy, β1, ρ_max 등을 자체 암산해 본문 수치로 적기 (반드시 스크립트 출력 사용)
- references에 없는 KDS 조항 번호를 만들어 붙이기
- 한계 고지(Step 4) 없이 "OK/안전" 단정
- 입력 부족 시 임의 가정으로 계산 강행
