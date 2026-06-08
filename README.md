# rc-rebar-check — RC 부재 철근비 KDS 한계 빠른 검토 Skill

[Claude Code / Claude Agent](https://docs.claude.com/en/docs/claude-code) 용 **Agent Skill**입니다.
RC 부재(보·기둥·벽체·슬래브)의 **철근비**를 한국설계기준(KDS)의 최소·최대 한계와 비교해
**구조계산서 스타일 OK/NG 표**로 출력합니다.

> 경희대 LLM-AE-AI 강의 Week 05 (Agent Skills) 과제 제출물.

## 무엇을 / 언제

| 상황 | 예시 질문 |
|---|---|
| 단면·철근을 정하고 한계 확인이 필요할 때 | "이 보 단면 최소철근 만족해?" |
| 검토 보고서에 OK/NG 판정행이 필요할 때 | "기둥 철근비 검토표 만들어줘" |
| 빠른 sanity check | "ρ가 최대철근비 넘었는지 봐줘" |

지원 부재와 근거 조항:

| member | 검토 철근비 | KDS 조항 |
|---|---|---|
| `beam`   보       | ρ = As/(b·d) 최소·최대 | KDS 14 20 20 4.2.2 / 4.1.2 |
| `column` 기둥     | ρg = Ast/Ag (1~8%)     | KDS 14 20 50 4.4.2 |
| `wall`   벽체     | ρv, ρh 최소            | KDS 14 20 72 4.2 |
| `slab`   슬래브   | 수축·온도철근 최소     | KDS 14 20 50 4.6.2 |

## 설치 (로컬)

**Personal skill** (모든 프로젝트에서 사용):

```bash
git clone https://github.com/<YOUR_ID>/rc-rebar-check-skill.git
cp -r rc-rebar-check-skill/rc-rebar-check ~/.claude/skills/
# Claude Code 재시작
```

**Project skill** (특정 프로젝트/팀 공유):

```bash
cp -r rc-rebar-check ~/your-project/.claude/skills/
```

설치 후 Claude Code에서 자연어로 요청하면 `description` 매칭 시 자동 활성화됩니다.

## 직접 실행 (Skill 없이도 동작)

순수 Python 표준 라이브러리만 사용 — 의존성 없음.

```bash
python3 rc-rebar-check/scripts/check_rebar_ratio.py \
    --member beam --fck 24 --fy 400 --b 300 --d 540 --As 1520

python3 rc-rebar-check/scripts/check_rebar_ratio.py --json examples/beam_sample.json
```

종료코드: `0` = 종합 OK, `1` = NG(한계 위반).

## 구성

```
rc-rebar-check/
├── SKILL.md                       # 트리거·절차·출력형식 (frontmatter 포함)
├── references/
│   └── kds_rebar_limits.md        # KDS 한계값 근거·가정·예외 (Level-3)
└── scripts/
    └── check_rebar_ratio.py       # 철근비 산정·판정 (stdlib only)
examples/                          # 부재별 입력 샘플 JSON
docs/                              # Skill 소개 슬라이드
```

## 한계 (중요)

철근비 한계 **1차 스크리닝**입니다. 강도(Mn/Vn)·DCR·정착/이음/간격 상세규정·내진상세는
포함하지 않습니다. 권위 있는 최종 판정은 결정론 설계엔진 또는 KDS 원문으로 재확인하세요.

## 라이선스

MIT
