import Image from "next/image";

export function SoilStory() {
  return (
    <section
      id="compare"
      className="scroll-mt-24 border-y border-ink/10 bg-sand/40"
    >
      <div className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-moss">
            ฟีเจอร์ 1 · รู้จักก่อนแก้
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold leading-snug sm:text-4xl">
            ดินเปรี้ยว กับ ดินเค็ม
            <br className="hidden sm:block" />
            ไม่ใช่ปัญหาเดียวกัน และแก้ได้ทั้งคู่
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink/65">
            คนส่วนใหญ่รู้ตัวว่าดินมีปัญหา แต่แยกไม่ออกว่าเปรี้ยวหรือเค็ม
            เลยเปลี่ยนดินหรือเปลี่ยนพืชไปทั้งแปลง
            ความจริงคือสองอย่างนี้อาการคล้ายกัน แต่สาเหตุ ตัวเลขที่ใช้วัด
            และวิธีแก้คนละทาง รู้ให้ถูกฝั่งแล้วแก้ได้เลย
          </p>
        </div>

        <StoryCard
          id="acid"
          tone="clay"
          tag="pH ต่ำกว่า 5.5"
          title="ดินเปรี้ยว"
          image="/images/acid-real.jpg"
          imageAlt="ภาพจริงหน้าตัดดินเปรี้ยว เห็นชั้นดินสีเหลืองฟางข้าวใต้ผิวดิน"
          caption="ภาพจริง: หน้าตัดดินเปรี้ยว จะเห็นชั้นดินสีเหลืองฟางข้าว (จาโรไซต์) ใต้ผิวดิน"
          rows={[
            {
              label: "คืออะไร",
              value:
                "ดินที่มีกรดสะสมสูง บางพื้นที่เกิดจากไพไรต์ในดินทำปฏิกิริยากับอากาศ กลายเป็นกรดกำมะถัน",
            },
            {
              label: "เห็นได้จาก",
              value:
                "ใบเหลืองแม้ใส่ปุ๋ย รากสั้นสีดำ ต้นแคระ และขุดลึกจะเจอชั้นดินสีเหลืองฟางข้าว",
            },
            {
              label: "เจอบ่อยที่",
              value:
                "ที่ลุ่มภาคกลาง เช่น ปทุมธานี นครนายก ฉะเชิงเทรา สมุทรปราการ และที่ลุ่มชายฝั่ง",
            },
          ]}
          fixTitle="แก้ได้ด้วยปูน ไม่ต้องทิ้งแปลง"
          fixText="ใส่ปูนขาว ปูนมาร์ล หรือโดโลไมต์ เพื่อยก pH พร้อมเติมอินทรียวัตถุ แล้วรอ 2-4 สัปดาห์ก่อนปลูก"
        />

        <StoryCard
          id="saline"
          tone="tide"
          tag="EC สูงกว่า 0.35 mS/cm (แบบ 1:5)"
          title="ดินเค็ม"
          image="/images/saline-real.jpg"
          imageAlt="ภาพจริงผิวดินเค็ม มีคราบเกลือสีขาวกระจายเป็นหย่อม ๆ"
          caption="ภาพจริง: ผิวดินเค็ม มีคราบเกลือสีขาวเป็นหย่อม ๆ หลังน้ำแห้ง"
          rows={[
            {
              label: "คืออะไร",
              value:
                "ดินที่มีเกลือละลายอยู่มาก จนรากพืชดูดน้ำได้ยากขึ้น แม้ดินจะดูชื้นอยู่ก็ตาม",
            },
            {
              label: "เห็นได้จาก",
              value:
                "คราบขาวผิวดินหลังน้ำแห้ง ขอบใบไหม้ ต้นแคระ และตายเป็นหย่อม ๆ ไม่ทั่วแปลง",
            },
            {
              label: "เจอบ่อยที่",
              value:
                "ภาคอีสานที่มีชั้นเกลือใต้ดิน เช่น โคราช ขอนแก่น มหาสารคาม และพื้นที่ชายฝั่งที่น้ำทะเลหนุน",
            },
          ]}
          fixTitle="แก้ได้ด้วยการล้างเกลือ ไม่ใช่ใส่ปูน"
          fixText="ทำทางระบายน้ำ ล้างเกลือด้วยน้ำจืด คลุมดินลดการระเหย และเลือกพืชทนเค็มระหว่างฟื้นดิน"
          reverse
        />

        <div className="mt-6 rounded-[2rem] border border-ink/10 bg-paper p-5 sm:p-6">
          <p className="font-serif text-xl font-semibold text-ink">
            แยกไม่ออก? ดู 2 จุดนี้ก่อน
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-clay/8 p-4">
              <span className="rounded-full bg-clay/15 px-2.5 py-1 text-xs font-semibold text-clay">
                ถ้าสงสัยดินเปรี้ยว
              </span>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                ขุดดินลึก 50-100 ซม. เจอชั้นดินสีเหลืองฟางข้าว
                และใบเหลืองซีดทั้งต้นแม้ใส่ปุ๋ย
              </p>
            </div>
            <div className="rounded-2xl bg-tide/8 p-4">
              <span className="rounded-full bg-tide/15 px-2.5 py-1 text-xs font-semibold text-tide">
                ถ้าสงสัยดินเค็ม
              </span>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                ผิวดินมีคราบขาวหลังน้ำแห้ง ขอบใบไหม้จากขอบเข้าเส้นกลางใบ
                และตายเป็นหย่อม ๆ
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink/60">
            ถ้าเจอทั้งสองอย่างพร้อมกัน ให้ตรวจ pH กับ EC พร้อมกัน
            และถ้า pH สูงกว่า 7.5 คือดินด่าง
            ก็มีตัวคำนวณกำมะถันให้ในสไลเดอร์ด้านล่าง
          </p>
          <a
            href="#lab"
            className="mt-4 inline-flex rounded-full bg-moss px-5 py-2.5 text-sm font-semibold text-cream transition hover:bg-moss-dark active:scale-[0.98]"
          >
            ลองหาค่าที่ควรแก้
          </a>
        </div>
      </div>
    </section>
  );
}

function StoryCard({
  id,
  tone,
  tag,
  title,
  image,
  imageAlt,
  caption,
  rows,
  fixTitle,
  fixText,
  reverse = false,
}: {
  id: string;
  tone: "clay" | "tide";
  tag: string;
  title: string;
  image: string;
  imageAlt: string;
  caption: string;
  rows: { label: string; value: string }[];
  fixTitle: string;
  fixText: string;
  reverse?: boolean;
}) {
  const border = tone === "clay" ? "border-clay/25" : "border-tide/25";
  const chip =
    tone === "clay"
      ? "bg-clay/12 text-clay"
      : "bg-tide/12 text-tide";
  const fixBox =
    tone === "clay"
      ? "border-clay/20 bg-clay/6"
      : "border-tide/20 bg-tide/6";
  const fixTitleColor = tone === "clay" ? "text-clay" : "text-tide";

  return (
    <article
      id={id}
      className={`mt-6 overflow-hidden rounded-[2rem] border ${border} bg-paper`}
    >
      <div className="grid md:grid-cols-2">
        <div className={`relative aspect-[4/3] md:aspect-auto md:min-h-[380px] ${reverse ? "md:order-2" : ""}`}>
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 480px"
            className={`object-cover ${tone === "tide" ? "object-top" : ""}`}
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1c2a20]/85 to-transparent p-4 pt-10">
            <p className="text-xs leading-relaxed text-mist/95">{caption}</p>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className={`grid h-12 w-12 place-items-center rounded-2xl font-serif text-base font-semibold ${chip}`}>
              {tone === "clay" ? "pH" : "EC"}
            </span>
            <div>
              <h3 className="font-serif text-xl font-semibold">{title}</h3>
              <p className="text-xs text-ink/50">{tag}</p>
            </div>
          </div>

          <dl className="mt-4 space-y-3 text-sm leading-relaxed">
            {rows.map((row) => (
              <div key={row.label}>
                <dt className="text-xs font-semibold text-ink/45">
                  {row.label}
                </dt>
                <dd className="mt-0.5 text-ink/75">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className={`mt-4 rounded-2xl border p-4 ${fixBox}`}>
            <p className={`text-sm font-semibold ${fixTitleColor}`}>
              {fixTitle}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink/75">
              {fixText}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
