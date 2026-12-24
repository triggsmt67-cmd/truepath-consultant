import QR from "qrcode";

export type Design = {
  name: string;
  link: string;
  ink: string;
  logo: HTMLImageElement | null;
  format: "letter" | "counter" | "cards";
  job: string;
};
function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}
export function code(link: string) {
  const m = QR.create(link, { errorCorrectionLevel: "M" }).modules;
  const unit = Math.ceil(1200 / (m.size + 8)),
    size = (m.size + 8) * unit;
  const c = canvas(size, size),
    g = c.getContext("2d")!;
  g.fillStyle = "white";
  g.fillRect(0, 0, size, size);
  g.fillStyle = "#101818";
  for (let r = 0; r < m.size; r++)
    for (let col = 0; col < m.size; col++)
      if (m.get(r, col)) g.fillRect((col + 4) * unit, (r + 4) * unit, unit, unit);
  return c;
}
export function artwork(d: Design, previewQR?: HTMLCanvasElement) {
  const card = d.format === "cards",
    small = d.format === "counter";
  // The proof is at most 336 CSS pixels wide. Keep the full 300 dpi for export.
  const w = previewQR ? (card ? 840 : small ? 800 : 850) : card ? 1050 : small ? 1500 : 2550;
  const h = Math.round(w * (card ? 4 / 7 : small ? 7 / 5 : 22 / 17));
  const c = canvas(w, h),
    g = c.getContext("2d")!;
  g.fillStyle = "#ffffff";
  g.fillRect(0, 0, w, h);
  g.scale(w / 1000, w / 1000);
  const bottom = (h / w) * 1000,
    ink = d.ink;
  const styles = getComputedStyle(document.documentElement);
  const sans = styles.getPropertyValue("--font-inter") || "Arial",
    serif = styles.getPropertyValue("--font-newsreader") || "Georgia";
  function line(
    str: string,
    x: number,
    y: number,
    size: number,
    max: number,
    book = false,
    align: CanvasTextAlign = "center",
    color = ink,
  ) {
    g.fillStyle = color;
    g.textAlign = align;
    g.textBaseline = "middle";
    do {
      g.font = (book ? "500 " : "600 ") + size + "px " + (book ? serif : sans);
      size--;
    } while (g.measureText(str).width > max && size > 10);
    g.fillText(str, x, y, max);
  }
  function title(x: number, y: number, max: number, size: number, align: CanvasTextAlign) {
    const name = d.name.trim() || "Your business";
    const parts = name.split(/ +/);
    if (name.length < 29 || parts.length === 1) return line(name, x, y, size, max, false, align);
    let split = 1;
    for (let i = 2; i < parts.length; i++)
      if (
        Math.abs(parts.slice(0, i).join(" ").length - name.length / 2) <
        Math.abs(parts.slice(0, split).join(" ").length - name.length / 2)
      )
        split = i;
    line(parts.slice(0, split).join(" "), x, y - size * 0.51, size * 0.86, max, false, align);
    line(parts.slice(split).join(" "), x, y + size * 0.51, size * 0.86, max, false, align);
  }
  function logo(x: number, y: number, maxW: number, maxH: number) {
    if (!d.logo) return;
    const scale = Math.min(maxW / d.logo.width, maxH / d.logo.height),
      lw = d.logo.width * scale,
      lh = d.logo.height * scale;
    g.drawImage(d.logo, x - lw / 2, y - lh / 2, lw, lh);
  }
  function qr(x: number, y: number, width: number) {
    g.imageSmoothingEnabled = false;
    g.drawImage(previewQR ?? code(d.link), x, y, width, width);
    g.imageSmoothingEnabled = true;
    g.strokeStyle = ink + "55";
    g.lineWidth = 1.5;
    g.strokeRect(x, y, width, width);
  }
  // A low-ink ridgeline with a rising sun, outside the QR quiet zone.
  function ridge(left: number, right: number, y: number, height: number) {
    g.save();
    g.translate(left, y);
    g.scale((right - left) / 1000, height / 100);
    g.fillStyle = "#dd9053";
    g.beginPath();
    g.arc(676, 43, 30, 0, Math.PI * 2);
    g.fill();
    for (const [i, path] of [
      "M0 95L98 64 177 85 332 20 377 45 420 35 560 82 639 51 703 64 796 23 965 85 1000 69",
      "M0 84L123 92 247 51 301 65 401 28 453 48 515 6 571 32 591 29 698 79 770 63 890 90 1000 69",
      "M0 93L133 76 230 92 344 64 441 81 533 52 672 90 786 72 866 52 1000 91",
    ].entries()) {
      g.fillStyle = ink + ["27", "69", "ff"][i];
      g.fill(new Path2D(path + " L1000 100 0 100 Z"));
    }
    g.restore();
  }
  const prompt =
    d.job === "visit"
      ? "How was your visit?"
      : d.job === "repair"
        ? "How did the repair go?"
        : "How did we do?";
  if (card) {
    if (d.logo) logo(145, 77, 178, 82);
    title(48, d.logo ? 171 : 122, 495, 39, "left");
    line(prompt, 48, 267, 68, 494, true, "left");
    line("Scan to leave an honest", 48, 343, 37, 480, false, "left");
    line("review on Google.", 48, 389, 37, 470, false, "left");
    line("Thank you.", 48, 470, 50, 460, true, "left");
    qr(575, 83, 389);
    ridge(0, 1000, bottom - 58, 58);
  } else {
    const b = small ? 45 : 65,
      shift = small ? 50 : 0;
    g.strokeStyle = ink;
    g.lineWidth = 2;
    g.strokeRect(b, b, 1000 - 2 * b, bottom - 2 * b);
    if (d.logo) logo(500, 154, 345, 110);
    title(500, d.logo ? 259 : 185, 785, 44, "center");
    if (!d.logo) {
      g.fillStyle = ink;
      g.fillRect(449, 265, 102, 4);
    }
    line(prompt, 500, 372 + shift, 111, 793, true);
    line("Share your experience on Google", 500, 459 + shift, 40, 790);
    qr(275, 529 + shift, 450);
    line("Scan with your phone’s camera", 500, 1046 + shift, 34, 765);
    line("Thank you for your honest feedback.", 500, 1113 + shift, 38, 780, true);
    ridge(b, 1000 - b, bottom - b - 84, 84);
  }
  return c;
}
export function save(blob: Blob, file: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = file;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
export async function pdf(d: Design) {
  const { PDFDocument, rgb } = await import("pdf-lib");
  const doc = await PDFDocument.create();
  doc.setTitle(d.name + " • Google review " + d.format);
  await document.fonts.ready;
  const png = await new Promise<Blob>((resolve, reject) => {
    artwork(d).toBlob(blob => blob ? resolve(blob) : reject(new Error("Unable to encode print artwork.")));
  });
  const page = doc.addPage([612, 792]);
  const asset = await doc.embedPng(await png.arrayBuffer());
  const wide = d.format === "letter",
    cards = d.format === "cards";
  const width = wide ? 612 : cards ? 252 : 360,
    height = wide ? 792 : cards ? 144 : 504;
  const cols = cards ? 2 : 1,
    rows = cards ? 5 : 1,
    left = (612 - width * cols) / 2,
    base = (792 - height * rows) / 2;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++)
      page.drawImage(asset, { x: left + i * width, y: base + j * height, width, height });
  if (!wide) {
    function mark(x: number, y: number, dx: number, dy: number) {
      page.drawLine({
        start: { x, y },
        end: { x: x + dx, y: y + dy },
        color: rgb(0.45, 0.45, 0.45),
        thickness: 0.45,
      });
    }
    for (let i = 0; i <= cols; i++)
      for (const dir of [-1, 1]) mark(left + i * width, 396 + dir * (396 - base + 2), 0, dir * 10);
    for (let j = 0; j <= rows; j++)
      for (const dir of [-1, 1]) mark(306 + dir * (306 - left + 2), base + j * height, dir * 10, 0);
  }
  save(
    new Blob([new Uint8Array(await doc.save())], { type: "application/pdf" }),
    "google-review-" + d.format + ".pdf",
  );
}
