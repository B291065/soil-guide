export type PlantMode = "ph" | "ec";

export type PlantSeverity = "good" | "mild" | "bad" | "severe";

export type PlantVisual = {
  health: number;
  growth: number;
  droop: number;
  sway: number;
  leafColor: string;
  leafShade: string;
  stemColor: string;
  rootColor: string;
  rootScale: number;
  salt: number;
  edgeBurn: number;
  soilTop: string;
  soilBottom: string;
  soilBand: string;
  soilEdge: string;
  mottle: number;
  crust: number;
  status: string;
  caption: string;
  hint: string;
  aria: string;
  severity: PlantSeverity;
  chipBg: string;
  chipText: string;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

function mixHex(from: string, to: string, amount: number) {
  const t = clamp(amount, 0, 1);
  const a = parseInt(from.slice(1), 16);
  const b = parseInt(to.slice(1), 16);
  const ar = (a >> 16) & 255;
  const ag = (a >> 8) & 255;
  const ab = a & 255;
  const br = (b >> 16) & 255;
  const bg = (b >> 8) & 255;
  const bb = b & 255;
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bl = Math.round(ab + (bb - ab) * t);
  return `#${((1 << 24) + (r << 16) + (g << 8) + bl)
    .toString(16)
    .slice(1)}`;
}

function phHealth(ph: number) {
  if (ph >= 6 && ph <= 7) return 1;
  if (ph < 6) return clamp(1 - (6 - ph) / 2.5, 0.08, 1);
  return clamp(1 - (ph - 7) / 3, 0.08, 1);
}

function ecHealth(ec: number) {
  if (ec <= 0.2) return 1;
  if (ec <= 0.35) return 1 - ((ec - 0.2) / 0.15) * 0.15;
  if (ec <= 0.65) return 0.85 - ((ec - 0.35) / 0.3) * 0.3;
  if (ec <= 0.95) return 0.55 - ((ec - 0.65) / 0.3) * 0.25;
  if (ec <= 1.5) return 0.3 - ((ec - 0.95) / 0.55) * 0.22;
  return 0.08;
}

function phState(ph: number): {
  severity: PlantSeverity;
  status: string;
  caption: string;
} {
  if (ph >= 6 && ph <= 7) {
    return {
      severity: "good",
      status: "สดชื่น",
      caption: "ดินเป็นกลาง ต้นไม้โตเต็มที่",
    };
  }
  if (ph >= 5.5 && ph < 6) {
    return {
      severity: "mild",
      status: "เริ่มเครียด",
      caption: "ดินเริ่มเปรี้ยว ใบล่างเริ่มเหลือง",
    };
  }
  if (ph > 7 && ph <= 7.5) {
    return {
      severity: "mild",
      status: "เริ่มเครียด",
      caption: "ดินเริ่มด่าง ใบอ่อนเหลืองเล็กน้อย",
    };
  }
  if (ph >= 4.5 && ph < 5.5) {
    return {
      severity: "bad",
      status: "เครียด",
      caption: "ดินเปรี้ยว ใบเหลืองและต้นแคระ",
    };
  }
  if (ph > 7.5 && ph <= 8.5) {
    return {
      severity: "bad",
      status: "เครียด",
      caption: "ดินด่าง ใบอ่อนเหลืองแต่เส้นใบยังเขียว",
    };
  }
  if (ph < 4.5) {
    return {
      severity: "severe",
      status: "หนัก",
      caption: "ดินเปรี้ยวจัด รากสั้น ใบซีดไหม้",
    };
  }
  return {
    severity: "severe",
    status: "หนัก",
    caption: "ดินด่างจัด ต้นชะงัก ใบเหลืองทั้งยอด",
  };
}

function ecState(ec: number): {
  severity: PlantSeverity;
  status: string;
  caption: string;
} {
  if (ec <= 0.2) {
    return {
      severity: "good",
      status: "สดชื่น",
      caption: "ความเค็มต่ำ ต้นไม้สดชื่น",
    };
  }
  if (ec <= 0.35) {
    return {
      severity: "mild",
      status: "เริ่มมีเกลือ",
      caption: "เริ่มมีเกลือ โตช้าลงเล็กน้อย",
    };
  }
  if (ec <= 0.65) {
    return {
      severity: "bad",
      status: "เริ่มเครียด",
      caption: "เค็มปานกลาง ขอบใบเริ่มไหม้",
    };
  }
  if (ec <= 0.95) {
    return {
      severity: "bad",
      status: "เครียด",
      caption: "เค็มมาก ใบม้วน ขอบไหม้ชัด",
    };
  }
  return {
    severity: "severe",
    status: "หนัก",
    caption: "เค็มจัด ต้นแคระ ใบร่วงและแห้ง",
  };
}

const CHIP: Record<
  PlantSeverity,
  { bg: string; text: string }
> = {
  good: { bg: "#4C6B54", text: "#F7F3E9" },
  mild: { bg: "#A3A455", text: "#24312A" },
  bad: { bg: "#C2744A", text: "#FFFDF7" },
  severe: { bg: "#9E3B2F", text: "#FFFDF7" },
};

export function getPlantVisual(mode: PlantMode, value: number): PlantVisual {
  const state = mode === "ph" ? phState(value) : ecState(value);
  const health = mode === "ph" ? phHealth(value) : ecHealth(value);
  const stress = 1 - health;

  const leafColor =
    mode === "ec"
      ? mixHex(
          mixHex("#5F8557", "#C7B35E", clamp(stress * 1.5, 0, 1)),
          "#9A7A3E",
          clamp((stress - 0.75) / 0.3, 0, 1),
        )
      : mixHex(
          mixHex("#5F8557", "#C9B25E", clamp(stress * 1.6, 0, 1)),
          "#8C6A38",
          clamp((stress - 0.72) / 0.28, 0, 1),
        );

  const leafShade = mixHex(leafColor, "#2F4A3A", 0.28);
  const stemColor = mixHex("#5E4633", "#43301F", stress * 0.55);
  const rootColor = mixHex("#E8DCC4", "#6B4E35", stress);
  const rootScale = 1 - stress * 0.55;

  const salt = mode === "ec" ? clamp((value - 0.3) / 0.7, 0, 1) : 0;
  const edgeBurn =
    mode === "ec"
      ? clamp((value - 0.3) / 0.7, 0, 1)
      : clamp((stress - 0.8) / 0.2, 0, 1) * 0.25;

  const hint =
    mode === "ph"
      ? value < 6.5
        ? "เติมปูนขาว"
        : value > 7.5
          ? "เติมกำมะถันผง"
          : "ดูแลตามปกติ"
      : value <= 0.2
        ? "ดูแลตามปกติ"
        : "ล้างเกลือด้วยน้ำจืด";

  const acid = mode === "ph" ? clamp((6.2 - value) / 2.2, 0, 1) : 0;
  const alkaline = mode === "ph" ? clamp((value - 7.4) / 1.8, 0, 1) : 0;
  const saline = mode === "ec" ? clamp((value - 0.15) / 0.85, 0, 1) : 0;

  let soilTop = "#8C6C4D";
  let soilBottom = "#72563C";
  let soilBand = "#A98A63";
  let soilEdge = "#B39370";

  if (acid > 0) {
    soilTop = mixHex(soilTop, "#A67C42", acid * 0.75);
    soilBottom = mixHex(soilBottom, "#8A5F30", acid * 0.75);
    soilBand = mixHex(soilBand, "#C7A455", acid * 0.95);
    soilEdge = mixHex(soilEdge, "#D8BA73", acid * 0.95);
  }

  if (alkaline > 0) {
    soilTop = mixHex(soilTop, "#A2937C", alkaline * 0.7);
    soilBottom = mixHex(soilBottom, "#8E7F6B", alkaline * 0.7);
    soilBand = mixHex(soilBand, "#D2C8B4", alkaline * 0.85);
    soilEdge = mixHex(soilEdge, "#E2DAC8", alkaline * 0.85);
  }

  if (saline > 0) {
    soilTop = mixHex(soilTop, "#8E8578", saline * 0.7);
    soilBottom = mixHex(soilBottom, "#7B7266", saline * 0.7);
    soilBand = mixHex(soilBand, "#CAC2B0", saline * 0.85);
    soilEdge = mixHex(soilEdge, "#DCD5C4", saline * 0.85);
  }

  const mottle = acid > 0.05 ? clamp((acid - 0.05) / 0.55, 0, 1) : 0;
  const crust = alkaline > 0.08 ? clamp((alkaline - 0.08) / 0.7, 0, 1) : 0;

  const valueLabel =
    mode === "ph" ? `pH ${value.toFixed(1)}` : `EC ${value.toFixed(2)}`;

  return {
    health,
    growth: 0.56 + Math.pow(health, 0.9) * 0.44,
    droop: stress,
    sway: 0.4 + health * 1.4,
    leafColor,
    leafShade,
    stemColor,
    rootColor,
    rootScale,
    salt,
    edgeBurn,
    soilTop,
    soilBottom,
    soilBand,
    soilEdge,
    mottle,
    crust,
    status: state.status,
    caption: state.caption,
    hint,
    aria: `ต้นไม้ ${valueLabel} ${state.status} ${state.caption} ${hint}`,
    severity: state.severity,
    chipBg: CHIP[state.severity].bg,
    chipText: CHIP[state.severity].text,
  };
}
