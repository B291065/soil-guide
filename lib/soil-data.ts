export type SoilBand = {
  min: number;
  max: number;
  label: string;
  color: string;
  summary: string;
  crops: string[];
  cropsNote?: string;
  action: string;
};

export const PH_BANDS: SoilBand[] = [
  {
    min: 0,
    max: 4,
    label: "กรดจัดมาก",
    color: "#9E3B2F",
    summary:
      "ดินเปรี้ยวจัด รากพืชแทบดูดอาหารไม่ได้ และมี aluminium ละลายออกมาทำร้ายราก",
    crops: [],
    cropsNote: "พืชส่วนใหญ่ปลูกไม่ได้ในสภาพนี้ ต้องแก้ดินก่อน",
    action:
      "ใส่ปูนขาวหรือปูนมาร์ล 300-500 กก./ไร่ สำหรับดินเหนียว แล้วรอ 2-4 สัปดาห์ก่อนปลูก",
  },
  {
    min: 4,
    max: 4.5,
    label: "เปรี้ยวจัด",
    color: "#B54A32",
    summary:
      "ยังเป็นดินเปรี้ยวหนัก พืชเศรษฐกิจส่วนใหญ่ชะงัก รากสั้น และขาดฟอสฟอรัส",
    crops: ["สับปะรด", "ชา"],
    action: "ใส่ปูนขาวตามตาราง 300-500 กก./ไร่ (ดินเหนียว) แล้วไถกลบตื้น ๆ",
  },
  {
    min: 4.5,
    max: 5,
    label: "เปรี้ยว",
    color: "#C4663C",
    summary:
      "พืชทนกรดอยู่ได้ แต่พืชผักทั่วไปโตช้า ใส่ปุ๋ยแล้วยังไม่ค่อยได้ผล",
    crops: ["สับปะรด", "ชา", "กาแฟ", "เงาะ"],
    action: "ใส่ปูนขาว 250-400 กก./ไร่ (ดินเหนียว) หรือโดโลไมต์ปริมาณใกล้กัน",
  },
  {
    min: 5,
    max: 5.5,
    label: "เปรี้ยวเล็กน้อย",
    color: "#C98B4B",
    summary:
      "เริ่มใกล้ใช้ได้ พืชไร่หลายชนิดอยู่ได้ แต่ผักยังโตไม่เต็มที่",
    crops: ["ยางพารา", "ปาล์มน้ำมัน", "มันสำปะหลัง", "ข้าว"],
    action: "ใส่ปูนขาว 150-250 กก./ไร่ (ดินร่วน) ถ้าจะปลูกผักให้ปรับขึ้นอีกนิด",
  },
  {
    min: 5.5,
    max: 6,
    label: "ใกล้พอดี",
    color: "#A3A455",
    summary: "ดินเริ่มเข้าที่ พืชส่วนใหญ่โตได้ แต่ยังขาดอีกนิดให้เหมาะที่สุด",
    crops: ["ข้าว", "ข้าวโพด", "ถั่วเหลือง", "ผักใบ"],
    action: "ใส่ปูนขาว 50-100 กก./ไร่ ถ้าจะปลูกพืชที่ชอบดินกลาง ๆ",
  },
  {
    min: 6,
    max: 6.5,
    label: "พอดี",
    color: "#6E9A5C",
    summary:
      "ช่วงที่ธาตุอาหารละลายออกมาดีที่สุด รากดูดปุ๋ยได้เต็มที่",
    crops: ["ผักส่วนใหญ่", "ไม้ผล", "ข้าว", "ข้าวโพด"],
    action: "ไม่ต้องใส่ปูน เติมปุ๋ยหมักหรือปุ๋ยคอกเพื่อรักษาสภาพดิน",
  },
  {
    min: 6.5,
    max: 7,
    label: "พอดีที่สุด",
    color: "#4E8557",
    summary: "ดินเป็นกลาง เหมาะกับพืชเกือบทุกชนิด",
    crops: ["พืชส่วนใหญ่", "ผัก", "ไม้ผล", "ข้าว"],
    action: "ไม่ต้องปรับอะไร ดูแลอินทรียวัตถุในดินให้สม่ำเสมอ",
  },
  {
    min: 7,
    max: 7.5,
    label: "เริ่มด่าง",
    color: "#5A9089",
    summary:
      "เริ่มด่างเล็กน้อย ธาตุเหล็กและสังกะสีเริ่มถูกตรึง ใบอ่อนอาจเหลือง",
    crops: ["ข้าว", "ถั่ว", "ผักบางชนิด"],
    action: "ยังไม่ต้องแก้ ถ้าใบอ่อนเหลืองให้เติมปุ๋ยหมักหรือปุ๋ยคอก",
  },
  {
    min: 7.5,
    max: 8.5,
    label: "ด่าง",
    color: "#4A7E97",
    summary:
      "ด่างชัด พืชขาดเหล็ก สังกะสี และแมงกานีสได้ง่าย แม้ดินจะมีธาตุนั้นอยู่",
    crops: ["ข้าว", "ปาล์มน้ำมัน", "ฝ้าย"],
    action:
      "ใส่กำมะถันผง 80-150 กก./ไร่ ร่วมกับอินทรียวัตถุ แล้วรอ 4-8 สัปดาห์ ถ้าเป็นดินโซดิกให้ใช้ยิปซัมคู่กับการระบายน้ำ",
  },
  {
    min: 8.5,
    max: 14,
    label: "ด่างจัด",
    color: "#3C6B8A",
    summary:
      "ดินด่างมาก ปรับแก้ได้ช้า ต้องเลือกพืชทนด่างไปก่อนระหว่างปรับปรุง",
    crops: ["ข้าวบางพันธุ์", "พืชทนด่าง"],
    action:
      "ใช้กำมะถันผงปีละ 100-150 กก./ไร่ ต่อเนื่อง 2-3 ปี ร่วมกับอินทรียวัตถุ และเลือกพืชทนด่าง",
  },
];

export const PH_GRADIENT =
  "linear-gradient(90deg,#9E3B2F 0%,#B54A32 28%,#C4663C 34%,#C98B4B 38%,#A3A455 43%,#6E9A5C 46%,#4E8557 50%,#4E8557 54%,#5A9089 56%,#4A7E97 62%,#3C6B8A 72%,#3C6B8A 100%)";

export function findPhBand(value: number) {
  return (
    PH_BANDS.find((band) => value >= band.min && value < band.max) ??
    PH_BANDS[PH_BANDS.length - 1]
  );
}

export const EC_BANDS: SoilBand[] = [
  {
    min: 0,
    max: 0.2,
    label: "ไม่เค็ม",
    color: "#5F8B6A",
    summary: "เกลือในดินต่ำ ปลูกพืชได้เกือบทุกชนิดตามปกติ",
    crops: ["ผักทั่วไป", "ข้าว", "ไม้ผล", "ข้าวโพด"],
    action: "ดูแลปกติ เติมอินทรียวัตถุและอย่าใส่ปุ๋ยเคมีเกินความจำเป็น",
  },
  {
    min: 0.2,
    max: 0.35,
    label: "เริ่มมีเกลือ",
    color: "#8FA05A",
    summary:
      "ยังไม่ถึงขั้นเค็ม แต่พืชอ่อนแออาจเริ่มชะงัก โดยเฉพาะต้นกล้า",
    crops: ["ข้าว", "ข้าวโพด", "ผักส่วนใหญ่"],
    action: "คลุมดินลดการระเหย และหลีกเลี่ยงการรดด้วยน้ำที่มีเกลือ",
  },
  {
    min: 0.35,
    max: 0.65,
    label: "เค็มปานกลาง",
    color: "#D0A04A",
    summary:
      "พืชทั่วไปเริ่มแคระ ขอบใบไหม้ ต้องจัดการก่อนปลูกพืชที่อ่อนต่อเกลือ",
    crops: ["ข้าว", "มันสำปะหลัง", "ปาล์มน้ำมัน", "แตงโม"],
    action:
      "ล้างเกลือด้วยน้ำจืดพร้อมทำทางระบายน้ำ ถ้าเป็นดินโซดิกให้ใส่ยิปซัมกับอินทรียวัตถุ และคลุมดินกันเกลือขึ้นซ้ำ",
  },
  {
    min: 0.65,
    max: 0.95,
    label: "เค็มมาก",
    color: "#C2744A",
    summary:
      "พืชส่วนใหญ่โตไม่ได้เต็มที่ ต้องเลือกพืชทนเค็มและล้างเกลือก่อน",
    crops: ["ข้าวทนเค็ม", "กระถิน", "หม่อน", "มะพร้าว"],
    action:
      "ทำร่องระบายน้ำ ล้างเกลือหลายรอบด้วยน้ำจืด ใส่ยิปซัมถ้า ESP สูง และปลูกพืชทนเค็มระหว่างฟื้นดิน",
  },
  {
    min: 0.95,
    max: 2,
    label: "เค็มจัด",
    color: "#A9543F",
    summary:
      "ดินเค็มหนัก ปลูกพืชเศรษฐกิจได้ยาก ต้องฟื้นดินก่อนเป็นฤดูกาล",
    crops: ["ชะคราม", "ต้นจาก", "หญ้าชอบเกลือ"],
    action:
      "ต้องมีระบบระบายน้ำและน้ำจืดล้างเกลือต่อเนื่อง ใส่ยิปซัมถ้าเป็นดินโซดิก และปรึกษาสถานีพัฒนาที่ดินในพื้นที่",
  },
];

export const EC_GRADIENT =
  "linear-gradient(90deg,#5F8B6A 0%,#8FA05A 10%,#D0A04A 24%,#C2744A 40%,#A9543F 55%,#A9543F 100%)";

export function findEcBand(value: number) {
  return (
    EC_BANDS.find((band) => value >= band.min && value < band.max) ??
    EC_BANDS[EC_BANDS.length - 1]
  );
}

export type Texture = "sand" | "loam" | "clay";

export const TEXTURE_LABELS: Record<Texture, string> = {
  sand: "ดินทราย",
  loam: "ดินร่วน",
  clay: "ดินเหนียว",
};

const LIME_KG_PER_PH: Record<Texture, number> = {
  sand: 140,
  loam: 240,
  clay: 360,
};

const SULFUR_KG_PER_PH: Record<Texture, number> = {
  sand: 45,
  loam: 80,
  clay: 120,
};

const RAI_IN_SQM = 1600;
const NGAN_IN_SQM = 400;

export type AreaUnit = "sqm" | "wah" | "ngan" | "rai";

export const AREA_UNITS: Record<
  AreaUnit,
  { label: string; short: string; toSqm: number; step: number }
> = {
  sqm: { label: "ตารางเมตร", short: "ตร.ม.", toSqm: 1, step: 1 },
  wah: { label: "ตารางวา", short: "ตร.ว.", toSqm: 4, step: 1 },
  ngan: { label: "งาน", short: "งาน", toSqm: NGAN_IN_SQM, step: 1 },
  rai: { label: "ไร่", short: "ไร่", toSqm: RAI_IN_SQM, step: 0.01 },
};

export function limeEstimate(ph: number, texture: Texture, areaSqm: number) {
  const gap = Math.max(0, 6.5 - ph);
  const base = gap * LIME_KG_PER_PH[texture];
  const perRai = {
    low: Math.round((base * 0.85) / 10) * 10,
    high: Math.round((base * 1.15) / 10) * 10,
  };
  const scale = areaSqm / RAI_IN_SQM;
  const perArea = {
    low: Math.round(perRai.low * scale),
    high: Math.round(perRai.high * scale),
  };
  const bags = Math.ceil(perArea.high / 50);
  return { perRai, perArea, bags };
}

export function sulfurEstimate(ph: number, texture: Texture, areaSqm: number) {
  const gap = Math.max(0, ph - 6.5);
  const base = gap * SULFUR_KG_PER_PH[texture];
  const perRai = {
    low: Math.round((base * 0.8) / 5) * 5,
    high: Math.round((base * 1.2) / 5) * 5,
  };
  const scale = areaSqm / RAI_IN_SQM;
  const perArea = {
    low: Math.round(perRai.low * scale),
    high: Math.round(perRai.high * scale),
  };
  const bags = Math.ceil(perArea.high / 25);
  return { perRai, perArea, bags };
}

export type EspBand = {
  min: number;
  max: number;
  label: string;
  low: number;
  high: number;
};

export const ESP_BANDS: EspBand[] = [
  { min: 0, max: 15, label: "ไม่ใช่ดินโซดิก", low: 0, high: 0 },
  { min: 15, max: 20, label: "โซดิกเล็กน้อย", low: 200, high: 400 },
  { min: 20, max: 30, label: "โซดิกปานกลาง", low: 400, high: 800 },
  { min: 30, max: 100, label: "โซดิกมาก", low: 800, high: 1200 },
];

export function findEspBand(esp: number) {
  return (
    ESP_BANDS.find((band) => esp >= band.min && esp < band.max) ??
    ESP_BANDS[ESP_BANDS.length - 1]
  );
}

const GYPSUM_TEXTURE_FACTOR: Record<Texture, number> = {
  sand: 0.6,
  loam: 0.8,
  clay: 1,
};

export function gypsumEstimate(
  esp: number,
  texture: Texture,
  areaSqm: number,
) {
  const band = findEspBand(esp);
  const factor = GYPSUM_TEXTURE_FACTOR[texture];
  const perRai = {
    low: Math.round((band.low * factor) / 50) * 50,
    high: Math.round((band.high * factor) / 50) * 50,
  };
  const scale = areaSqm / RAI_IN_SQM;
  const perArea = {
    low: Math.round(perRai.low * scale),
    high: Math.round(perRai.high * scale),
  };
  const bags = Math.ceil(perArea.high / 50);
  return { band, perRai, perArea, bags };
}

export const ACID_SYMPTOMS = [
  "ใบเหลืองซีดทั้งใบอ่อนและใบแก่ แม้ใส่ปุ๋ยแล้ว",
  "รากสั้น สีดำหรือน้ำตาล ไม่แตกแขนง",
  "ต้นแคระ แตกกอน้อย ใบมีปลายไหม้สีน้ำตาลแดง",
  "ขุดลึก 50-100 ซม. เจอชั้นดินสีเหลืองฟางข้าว (จาโรไซต์)",
];

export const SALINE_SYMPTOMS = [
  "ผิวดินมีคราบขาวคล้ายเกลือหลังน้ำแห้ง",
  "ขอบใบไหม้จากขอบเข้าหาเส้นกลางใบ",
  "ต้นแคระ โตช้า และตายเป็นหย่อม ๆ ไม่สม่ำเสมอทั้งแปลง",
  "ใบม้วน ยอดหงิก โดยเฉพาะต้นกล้าและพืชอ่อนแอ",
];

export const ACID_PLANTS = ["ผักกูด", "หญ้าขน", "ปรง"];
export const SALINE_PLANTS = ["ชะคราม", "เหงือกปลาหมอ", "ต้นจาก"];

export const SOURCES = [
  {
    label: "กรมพัฒนาที่ดิน",
    href: "https://www.ldd.go.th",
  },
  {
    label: "กรมวิชาการเกษตร",
    href: "https://www.doa.go.th",
  },
  {
    label: "คำแนะนำการใช้ปูนขาวและปูนมาร์ล (KU)",
    href: "http://clgc.agri.kps.ku.ac.th/research/poster/kps63/kukps2563-10-3.pdf",
  },
  {
    label: "กำมะถันผงลด pH ดินด่าง (เกษตรกรไทย)",
    href: "https://kasettakonthai.com/articles/soil-water-fertilizer-soil-test-ph-670",
  },
  {
    label: "ยิปซัมกับดินโซดิก (เกษตรกรไทย)",
    href: "https://kasettakonthai.com/articles/soil-water-fertilizer-gypsum-clay-soil-cost",
  },
];

export const IMAGE_SOURCES = [
  {
    label: "ภาพดินเปรี้ยว: 108 Techno Farm",
    href: "https://108technofarm.com/uploads/20180823150607xt.jpg",
  },
  {
    label: "ภาพดินเค็ม: เทคโนโลยีชาวบ้าน",
    href: "https://www.technologychaoban.com/wp-content/uploads/2024/03/%E0%B8%94%E0%B8%B4%E0%B8%99%E0%B8%99-01.jpg",
  },
];
