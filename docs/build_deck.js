// Skill 소개 슬라이드 생성 — rc-rebar-check
// Theme: Ocean Gradient (deep blue dominant) — 구조/엔지니어링 톤
const pptxgen = require("pptxgenjs");
const p = new pptxgen();
p.defineLayout({ name: "W", width: 13.333, height: 7.5 });
p.layout = "W";

const NAVY = "21295C";     // 가장 진한 (타이틀/결론 배경)
const DEEP = "065A82";     // primary
const TEAL = "1C7293";     // secondary
const ICE  = "CADCFC";     // 밝은 보조
const SAND = "F4F7FB";     // 밝은 본문 배경
const INK  = "1B2430";     // 본문 텍스트
const MUTE = "5B6B7C";     // 캡션
const OK   = "1FA774";     // OK 그린
const NG   = "E04F5F";     // NG 레드
const HF = "Noto Sans CJK KR"; // header
const BF = "Noto Sans CJK KR"; // body
const MONO = "Consolas";

const W = 13.333, H = 7.5;

function bg(s, c) { s.background = { color: c }; }
// 좌측 굵은 컬러 보더 모티프 (반복 사용)
function leftbar(s, c) {
  s.addShape("rect", { x: 0, y: 0, w: 0.22, h: H, fill: { color: c } });
}
function tag(s, t, x, y, c) {
  s.addText(t, { x, y, w: 2.4, h: 0.42, fontFace: HF, fontSize: 12, bold: true,
    color: "FFFFFF", fill: { color: c }, align: "center", valign: "middle",
    rectRadius: 0.08, shape: "roundRect" });
}

/* ---------- Slide 1 : Title ---------- */
let s = p.addSlide(); bg(s, NAVY);
s.addShape("rect", { x: 0, y: 0, w: W, h: 0.28, fill: { color: TEAL } });
s.addShape("rect", { x: 0, y: H - 0.28, w: W, h: 0.28, fill: { color: TEAL } });
s.addText("Agent Skill", { x: 0.9, y: 1.35, w: 5, h: 0.5, fontFace: HF,
  fontSize: 16, color: ICE, bold: true, charSpacing: 3 });
s.addText("rc-rebar-check", { x: 0.85, y: 1.85, w: 11.6, h: 1.2, fontFace: MONO,
  fontSize: 60, bold: true, color: "FFFFFF" });
s.addText("RC 부재 철근비 KDS 한계 빠른 검토 스킬", { x: 0.9, y: 3.15, w: 11.5, h: 0.8,
  fontFace: HF, fontSize: 26, color: ICE });
s.addText("보 · 기둥 · 벽체 · 슬래브 철근비를 한국설계기준 한계와 대조해\n구조계산서 스타일 OK/NG 표로 즉시 출력",
  { x: 0.9, y: 4.0, w: 11, h: 1.0, fontFace: BF, fontSize: 16, color: "D6E2F2",
    lineSpacingMultiple: 1.25 });
s.addText("경희대 LLM-AE-AI · Week 05 Agent Skills 과제   |   baekjw",
  { x: 0.9, y: 6.45, w: 11.5, h: 0.4, fontFace: BF, fontSize: 12, color: ICE });

/* ---------- Slide 2 : 문제 / 왜 ---------- */
s = p.addSlide(); bg(s, SAND); leftbar(s, DEEP);
s.addText("왜 이 스킬인가", { x: 0.7, y: 0.55, w: 11, h: 0.7, fontFace: HF,
  fontSize: 34, bold: true, color: NAVY });
s.addText("철근비 한계 확인은 설계·검토 때마다 반복되지만, 매번 손으로 식을 떠올리면 실수가 난다.",
  { x: 0.72, y: 1.35, w: 11.8, h: 0.6, fontFace: BF, fontSize: 16, color: MUTE });

const probs = [
  ["반복되는 암산", "√fck/fy, β1, 최소·최대 철근비를 매번 손계산 → 단위·조항 혼동"],
  ["근거 누락", "OK/NG만 적고 KDS 조항 번호를 빼먹어 검토 추적성이 떨어짐"],
  ["LLM 환각 위험", "모델이 한계식을 자체 암산하면 그럴듯하지만 틀린 수치가 본문에 들어감"],
];
let y = 2.15;
probs.forEach(([h, d], i) => {
  s.addShape("roundRect", { x: 0.7, y, w: 11.9, h: 1.25, fill: { color: "FFFFFF" },
    line: { color: ICE, width: 1 }, rectRadius: 0.08,
    shadow: { type: "outer", color: "9FB3C8", opacity: 0.3, blur: 6, offset: 2, angle: 90 } });
  s.addShape("rect", { x: 0.7, y, w: 0.12, h: 1.25, fill: { color: NG } });
  s.addText(String(i + 1), { x: 0.95, y: y + 0.2, w: 0.85, h: 0.85, fontFace: HF,
    fontSize: 30, bold: true, color: DEEP, align: "center", valign: "middle" });
  s.addText(h, { x: 1.95, y: y + 0.18, w: 10.4, h: 0.45, fontFace: HF, fontSize: 19,
    bold: true, color: INK });
  s.addText(d, { x: 1.95, y: y + 0.63, w: 10.4, h: 0.5, fontFace: BF, fontSize: 14.5,
    color: MUTE });
  y += 1.45;
});

/* ---------- Slide 3 : 무엇을 / 언제 ---------- */
s = p.addSlide(); bg(s, SAND); leftbar(s, TEAL);
s.addText("무엇을 · 언제 쓰는가", { x: 0.7, y: 0.55, w: 11, h: 0.7, fontFace: HF,
  fontSize: 34, bold: true, color: NAVY });
s.addText("단면과 철근을 정한 뒤 “철근비 적정한가?”를 물으면 SKILL.md의 description이 매칭되어 자동 활성화된다.",
  { x: 0.72, y: 1.32, w: 11.8, h: 0.6, fontFace: BF, fontSize: 15, color: MUTE });

// 좌: 트리거 예시
s.addText("이렇게 물으면 발동", { x: 0.7, y: 2.0, w: 5.6, h: 0.45, fontFace: HF,
  fontSize: 17, bold: true, color: DEEP });
const triggers = [
  "“이 보 단면 최소철근 만족해?”",
  "“기둥 철근비 검토표 만들어줘”",
  "“ρ가 최대철근비 넘었는지 봐줘”",
  "“벽체 수직·수평 철근비 OK야?”",
];
let ty = 2.55;
triggers.forEach((t) => {
  s.addShape("roundRect", { x: 0.7, y: ty, w: 5.75, h: 0.7, fill: { color: "FFFFFF" },
    line: { color: ICE, width: 1 }, rectRadius: 0.06 });
  s.addText(t, { x: 0.95, y: ty, w: 5.3, h: 0.7, fontFace: BF, fontSize: 14.5,
    color: INK, valign: "middle" });
  ty += 0.85;
});

// 우: 부재 표
s.addText("지원 부재와 KDS 근거", { x: 6.7, y: 2.0, w: 6, h: 0.45, fontFace: HF,
  fontSize: 17, bold: true, color: DEEP });
const rows = [
  ["부재", "검토 철근비", "KDS 조항"],
  ["보 beam", "ρ = As/(b·d) 최소·최대", "14 20 20"],
  ["기둥 column", "ρg = Ast/Ag (1~8%)", "14 20 50"],
  ["벽체 wall", "ρv, ρh 최소", "14 20 72"],
  ["슬래브 slab", "수축·온도철근 최소", "14 20 50"],
];
const tbl = rows.map((r, ri) => r.map((c) => ({
  text: c,
  options: {
    fontFace: ri === 0 ? HF : BF, fontSize: ri === 0 ? 13 : 13.5,
    bold: ri === 0, color: ri === 0 ? "FFFFFF" : INK,
    fill: { color: ri === 0 ? DEEP : (ri % 2 ? "FFFFFF" : "EAF1FA") },
    align: "left", valign: "middle", margin: [3, 5, 3, 5],
  },
})));
s.addTable(tbl, { x: 6.7, y: 2.55, w: 5.9, colW: [1.7, 2.85, 1.35], rowH: 0.62,
  border: { type: "solid", color: ICE, pt: 1 } });

/* ---------- Slide 4 : 동작 흐름 ---------- */
s = p.addSlide(); bg(s, "FFFFFF"); leftbar(s, DEEP);
s.addText("동작 흐름 — Progressive Disclosure", { x: 0.7, y: 0.55, w: 12, h: 0.7,
  fontFace: HF, fontSize: 32, bold: true, color: NAVY });

const steps = [
  ["1", "트리거", "description 매칭 시\nSKILL.md 본문 로드", DEEP],
  ["2", "입력 확정", "fck·fy·단면·철근량\n부족하면 되묻기", TEAL],
  ["3", "스크립트 실행", "check_rebar_ratio.py\n— LLM 암산 금지", DEEP],
  ["4", "표 + 근거 출력", "구조계산서 OK/NG\n+ KDS 조항·한계 고지", TEAL],
];
let sx = 0.7;
const cw = 2.85, gap = 0.32;
steps.forEach(([n, h, d, c], i) => {
  const x = sx + i * (cw + gap);
  s.addShape("roundRect", { x, y: 2.0, w: cw, h: 2.5, fill: { color: SAND },
    line: { color: c, width: 1.5 }, rectRadius: 0.1 });
  s.addShape("ellipse", { x: x + cw / 2 - 0.42, y: 2.25, w: 0.84, h: 0.84,
    fill: { color: c } });
  s.addText(n, { x: x + cw / 2 - 0.42, y: 2.25, w: 0.84, h: 0.84, fontFace: HF,
    fontSize: 30, bold: true, color: "FFFFFF", align: "center", valign: "middle" });
  s.addText(h, { x: x + 0.1, y: 3.25, w: cw - 0.2, h: 0.5, fontFace: HF, fontSize: 18,
    bold: true, color: INK, align: "center" });
  s.addText(d, { x: x + 0.15, y: 3.78, w: cw - 0.3, h: 0.65, fontFace: BF, fontSize: 13,
    color: MUTE, align: "center", lineSpacingMultiple: 1.1 });
  if (i < steps.length - 1) {
    s.addText("›", { x: x + cw + 0.01, y: 2.0, w: gap, h: 2.5, fontFace: HF,
      fontSize: 30, bold: true, color: TEAL, align: "center", valign: "middle" });
  }
});
s.addShape("roundRect", { x: 0.7, y: 5.0, w: 11.95, h: 1.55, fill: { color: NAVY },
  rectRadius: 0.1 });
s.addText("핵심 원칙", { x: 1.0, y: 5.2, w: 3, h: 0.4, fontFace: HF, fontSize: 15,
  bold: true, color: ICE });
s.addText([
  { text: "계산은 스크립트가, 설명은 LLM이.", options: { bold: true, color: "FFFFFF" } },
  { text: "  한계식·β1·ρmax는 stdlib 파이썬이 산정하고 LLM은 그 출력만 인용 — 환각 차단. 모든 판정엔 KDS 조항이 따라붙는다.",
    options: { color: "D6E2F2" } },
], { x: 1.0, y: 5.6, w: 11.4, h: 0.85, fontFace: BF, fontSize: 14.5,
  lineSpacingMultiple: 1.15 });

/* ---------- Slide 5 : 실제 출력 ---------- */
s = p.addSlide(); bg(s, SAND); leftbar(s, TEAL);
s.addText("실제 출력 예시", { x: 0.7, y: 0.55, w: 11, h: 0.7, fontFace: HF,
  fontSize: 34, bold: true, color: NAVY });
s.addText("명령:  python3 check_rebar_ratio.py --member beam --fck 24 --fy 400 --b 300 --d 540 --As 1520",
  { x: 0.72, y: 1.35, w: 12, h: 0.5, fontFace: MONO, fontSize: 13, color: DEEP });

// 터미널 카드
s.addShape("roundRect", { x: 0.7, y: 1.95, w: 8.0, h: 4.85, fill: { color: "0E1726" },
  rectRadius: 0.08 });
s.addText([
  { text: "RC 철근비 검토  |  부재: 보(휨부재)\n", options: { color: "9DE0FF", bold: true } },
  { text: "입력 : fck=24 fy=400 b=300 d=540 As=1520\n", options: { color: "C7D2E0" } },
  { text: "산정 : ρ = As/(b·d) = 0.00938 (0.938%)\n", options: { color: "C7D2E0" } },
  { text: "──────────────────────────────────────────\n", options: { color: "44546A" } },
  { text: "최소철근비 ρ_min   0.00350  0.00938  ρ≥ρmin  ", options: { color: "C7D2E0" } },
  { text: "OK\n", options: { color: "5CE0A0", bold: true } },
  { text: "  └ KDS 14 20 20 4.2.2\n", options: { color: "7C8BA0" } },
  { text: "최대철근비 ρ_max   0.01844  0.00938  ρ≤ρmax  ", options: { color: "C7D2E0" } },
  { text: "OK\n", options: { color: "5CE0A0", bold: true } },
  { text: "  └ KDS 14 20 20 4.1.2\n", options: { color: "7C8BA0" } },
  { text: "──────────────────────────────────────────\n", options: { color: "44546A" } },
  { text: "종합판정 : OK (철근비 한계 만족)", options: { color: "5CE0A0", bold: true } },
], { x: 0.95, y: 2.2, w: 7.55, h: 4.4, fontFace: MONO, fontSize: 12.5,
  valign: "top", lineSpacingMultiple: 1.18 });

// 우측 포인트
const pts = [
  ["구조계산서 스타일", "한계값·산정값·조건·판정을 한 표로", OK],
  ["조항 자동 표기", "각 행에 KDS 근거가 따라붙음", TEAL],
  ["종료코드 0/1", "OK=0, NG=1 — 자동화 파이프 연동", DEEP],
];
let py = 2.05;
pts.forEach(([h, d, c]) => {
  s.addShape("roundRect", { x: 8.95, y: py, w: 3.65, h: 1.45, fill: { color: "FFFFFF" },
    line: { color: ICE, width: 1 }, rectRadius: 0.08 });
  s.addShape("ellipse", { x: 9.2, y: py + 0.28, w: 0.34, h: 0.34, fill: { color: c } });
  s.addText(h, { x: 9.68, y: py + 0.22, w: 2.8, h: 0.45, fontFace: HF, fontSize: 15,
    bold: true, color: INK });
  s.addText(d, { x: 9.2, y: py + 0.72, w: 3.25, h: 0.6, fontFace: BF, fontSize: 12.5,
    color: MUTE, lineSpacingMultiple: 1.05 });
  py += 1.62;
});

/* ---------- Slide 6 : 구성 / 설치 / 한계 ---------- */
s = p.addSlide(); bg(s, NAVY);
s.addText("구성 · 설치 · 범위", { x: 0.7, y: 0.55, w: 11, h: 0.7, fontFace: HF,
  fontSize: 34, bold: true, color: "FFFFFF" });

// 파일 구성
s.addText("스킬 구성", { x: 0.7, y: 1.5, w: 5, h: 0.4, fontFace: HF, fontSize: 17,
  bold: true, color: ICE });
s.addShape("roundRect", { x: 0.7, y: 1.95, w: 5.85, h: 2.5, fill: { color: "172042" },
  rectRadius: 0.08 });
s.addText([
  { text: "rc-rebar-check/\n", options: { bold: true, color: "9DE0FF" } },
  { text: "├─ SKILL.md            ", options: { color: "D6E2F2" } },
  { text: "트리거·절차\n", options: { color: "8AA0BC" } },
  { text: "├─ references/\n", options: { color: "D6E2F2" } },
  { text: "│   └ kds_rebar_limits.md  ", options: { color: "D6E2F2" } },
  { text: "근거\n", options: { color: "8AA0BC" } },
  { text: "└─ scripts/\n", options: { color: "D6E2F2" } },
  { text: "    └ check_rebar_ratio.py ", options: { color: "D6E2F2" } },
  { text: "계산", options: { color: "8AA0BC" } },
], { x: 0.95, y: 2.2, w: 5.4, h: 2.0, fontFace: MONO, fontSize: 13,
  valign: "top", lineSpacingMultiple: 1.25 });

// 설치
s.addText("로컬 설치", { x: 6.9, y: 1.5, w: 5, h: 0.4, fontFace: HF, fontSize: 17,
  bold: true, color: ICE });
s.addShape("roundRect", { x: 6.9, y: 1.95, w: 5.7, h: 2.5, fill: { color: "172042" },
  rectRadius: 0.08 });
s.addText([
  { text: "# 개인용 (모든 프로젝트)\n", options: { color: "8AA0BC" } },
  { text: "cp -r rc-rebar-check \\\n   ~/.claude/skills/\n\n", options: { color: "9DE0FF" } },
  { text: "# 프로젝트용 (팀 공유)\n", options: { color: "8AA0BC" } },
  { text: "cp -r rc-rebar-check \\\n   <proj>/.claude/skills/\n", options: { color: "9DE0FF" } },
  { text: "→ Claude Code 재시작 후 자동 발동", options: { color: "D6E2F2" } },
], { x: 7.15, y: 2.2, w: 5.25, h: 2.0, fontFace: MONO, fontSize: 12.5,
  valign: "top", lineSpacingMultiple: 1.2 });

// 범위/한계 배너
s.addShape("roundRect", { x: 0.7, y: 4.75, w: 11.9, h: 1.9, fill: { color: "2A1B2E" },
  line: { color: NG, width: 1.5 }, rectRadius: 0.1 });
s.addText("⚠  범위 — 무엇을 하지 않는가", { x: 1.0, y: 4.95, w: 11, h: 0.45,
  fontFace: HF, fontSize: 16, bold: true, color: "FFC9CF" });
s.addText([
  { text: "철근비 한계 1차 스크리닝", options: { bold: true, color: "FFFFFF" } },
  { text: " 도구다. 강도(Mn/Vn)·DCR·정착/이음/간격·내진상세는 포함하지 않는다.\n권위 있는 최종 판정은 결정론 설계엔진 또는 KDS 원문 조회로 재확인한다. — 정직한 범위 선언이 곧 신뢰.",
    options: { color: "E8D6DA" } },
], { x: 1.0, y: 5.45, w: 11.4, h: 1.05, fontFace: BF, fontSize: 14.5,
  lineSpacingMultiple: 1.2 });

p.writeFile({ fileName: "/home/kds/rc-rebar-check-skill/docs/rc-rebar-check_소개.pptx" })
  .then((f) => console.log("WROTE", f));
