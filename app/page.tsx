import { SoilLab } from "@/components/soil-lab";
import {
  AcidLeafArt,
  AcidSoilArt,
  HeroSoilArt,
  SalineLeafArt,
  SalineSoilArt,
} from "@/components/soil-art";
import {
  ACID_PLANTS,
  ACID_SYMPTOMS,
  SALINE_PLANTS,
  SALINE_SYMPTOMS,
  SOURCES,
} from "@/lib/soil-data";

export default function Home() {
  return (
    <div className="flex-1">
      <header className="sticky top-0 z-20 border-b border-ink/10 bg-cream/85 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-moss text-cream">
              <LeafIcon />
            </span>
            <span className="font-serif text-lg font-semibold">ดินดี</span>
          </a>
          <nav className="flex items-center gap-4 text-sm text-ink/65">
            <a className="hidden hover:text-ink sm:block" href="#compare">
              รู้จักดิน
            </a>
            <a className="hidden hover:text-ink sm:block" href="#symptoms">
              อาการต้นไม้
            </a>
            <a
              href="#lab"
              className="rounded-full bg-moss px-4 py-2 font-medium text-cream transition hover:bg-moss-dark active:scale-95"
            >
              เช็กค่าดิน
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-sage/70 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-0 -left-24 h-64 w-64 rounded-full bg-sand/80 blur-3xl"
          />

          <div className="relative mx-auto grid w-full max-w-5xl gap-10 px-4 pb-12 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="inline-flex items-start gap-2 rounded-2xl border border-moss/20 bg-paper/70 px-3 py-1.5 text-xs font-medium leading-relaxed text-moss">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-moss" />
                คู่มือดินสำหรับคนปลูกผัก ปลูกข้าว และคนที่อยากรู้ว่าดินตัวเองเป็นอะไร
              </p>
              <h1 className="mt-5 text-balance font-serif text-4xl font-semibold leading-[1.25] text-ink sm:text-5xl lg:text-[3.35rem]">
                ดินที่คุณปลูกผักอยู่ทุกวัน
                <br className="hidden sm:block" /> กำลังเป็นกรดหรือเค็มอยู่หรือเปล่า?
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
                รู้แค่ 2 ค่าก็วางแผนได้: pH บอกว่าดินเปรี้ยวหรือด่าง
                EC บอกว่าดินเค็มแค่ไหน เราจะแปลให้ว่าปลูกอะไรได้
                และต้องเติมอะไรอีกเท่าไร
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#lab"
                  className="rounded-full bg-moss px-6 py-3 text-sm font-semibold text-cream shadow-sm transition hover:bg-moss-dark active:scale-[0.98]"
                >
                  เริ่มเช็กค่าดิน
                </a>
                <a
                  href="#symptoms"
                  className="rounded-full border border-ink/15 bg-paper px-6 py-3 text-sm font-semibold text-ink transition hover:border-moss/40 active:scale-[0.98]"
                >
                  ดูอาการที่ต้นไม้ฟ้อง
                </a>
              </div>
              <p className="mt-3 text-xs text-ink/45">
                ใช้เวลา 3 นาที ไม่ต้องสมัคร ใช้ได้บนมือถือ
              </p>
            </div>

            <SampleCard />
          </div>

          <div className="relative mx-auto w-full max-w-5xl px-4 pb-14 sm:px-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-ink/10 bg-paper/70 px-4 py-3 text-sm text-ink/70">
              <span className="font-semibold text-moss">เช็กดินได้ 3 ทาง</span>
              <span aria-hidden className="text-ink/25">
                |
              </span>
              <span>ดูต้นไม้และผิวดิน</span>
              <span aria-hidden className="text-ink/30">
                →
              </span>
              <span>ชุดตรวจ pH / EC</span>
              <span aria-hidden className="text-ink/30">
                →
              </span>
              <span>ส่งตรวจที่สถานีพัฒนาที่ดิน</span>
            </div>
          </div>
        </section>

        <section id="compare" className="scroll-mt-24 border-y border-ink/10 bg-[#f2ecdd]/70">
          <div className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold tracking-wide text-moss">
                ฟีเจอร์ 1 · รู้จักก่อนแก้
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-snug sm:text-4xl">
                ดินเปรี้ยว กับ ดินเค็ม ต่างกันตรงไหน
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink/65">
                สองอย่างนี้ทำให้ต้นไม้แสดงอาการคล้ายกัน แต่ตัวเลขที่ใช้วัด
                และวิธีแก้คนละทาง ใช้ปูนแก้ดินเค็มไม่ได้ผล และใช้ยิปซัมแก้ดินเปรี้ยวก็ไม่ตรงจุด
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <article className="overflow-hidden rounded-[2rem] border border-clay/25 bg-paper p-5 sm:p-6">
                <div className="-mx-5 -mt-5 mb-5 aspect-[16/9] overflow-hidden bg-[#F2DFC9] sm:-mx-6 sm:-mt-6">
                  <AcidSoilArt />
                </div>
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-clay/12 font-serif text-base font-semibold text-clay">
                    pH
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold">ดินเปรี้ยว</h3>
                    <p className="text-xs text-ink/50">วัดด้วยค่า pH ต่ำกว่า 5.5</p>
                  </div>
                </div>
                <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                  <Row
                    label="คืออะไร"
                    value="ดินที่มีกรดสะสมสูง บางพื้นที่เกิดจากไพไรต์ในดินทำปฏิกิริยากับอากาศ กลายเป็นกรดกำมะถัน"
                  />
                  <Row
                    label="เห็นได้จาก"
                    value="ใบเหลืองแม้ใส่ปุ๋ย รากสั้นสีดำ ต้นแคระ และอาจเจอชั้นดินสีเหลืองฟางข้าวเมื่อขุดลึก"
                  />
                  <Row
                    label="เจอบ่อยที่"
                    value="ที่ลุ่มภาคกลาง เช่น ปทุมธานี นครนายก ฉะเชิงเทรา สมุทรปราการ และที่ลุ่มชายฝั่ง"
                  />
                  <Row
                    label="แก้ด้วย"
                    value="ปูนขาว ปูนมาร์ล หรือโดโลไมต์ เพื่อยก pH พร้อมเติมอินทรียวัตถุและควบคุมไม่ให้ดินแห้งจัด"
                  />
                </dl>
              </article>

              <article className="overflow-hidden rounded-[2rem] border border-tide/25 bg-paper p-5 sm:p-6">
                <div className="-mx-5 -mt-5 mb-5 aspect-[16/9] overflow-hidden bg-[#E7E7DE] sm:-mx-6 sm:-mt-6">
                  <SalineSoilArt />
                </div>
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-tide/12 font-serif text-base font-semibold text-tide">
                    EC
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold">ดินเค็ม</h3>
                    <p className="text-xs text-ink/50">
                      วัดด้วยค่า EC สูงกว่า 0.35 mS/cm (แบบ 1:5)
                    </p>
                  </div>
                </div>
                <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                  <Row
                    label="คืออะไร"
                    value="ดินที่มีเกลือละลายอยู่มาก จนรากพืชดูดน้ำได้ยากขึ้น แม้ดินจะดูชื้นอยู่ก็ตาม"
                  />
                  <Row
                    label="เห็นได้จาก"
                    value="คราบขาวผิวดินหลังน้ำแห้ง ขอบใบไหม้ ต้นแคระ และตายเป็นหย่อม ๆ ไม่ทั่วแปลง"
                  />
                  <Row
                    label="เจอบ่อยที่"
                    value="ภาคอีสานที่มีชั้นเกลือใต้ดิน เช่น โคราช ขอนแก่น มหาสารคาม และพื้นที่ชายฝั่งที่น้ำทะเลหนุน"
                  />
                  <Row
                    label="แก้ด้วย"
                    value="ทำทางระบายน้ำ ล้างเกลือด้วยน้ำจืด คลุมดินลดการระเหย และเลือกพืชทนเค็มระหว่างฟื้นดิน"
                  />
                </dl>
              </article>
            </div>
          </div>
        </section>

        <SoilLab />

        <section id="symptoms" className="scroll-mt-24 px-4 pb-16 sm:px-6">
          <div className="mx-auto w-full max-w-5xl rounded-[2.5rem] bg-moss-dark px-5 py-12 text-cream sm:px-8 sm:py-16">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold tracking-wide text-sage">
                ก่อนจะสาย · ฟีเจอร์ 3
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-snug sm:text-4xl">
                ต้นไม้บอกเราได้ ก่อนดินจะพัง
              </h2>
              <p className="mt-3 text-base leading-relaxed text-cream/70">
                อาการของดินเปรี้ยวกับดินเค็มคล้ายกันในภาพรวม
                แต่ถ้าดูให้ละเอียดจะแยกออก และเลือกแก้ได้ถูกฝั่ง
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <SymptomCard
                title="ถ้าดินเปรี้ยว"
                subtitle="pH ต่ำ รากดูดฟอสฟอรัสไม่ได้"
                symptoms={ACID_SYMPTOMS}
                plants={ACID_PLANTS}
                accent="clay"
              />
              <SymptomCard
                title="ถ้าดินเค็ม"
                subtitle="เกลือสูง รากดูดน้ำยาก"
                symptoms={SALINE_SYMPTOMS}
                plants={SALINE_PLANTS}
                accent="tide"
              />
            </div>

            <div className="mt-8 rounded-2xl border border-cream/15 bg-cream/5 p-5">
              <p className="text-sm font-semibold text-cream">
                ถ้าเจอหลายอาการพร้อมกัน
              </p>
              <p className="mt-1 text-sm leading-relaxed text-cream/70">
                เป็นไปได้ว่าดินมีทั้งสองปัญหา เก็บตัวอย่างดินหลายจุดในแปลง
                ผสมรวมกัน แล้วส่งตรวจ pH กับ EC พร้อมกัน
                จะได้ไม่เสียเงินซื้อปูนหรือยิปซัมผิดทาง
              </p>
            </div>
          </div>
        </section>

        <footer className="border-t border-ink/10 px-4 pb-10 pt-8 sm:px-6">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-serif text-base font-semibold">ดินดี</p>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-ink/50">
                เนื้อหาสรุปเพื่อการเรียนรู้ ไม่ใช่คำแนะนำทางวิชาการแทนการตรวจดินจริง
                ค่าที่ใช้คำนวณเป็นค่าประมาณจากตารางแนะนำของหน่วยงานราชการ
              </p>
            </div>
            <div className="text-xs text-ink/50">
              <p className="font-medium text-ink/60">แหล่งอ้างอิง</p>
              <ul className="mt-1 space-y-1">
                {SOURCES.map((source) => (
                  <li key={source.href}>
                    <a
                      className="underline decoration-ink/20 underline-offset-2 hover:text-ink"
                      href={source.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold text-ink/45">{label}</dt>
      <dd className="mt-0.5 text-ink/75">{value}</dd>
    </div>
  );
}

function SymptomCard({
  title,
  subtitle,
  symptoms,
  plants,
  accent,
}: {
  title: string;
  subtitle: string;
  symptoms: string[];
  plants: string[];
  accent: "clay" | "tide";
}) {
  const accentText = accent === "clay" ? "text-clay" : "text-tide";
  const dot = accent === "clay" ? "bg-clay" : "bg-tide";

  return (
    <article className="overflow-hidden rounded-3xl bg-paper p-5 text-ink sm:p-6">
      <div className="-mx-5 -mt-5 mb-4 aspect-[16/9] overflow-hidden bg-[#FBF7EC] sm:-mx-6 sm:-mt-6">
        {accent === "clay" ? <AcidLeafArt /> : <SalineLeafArt />}
      </div>
      <h3 className="font-serif text-xl font-semibold">{title}</h3>
      <p className={`mt-0.5 text-xs ${accentText}`}>{subtitle}</p>
      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink/75">
        {symptoms.map((symptom) => (
          <li key={symptom} className="flex gap-2">
            <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${dot}`} />
            <span>{symptom}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 border-t border-ink/10 pt-3">
        <p className="text-xs font-semibold text-ink/45">พืชที่ชอบขึ้น</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {plants.map((plant) => (
            <span
              key={plant}
              className="rounded-full bg-sage/70 px-2.5 py-1 text-xs text-moss-dark"
            >
              {plant}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function SampleCard() {
  return (
    <div className="mx-auto w-full max-w-lg overflow-hidden rounded-[2rem] border border-ink/10 bg-paper shadow-[0_30px_80px_-45px_rgba(36,49,42,0.55)] lg:max-w-none">
      <div className="relative">
        <div className="aspect-[16/10] w-full overflow-hidden bg-[#FBF8F0]">
          <HeroSoilArt />
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-[11px] font-medium text-moss-dark backdrop-blur">
          แปลงผักหลังบ้าน
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-paper/90 px-2.5 py-1 text-[11px] font-medium text-ink/55 backdrop-blur">
          ตัวอย่าง
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <p className="text-sm font-semibold">ผลตรวจดิน</p>

        <div className="mt-3 space-y-4">
          <Meter
            label="pH"
            value="4.2"
            note="เปรี้ยว"
            color="#C4663C"
            percent={30}
          />
          <Meter
            label="EC"
            value="0.94"
            note="เค็มมาก"
            color="#C2744A"
            percent={47}
          />
        </div>

        <div className="mt-4 rounded-2xl bg-sand/50 p-4">
          <p className="text-xs font-semibold text-ink/45">สรุปให้</p>
          <p className="mt-1 text-sm leading-relaxed text-ink/75">
            ดินนี้ต้องแก้สองเรื่อง เริ่มจากใส่ปูนขาวก่อน
            แล้วล้างเกลือด้วยน้ำจืดพร้อมทำทางระบายน้ำ
          </p>
        </div>

        <p className="mt-3 text-center text-xs text-ink/40">
          ลองเลื่อนค่าจริงได้ในส่วนถัดไป
        </p>
      </div>
    </div>
  );
}

function Meter({
  label,
  value,
  note,
  color,
  percent,
}: {
  label: string;
  value: string;
  note: string;
  color: string;
  percent: number;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-xs font-medium text-ink/45">{label}</span>
        <span className="flex items-baseline gap-2">
          <span className="font-serif text-2xl font-semibold">{value}</span>
          <span className="text-xs" style={{ color }}>
            {note}
          </span>
        </span>
      </div>
      <div className="mt-1.5 h-2 w-full rounded-full bg-ink/10">
        <div
          className="relative h-full rounded-full"
          style={{ width: `${percent}%`, backgroundColor: color }}
        >
          <span className="absolute -right-1.5 -top-1 h-4 w-4 rounded-full border-2 border-paper shadow" style={{ backgroundColor: color }} />
        </div>
      </div>
    </div>
  );
}

function LeafIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 4c0 9-5.5 13-11 13a5 5 0 0 1-5-5C4 7 10 4 20 4Z" />
      <path d="M4 20c2-5 6-8 11-10" />
    </svg>
  );
}
