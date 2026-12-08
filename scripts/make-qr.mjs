import { writeFile } from "node:fs/promises";
import QRCode from "qrcode";

const url = process.env.SITE_URL ?? "https://soil-guide.vercel.app";
const color = { dark: "#24312a", light: "#ffffff" };

await QRCode.toFile("public/images/qr-soil-guide.png", url, {
  width: 1200,
  margin: 4,
  errorCorrectionLevel: "M",
  color,
});

const svg = await QRCode.toString(url, {
  type: "svg",
  margin: 2,
  errorCorrectionLevel: "M",
  color,
});

await writeFile("public/images/qr-soil-guide.svg", svg);

console.log(`QR พร้อมแล้ว: ${url}`);
