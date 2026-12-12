"use client";

import { useState } from "react";
import { PlantScene } from "@/components/plant-scene";
import {
  AREA_UNITS,
  EC_GRADIENT,
  PH_GRADIENT,
  TEXTURE_LABELS,
  findEcBand,
  findPhBand,
  gypsumEstimate,
  limeEstimate,
  sulfurEstimate,
  type AreaUnit,
  type Texture,
} from "@/lib/soil-data";

type Mode = "ph" | "ec";

export function SoilLab() {
  const [mode, setMode] = useState<Mode>("ph");
  const [ph, setPh] = useState(5.2);
  const [ec, setEc] = useState(0.6);
  const [texture, setTexture] = useState<Texture>("loam");
  const [area, setArea] = useState("100");
  const [areaUnit, setAreaUnit] = useState<AreaUnit>("sqm");
  const [esp, setEsp] = useState("15");

  const band = mode === "ph" ? findPhBand(ph) : findEcBand(ec);
  const areaNumber = Math.max(0, Number(area) || 0);
  const areaSqm = areaNumber * AREA_UNITS[areaUnit].toSqm;
  const lime = limeEstimate(ph, texture, areaSqm);
  const sulfur = sulfurEstimate(ph, texture, areaSqm);
  const espNumber = Math.max(0, Math.min(100, Number(esp) || 0));
  const gypsum = gypsumEstimate(espNumber, texture, areaSqm);
  const needsLime = lime.perRai.high > 0;

  const areaText = areaNumber.toLocaleString("th-TH", {
    maximumFractionDigits: areaUnit === "rai" ? 3 : 2,
  });

  const plotText = `${areaText} ${AREA_UNITS[areaUnit].short}${
    areaUnit !== "sqm"
      ? ` (${areaSqm.toLocaleString("th-TH", {
          maximumFractionDigits: 0,
        })} ตร.ม.)`
      : ""
  }`;

  const perAreaText = (value: { low: number; high: number }) =>
    value.low === value.high
      ? value.low.toLocaleString("th-TH")
      : `${value.low.toLocaleString("th-TH")}-${value.high.toLocaleString(
          "th-TH",
        )}`;

  const changeUnit = (next: AreaUnit) => {
    if (next === areaUnit) return;
    const sqm = areaNumber * AREA_UNITS[areaUnit].toSqm;
    const converted = sqm / AREA_UNITS[next].toSqm;
    const rounded =
      next === "rai"
        ? Math.round(converted * 1000) / 1000
        : Math.round(converted * 100) / 100;
    setArea(rounded > 0 ? String(rounded) : "");
    setAreaUnit(next);
  };

  return (
    <section id="lab" className="mx-auto w-full max-w-5xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold tracking-wide text-moss">
          ลองเลื่อนดู · ฟีเจอร์ 2
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold leading-snug text-ink sm:text-4xl">
          ดินค่าตัวเลขนี้ ปลูกอะไรได้
        </h2>
        <p className="mt-3 text-base leading-relaxed text-ink/65">
          เลือกดูได้สองค่า: pH บอกว่าดินเปรี้ยวหรือด่าง และ EC บอกว่าดินเค็มแค่ไหน
          สองค่านี้แยกกัน แก้คนละวิธี ลองเลื่อนสไลเดอร์แล้วดูต้นไม้จำลองด้านล่าง
          กับวิธีแก้ไปพร้อมกัน
        </p>
      </div>

      <div className="mt-8 rounded-[2rem] border border-ink/10 bg-paper p-5 shadow-[0_24px_70px_-40px_rgba(36,49,42,0.5)] sm:p-8">
        <div className="flex justify-center">
          <div
            role="tablist"
            aria-label="เลือกค่าที่จะดู"
            className="inline-flex rounded-full bg-sand/70 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "ph"}
              onClick={() => setMode("ph")}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition active:scale-95 sm:px-5 ${
                mode === "ph"
                  ? "bg-paper text-ink shadow-sm"
                  : "text-ink/55 hover:text-ink"
              }`}
            >
              pH<span className="hidden sm:inline"> ความเป็นกรด-ด่าง</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "ec"}
              onClick={() => setMode("ec")}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition active:scale-95 sm:px-5 ${
                mode === "ec"
                  ? "bg-paper text-ink shadow-sm"
                  : "text-ink/55 hover:text-ink"
              }`}
            >
              EC<span className="hidden sm:inline"> ความเค็ม</span>
            </button>
          </div>
        </div>

        <div key={mode} className="panel-in">
        <div className="mt-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm text-ink/55">
              {mode === "ph" ? "ค่า pH ที่วัดได้" : "ค่าความเค็ม EC (1:5)"}
            </p>
            <p className="font-serif text-5xl font-semibold leading-none text-ink sm:text-6xl">
              {mode === "ph" ? ph.toFixed(1) : ec.toFixed(2)}
              <span className="ml-2 font-sans text-base font-normal text-ink/45">
                {mode === "ph" ? "pH" : "mS/cm"}
              </span>
            </p>
          </div>
          <span
            className="rounded-full px-4 py-1.5 text-sm font-semibold text-white transition-colors duration-300"
            style={{ backgroundColor: band.color }}
          >
            {band.label}
          </span>
        </div>

        <PlantScene mode={mode} value={mode === "ph" ? ph : ec} />

        <div className="mt-6">
          <SoilSlider
            label={mode === "ph" ? "ปรับค่า pH" : "ปรับค่าความเค็ม"}
            min={mode === "ph" ? 0 : 0}
            max={mode === "ph" ? 14 : 2}
            step={mode === "ph" ? 0.1 : 0.01}
            value={mode === "ph" ? ph : ec}
            gradient={mode === "ph" ? PH_GRADIENT : EC_GRADIENT}
            color={band.color}
            ticks={mode === "ph" ? 14 : 4}
            onChange={(value) => {
              if (mode === "ph") setPh(value);
              else setEc(value);
            }}
            format={(value) => (mode === "ph" ? value.toFixed(1) : value.toFixed(2))}
          />
          <div className="mt-1 flex justify-between text-xs font-medium text-ink/40">
            <span>{mode === "ph" ? "0 กรดจัด" : "0 ไม่เค็ม"}</span>
            <span>{mode === "ph" ? "14 ด่างจัด" : "2.0 เค็มจัด"}</span>
          </div>
        </div>

        <p className="mt-5 rounded-2xl bg-sand/45 px-4 py-3 text-sm leading-relaxed text-ink/75">
          {band.summary}
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-ink/10 p-4">
            <p className="text-xs font-semibold tracking-wide text-ink/45">
              {mode === "ph" ? "พืชที่อยู่ได้ในช่วงนี้" : "พืชที่พอไปได้"}
            </p>
            {band.crops.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-2">
                {band.crops.map((crop) => (
                  <span
                    key={crop}
                    className="rounded-full bg-sage/70 px-3 py-1 text-sm text-moss-dark"
                  >
                    {crop}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm text-ink/60">{band.cropsNote}</p>
            )}
          </div>
          <div className="rounded-2xl border border-ink/10 p-4">
            <p className="text-xs font-semibold tracking-wide text-ink/45">
              {mode === "ph" ? "ต้องเติมอะไร" : "ต้องแก้ยังไง"}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">
              {band.action}
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-ink/10 bg-paper/60 p-4 sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-sm font-semibold text-ink/70">
              บอกเนื้อดินและขนาดแปลง
            </p>
            <p className="text-xs text-ink/45">
              ใช้ร่วมกันทั้งปูน กำมะถัน และยิปซัม
            </p>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-ink/50">เนื้อดิน</span>
            {(Object.keys(TEXTURE_LABELS) as Texture[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTexture(key)}
                aria-pressed={texture === key}
                className={`rounded-full px-3 py-1.5 text-sm transition active:scale-95 ${
                  texture === key
                    ? "bg-moss text-cream"
                    : "border border-ink/15 bg-paper text-ink/70 hover:border-moss/40"
                }`}
              >
                {TEXTURE_LABELS[key]}
              </button>
            ))}
          </div>

          <div className="mt-3">
            <div className="flex flex-wrap items-center gap-2">
              <label
                htmlFor="area"
                className="text-xs font-medium text-ink/50"
              >
                ขนาดแปลง
              </label>
              <input
                id="area"
                type="number"
                inputMode="decimal"
                min={0}
                step={AREA_UNITS[areaUnit].step}
                value={area}
                onChange={(event) => setArea(event.target.value)}
                aria-label={`ขนาดแปลง หน่วย${AREA_UNITS[areaUnit].label}`}
                className="w-24 rounded-xl border border-ink/15 bg-paper px-3 py-2 text-sm outline-none focus:border-moss"
              />
              <div className="inline-flex rounded-full bg-paper p-1 ring-1 ring-ink/10">
                {(Object.keys(AREA_UNITS) as AreaUnit[]).map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => changeUnit(unit)}
                    aria-pressed={areaUnit === unit}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition active:scale-95 ${
                      areaUnit === unit
                        ? "bg-moss text-cream"
                        : "text-ink/60 hover:text-ink"
                    }`}
                  >
                    {AREA_UNITS[unit].short}
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-1.5 text-xs text-ink/40">
              1 ไร่ = 4 งาน = 400 ตร.ว. = 1,600 ตร.ม.
            </p>
          </div>
        </div>

        {mode === "ph" ? (
          ph < 6.5 ? (
            <div className="mt-5 rounded-2xl border border-moss/20 bg-sage/25 p-4 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-moss-dark">
                  คำนวณปูนคร่าว ๆ ก่อนไปซื้อ
                </p>
                <p className="text-xs text-ink/45">เป้าหมาย pH 6.5</p>
              </div>

              <div className="mt-4 rounded-xl bg-paper p-4">
                {needsLime ? (
                  <>
                    <p className="text-sm text-ink/60">
                      จาก pH {ph.toFixed(1)} ไป 6.5 ใช้ปูนขาวหรือโดโลไมต์
                    </p>
                    <p className="mt-1 font-serif text-3xl font-semibold text-ink">
                      {lime.perRai.low.toLocaleString("th-TH")}-
                      {lime.perRai.high.toLocaleString("th-TH")}{" "}
                      <span className="font-sans text-base font-normal text-ink/55">
                        กก./ไร่
                      </span>
                    </p>
                    <p className="mt-1 text-sm text-ink/60">
                      แปลง {plotText} ใช้ประมาณ{" "}
                      <span className="font-semibold text-ink">
                        {perAreaText(lime.perArea)} กก.
                      </span>{" "}
                      หรือราว {lime.bags} กระสอบ (50 กก.)
                    </p>
                  </>
                ) : (
                  <p className="text-sm leading-relaxed text-ink/70">
                    pH {ph.toFixed(1)} อยู่ในช่วงที่พืชส่วนใหญ่ชอบแล้ว
                    ไม่ต้องใส่ปูน เพียงเติมปุ๋ยหมักหรือปุ๋ยคอกเพื่อรักษาสภาพดิน
                  </p>
                )}
                <p className="mt-2 text-xs leading-relaxed text-ink/45">
                  เป็นค่าประมาณจากตารางแนะนำของกรมพัฒนาที่ดิน
                  ปริมาณจริงขึ้นกับค่าความเป็นกรดสำรองของดิน
                  ควรตรวจดินจริงก่อนซื้อปูนจำนวนมาก
                </p>
              </div>
            </div>
          ) : ph > 7.5 ? (
            <div className="mt-5 rounded-2xl border border-clay/20 bg-clay/6 p-4 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-clay">
                  คำนวณกำมะถันผงคร่าว ๆ ก่อนไปซื้อ
                </p>
                <p className="text-xs text-ink/45">เป้าหมาย pH 6.5</p>
              </div>

              <div className="mt-4 rounded-xl bg-paper p-4">
                <p className="text-sm text-ink/60">
                  จาก pH {ph.toFixed(1)} ไป 6.5 ใช้กำมะถันผง
                </p>
                <p className="mt-1 font-serif text-3xl font-semibold text-ink">
                  {sulfur.perRai.low.toLocaleString("th-TH")}-
                  {sulfur.perRai.high.toLocaleString("th-TH")}{" "}
                  <span className="font-sans text-base font-normal text-ink/55">
                    กก./ไร่
                  </span>
                </p>
                <p className="mt-1 text-sm text-ink/60">
                  แปลง {plotText} ใช้ประมาณ{" "}
                  <span className="font-semibold text-ink">
                    {perAreaText(sulfur.perArea)} กก.
                  </span>{" "}
                  หรือราว {sulfur.bags} กระสอบ (25 กก.)
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink/45">
                  กำมะถันใช้ลด pH ของดินด่าง ไม่ใช่ดินเค็ม
                  ออกฤทธิ์ช้า 4-8 สัปดาห์ ต้องมีความชื้นในดิน
                  ไม่ใส่ร่วมกับปูนในรอบเดียวกัน ถ้าคำนวณได้เกิน 150 กก./ไร่
                  ให้แบ่งใส่ 2 รอบ แล้วตรวจ pH ใหม่ก่อนใส่เพิ่ม
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-ink/10 bg-paper p-4 sm:p-5">
              <p className="text-sm font-semibold text-ink/70">
                ไม่ต้องใส่ทั้งปูนและกำมะถัน
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">
                pH {ph.toFixed(1)} อยู่ระหว่าง 6.5-7.5 ซึ่งเป็นช่วงที่พืชส่วนใหญ่
                ใช้ธาตุอาหารได้ดีแล้ว เพียงเติมปุ๋ยหมักหรือปุ๋ยคอก
                เพื่อรักษาสภาพดินและเพิ่มอินทรียวัตถุ
              </p>
            </div>
          )
        ) : (
          <>
            <div className="mt-5 rounded-2xl border border-tide/20 bg-tide/5 p-4 sm:p-5">
              <p className="text-sm font-semibold text-tide">
                วิธีแก้ดินเค็มที่ได้ผลดีที่สุดในไทย
              </p>
              <ol className="mt-2 space-y-2 text-sm leading-relaxed text-ink/75">
                <li>
                  1. ทำทางระบายน้ำหรือคันแปลงก่อน ไม่งั้นเกลือที่ล้างออกจะไหลกลับมา
                </li>
                <li>
                  2. ใส่ยิปซัมถ้าเป็นดินโซดิก พร้อมอินทรียวัตถุ
                  เพื่อให้ดินโปร่งและเกลือชะออกง่ายขึ้น
                </li>
                <li>
                  3. ล้างด้วยน้ำจืดให้ท่วมแล้วระบายออก ทำซ้ำ 2-3 รอบ
                  แล้ววัด EC ใหม่ทุกครั้ง
                </li>
                <li>
                  4. คลุมดินหรือยกแปลง และเลือกพืชทนเค็มระหว่างฟื้นดิน
                  เพื่อกันเกลือขึ้นมาซ้ำที่ผิวดิน
                </li>
              </ol>
              <p className="mt-3 text-xs leading-relaxed text-ink/45">
                ยิปซัมช่วยโครงสร้างดินโซดิก แต่ไม่ได้ล้างเกลือออก
                ต้องมีน้ำจืดและทางระบายน้ำร่วมด้วยเสมอ
                และดินเค็มไม่ควรใช้กำมะถันแทนการล้างเกลือ
              </p>
            </div>

            <div className="mt-4 rounded-2xl border border-tide/20 bg-paper p-4 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-tide">
                  คำนวณยิปซัมคร่าว ๆ (ดินโซดิก)
                </p>
                <p className="text-xs text-ink/45">เป้าหมาย ESP ต่ำกว่า 15%</p>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <label htmlFor="esp" className="text-xs font-medium text-ink/50">
                  ค่าโซเดียม ESP
                </label>
                <input
                  id="esp"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={60}
                  step={1}
                  value={esp}
                  onChange={(event) => setEsp(event.target.value)}
                  aria-label="ค่าโซเดียม ESP เปอร์เซ็นต์"
                  className="w-20 rounded-xl border border-ink/15 bg-paper px-3 py-2 text-sm outline-none focus:border-tide"
                />
                <span className="text-sm text-ink/55">%</span>
                <span className="rounded-full bg-tide/12 px-2.5 py-1 text-xs font-semibold text-tide">
                  {gypsum.band.label}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-ink/40">
                ดูช่อง โซเดียมที่แลกเปลี่ยนได้ (ESP) ในผลตรวจดิน
                ถ้าไม่มีให้ส่งตรวจก่อน
              </p>

              <div className="mt-4 rounded-xl bg-paper p-4">
                {gypsum.perRai.high > 0 ? (
                  <>
                    <p className="text-sm text-ink/60">
                      ที่ ESP {espNumber}% ใช้ยิปซัม
                    </p>
                    <p className="mt-1 font-serif text-3xl font-semibold text-ink">
                      {gypsum.perRai.low.toLocaleString("th-TH")}-
                      {gypsum.perRai.high.toLocaleString("th-TH")}{" "}
                      <span className="font-sans text-base font-normal text-ink/55">
                        กก./ไร่
                      </span>
                    </p>
                    <p className="mt-1 text-sm text-ink/60">
                      แปลง {plotText} ใช้ประมาณ{" "}
                      <span className="font-semibold text-ink">
                        {perAreaText(gypsum.perArea)} กก.
                      </span>{" "}
                      หรือราว {gypsum.bags} กระสอบ (50 กก.)
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-ink/45">
                      ค่าประมาณสำหรับดินโซดิก ให้แบ่งใส่ 2 รอบ
                      และต้องมีน้ำจืดกับทางระบายน้ำช่วยชะโซเดียมออก
                      ยิปซัมไม่ใช่ปุ๋ยและไม่ได้ล้างเกลือ
                    </p>
                  </>
                ) : (
                  <p className="text-sm leading-relaxed text-ink/70">
                    ESP {espNumber}% ยังไม่ถึงเกณฑ์ดินโซดิก (15% ขึ้นไป)
                    ถ้า EC สูงให้เน้นล้างเกลือด้วยน้ำจืด
                    ไม่จำเป็นต้องใส่ยิปซัม
                  </p>
                )}
              </div>
            </div>
          </>
        )}
        </div>
      </div>
    </section>
  );
}

function SoilSlider({
  label,
  min,
  max,
  step,
  value,
  gradient,
  color,
  ticks,
  onChange,
  format,
}: {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  gradient: string;
  color: string;
  ticks: number;
  onChange: (value: number) => void;
  format: (value: number) => string;
}) {
  const percent = ((value - min) / (max - min)) * 100;

  return (
    <div className="relative h-12 select-none has-[:focus-visible]:rounded-full has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-moss/40">
      <div
        aria-hidden
        className="absolute inset-x-[17px] top-1/2 h-3 -translate-y-1/2 rounded-full"
        style={{ background: gradient }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-[17px] top-1/2 mt-3 flex -translate-y-1/2 justify-between"
      >
        {Array.from({ length: ticks + 1 }).map((_, index) => (
          <span key={index} className="h-2 w-px bg-ink/20" />
        ))}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper shadow-md"
        style={{
          left: `calc(17px + (100% - 34px) * ${percent / 100})`,
          backgroundColor: color,
        }}
      />
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="soil-range absolute inset-0 h-full w-full cursor-pointer opacity-0"
      />
      <span className="sr-only">{format(value)}</span>
    </div>
  );
}
