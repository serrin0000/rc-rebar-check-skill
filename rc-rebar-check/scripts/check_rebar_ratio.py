#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
check_rebar_ratio.py — RC 부재 철근비 KDS 한계 빠른 검토 (자체완결, stdlib only)

KDS(한국설계기준) 콘크리트구조 설계기준에 따른 RC 부재의 철근비를
최소/최대 한계와 비교하고, 구조계산서 스타일의 OK/NG 표를 출력한다.

지원 부재:
  beam   휨부재(보)        — 인장철근비 ρ = As/(b·d)
  column 압축부재(기둥)    — 축방향 전체철근비 ρg = Ast/Ag
  wall   벽체/전단벽       — 수직/수평 최소철근비 ρv, ρh
  slab   1방향 슬래브      — 수축·온도(최소 휨)철근비 ρ = As/(b·h)

주의: 본 스크립트는 "철근비 한계"만 보는 1차 스크리닝(sanity check)이다.
      강도(Mn/Vn)·DCR·상세규정(정착/이음/간격 전수)을 대체하지 않는다.
      권위 있는 판정은 결정론 설계엔진 / KDS 원문으로 재확인할 것.

사용 예:
  python check_rebar_ratio.py --member beam   --fck 24 --fy 400 --b 300 --d 540 --As 1520
  python check_rebar_ratio.py --member column --fck 27 --fy 400 --Ag 160000 --Ast 4500
  python check_rebar_ratio.py --member wall   --fck 24 --fy 400 --t 200 --bar 16 --rho_v 0.0015 --rho_h 0.0025
  python check_rebar_ratio.py --member slab   --fck 24 --fy 400 --b 1000 --h 200 --As 900
  python check_rebar_ratio.py --json examples/beam_sample.json
"""
import argparse
import json
import math
import sys


# ---------------------------------------------------------------------------
# KDS 계수
# ---------------------------------------------------------------------------
def beta1(fck):
    """KDS 14 20 20 — 등가 응력블록 깊이계수 β1.
    fck <= 40MPa : 0.80, 초과 시 0.007/MPa 감소, 하한 0.65."""
    if fck <= 40.0:
        return 0.80
    return max(0.65, 0.80 - 0.007 * (fck - 40.0))


# ---------------------------------------------------------------------------
# 부재별 한계 계산
# ---------------------------------------------------------------------------
def check_beam(p):
    fck, fy = p["fck"], p["fy"]
    b, d, As = p["b"], p["d"], p["As"]
    rho = As / (b * d)

    # 최소 인장철근비 (KDS 14 20 20 4.2.2)
    rho_min = max(0.25 * math.sqrt(fck) / fy, 1.4 / fy)
    # 최대 인장철근비 — 순인장변형률 εt >= 0.004 조건 (KDS 14 20 20 4.1.2)
    # ρmax = 0.85·β1·(fck/fy)·εcu/(εcu+0.004),  εcu = 0.0033 (KDS)
    ecu = 0.0033
    rho_max = 0.85 * beta1(fck) * (fck / fy) * ecu / (ecu + 0.004)

    rows = [
        ("최소철근비 ρ_min", rho_min, rho, "ρ ≥ ρ_min", rho >= rho_min - 1e-9,
         "KDS 14 20 20 4.2.2"),
        ("최대철근비 ρ_max(εt≥0.004)", rho_max, rho, "ρ ≤ ρ_max", rho <= rho_max + 1e-9,
         "KDS 14 20 20 4.1.2"),
    ]
    summary = f"인장철근비 ρ = As/(b·d) = {rho:.5f} ({rho*100:.3f}%)"
    return rho, rows, summary


def check_column(p):
    Ag, Ast = p["Ag"], p["Ast"]
    rho_g = Ast / Ag
    # 축방향 철근비 0.01 ~ 0.08 (KDS 14 20 50 4.4.2)
    rho_min, rho_max = 0.01, 0.08
    rows = [
        ("최소 축철근비 ρg_min", rho_min, rho_g, "ρg ≥ 0.01", rho_g >= rho_min - 1e-9,
         "KDS 14 20 50 4.4.2"),
        ("최대 축철근비 ρg_max", rho_max, rho_g, "ρg ≤ 0.08", rho_g <= rho_max + 1e-9,
         "KDS 14 20 50 4.4.2"),
    ]
    summary = f"전체 축철근비 ρg = Ast/Ag = {rho_g:.5f} ({rho_g*100:.3f}%)  [이음부 ρg≤0.04 권장]"
    return rho_g, rows, summary


def check_wall(p):
    fy = p["fy"]
    bar = p.get("bar", 16)          # 사용 철근 호칭(mm), D16 기준 분기
    rho_v = p["rho_v"]              # 수직(종방향) 철근비
    rho_h = p["rho_h"]              # 수평(횡방향) 철근비
    # KDS 14 20 72 4.2 — 최소 벽체 철근비
    if bar <= 16 and fy >= 400:
        rv_min, rh_min = 0.0012, 0.0020
    else:
        rv_min, rh_min = 0.0015, 0.0025
    rows = [
        ("최소 수직철근비 ρv_min", rv_min, rho_v, "ρv ≥ ρv_min", rho_v >= rv_min - 1e-9,
         "KDS 14 20 72 4.2"),
        ("최소 수평철근비 ρh_min", rh_min, rho_h, "ρh ≥ ρh_min", rho_h >= rh_min - 1e-9,
         "KDS 14 20 72 4.2"),
    ]
    summary = (f"벽체 철근비 ρv = {rho_v:.5f}, ρh = {rho_h:.5f}  "
               f"(분기: D{bar}, fy={fy})")
    return (rho_v, rho_h), rows, summary


def check_slab(p):
    fy = p["fy"]
    b, h, As = p["b"], p["h"], p["As"]
    rho = As / (b * h)
    # 수축·온도철근(1방향 슬래브 최소 휨철근) — KDS 14 20 50 4.6.2
    if fy <= 350:
        rho_min = 0.0020
    elif abs(fy - 400) < 1e-6:
        rho_min = 0.0018
    else:
        rho_min = max(0.0014, 0.0018 * 400.0 / fy)
    rows = [
        ("최소 수축·온도철근비", rho_min, rho, "ρ ≥ ρ_min", rho >= rho_min - 1e-9,
         "KDS 14 20 50 4.6.2"),
    ]
    summary = f"슬래브 철근비 ρ = As/(b·h) = {rho:.5f} ({rho*100:.3f}%)"
    return rho, rows, summary


CHECKERS = {
    "beam": check_beam,
    "column": check_column,
    "wall": check_wall,
    "slab": check_slab,
}

REQUIRED = {
    "beam":   ["fck", "fy", "b", "d", "As"],
    "column": ["Ag", "Ast"],
    "wall":   ["fy", "rho_v", "rho_h"],
    "slab":   ["fy", "b", "h", "As"],
}


# ---------------------------------------------------------------------------
# 출력 (구조계산서 스타일)
# ---------------------------------------------------------------------------
def render(member, p, rows, summary):
    title = {"beam": "보(휨부재)", "column": "기둥(압축부재)",
             "wall": "벽체/전단벽", "slab": "1방향 슬래브"}[member]
    line = "=" * 78
    out = []
    out.append(line)
    out.append(f" RC 철근비 검토  |  부재: {title}  (member={member})")
    out.append(line)
    # 입력 echo
    keys = ", ".join(f"{k}={p[k]}" for k in REQUIRED[member] if k in p)
    out.append(f" 입력  : {keys}")
    out.append(f" 산정  : {summary}")
    out.append("-" * 78)
    out.append(f" {'검토항목':<26}{'한계값':>12}{'산정값':>12}{'조건':>14}{'판정':>6}")
    out.append("-" * 78)
    overall = True
    for name, limit, val, cond, ok, ref in rows:
        overall = overall and ok
        out.append(f" {name:<26}{limit:>12.5f}{val:>12.5f}{cond:>14}"
                   f"{('OK' if ok else 'NG'):>6}")
        out.append(f"   └ 근거: {ref}")
    out.append("-" * 78)
    out.append(f" 종합판정 : {'OK (철근비 한계 만족)' if overall else 'NG — 재설계 필요'}")
    out.append(line)
    out.append(" ※ 본 검토는 철근비 한계 1차 스크리닝이며 강도(Mn/Vn)·DCR·정착/이음/간격")
    out.append("   상세규정을 대체하지 않는다. 권위 판정은 설계엔진·KDS 원문으로 재확인.")
    out.append(line)
    return "\n".join(out), overall


def main(argv=None):
    ap = argparse.ArgumentParser(description="RC 부재 철근비 KDS 한계 빠른 검토")
    ap.add_argument("--json", help="입력 JSON 파일 경로 (CLI 인자 대신 사용)")
    ap.add_argument("--member", choices=list(CHECKERS))
    for k in ["fck", "fy", "b", "d", "h", "As", "Ag", "Ast", "t",
              "rho_v", "rho_h", "bar"]:
        ap.add_argument(f"--{k}", type=float)
    args = ap.parse_args(argv)

    if args.json:
        with open(args.json, encoding="utf-8") as f:
            p = json.load(f)
        member = p.get("member")
    else:
        member = args.member
        p = {k: getattr(args, k) for k in vars(args)
             if k not in ("json", "member") and getattr(args, k) is not None}
    if member == "wall" and "bar" in p:
        p["bar"] = int(p["bar"])

    if member not in CHECKERS:
        ap.error("--member (beam|column|wall|slab) 또는 --json 필요")
    missing = [k for k in REQUIRED[member] if k not in p]
    if missing:
        ap.error(f"{member} 검토에 필요한 인자 누락: {missing}")

    _, rows, summary = CHECKERS[member](p)
    text, overall = render(member, p, rows, summary)
    print(text)
    return 0 if overall else 1


if __name__ == "__main__":
    sys.exit(main())
