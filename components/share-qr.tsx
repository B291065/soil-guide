import Image from "next/image";

export function ShareQr() {
  return (
    <section className="px-4 pb-16 sm:px-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-6 rounded-[2rem] border border-ink/10 bg-sage/30 p-6 sm:flex-row sm:gap-8 sm:p-8">
        <div className="shrink-0 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-ink/10">
          <Image
            src="/images/qr-soil-guide.svg"
            alt="คิวอาร์โค้ดสำหรับเปิดเว็บดินดี"
            width={176}
            height={176}
            unoptimized
            className="h-40 w-40 sm:h-44 sm:w-44"
          />
        </div>

        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-moss">เอาไปใช้ต่อ</p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl">
            ส่องด้วยกล้องมือถือ เปิดเว็บได้เลย
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/65">
            เปิดกล้องแล้วส่องที่โค้ดนี้ ไม่ต้องพิมพ์ลิงก์ให้ผิด
            จะติดไว้ที่แปลง ป้ายงาน หรือส่งต่อในกลุ่มไลน์ก็ได้
          </p>
          <p className="mt-3 inline-block rounded-full bg-paper px-3 py-1 font-mono text-xs text-ink/70 ring-1 ring-ink/10">
            soil-guide.vercel.app
          </p>
          <div className="mt-4">
            <a
              href="/images/qr-soil-guide.png"
              download="qr-soil-guide.png"
              className="inline-flex rounded-full border border-moss/25 bg-paper px-4 py-2 text-sm font-semibold text-moss-dark transition hover:border-moss/50 active:scale-[0.98]"
            >
              ดาวน์โหลดรูป QR สำหรับพิมพ์
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
