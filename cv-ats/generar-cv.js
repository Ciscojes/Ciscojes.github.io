import { readFile, copyFile, mkdir } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";
import PDFDocument from "pdfkit";
const ruta = (file) => fileURLToPath(new URL(file, import.meta.url));

// La plantilla local solo contiene texto plano y enlaces en los títulos.
function bloques(html, tag) {
  const patron = new RegExp("<(" + tag + ")>([\\s\\S]*?)</\\1>", "g");
  return Array.from(html.matchAll(patron), (m) => ({ tag: m[1], texto: m[2].trim() }));
}
function enlaces(html) {
  return Array.from(html.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g), (m) => ({ url: m[1], texto: m[2] }));
}
export async function generarCV(tipo) {
  const visual = tipo === "visual";
  const html = await readFile(ruta("cv.html"), "utf8");
  const [{ texto: header }] = bloques(html, "header");
  const [{ texto: main }] = bloques(html, "main");
  const [{ texto: nombre }, { texto: perfil }, { texto: contacto }] = bloques(header, "h1|strong|p");
  const doc = new PDFDocument({ size: "A4", margin: 0, info: { Title: perfil, Author: nombre } });
  const archivo = ruta(visual ? "Jesus_Granados_CV_ATS.pdf" : "Jesus_Granados_CV_ATS_una_columna.pdf");
  const publico = ruta(
    visual
      ? "../public/documentos/Jesus_Granados_CV.pdf"
      : "../public/documentos/Jesus_Granados_CV_ATS.pdf",
  );
  doc.registerFont("R", ruta("../public/fonts/Inter_400Regular.woff"));
  doc.registerFont("B", ruta("../public/fonts/Inter_700Bold.woff"));
  const margen = 37,
    ancho = doc.page.width - margen * 2,
    azul = "#1553bc",
    oscuro = "#0a172c",
    tinta = "#1c2d43";
  function linea(x, y, txt, tam = 10, fuente = "R", color = tinta, link) {
    doc.font(fuente).fontSize(tam).fillColor(color);
    const fin = x + doc.widthOfString(txt);
    if (fin > doc.page.width - margen + 1) throw Error("Línea demasiado larga: " + txt);
    doc.text(txt, x, y, { baseline: "alphabetic", lineBreak: false });
    if (link) doc.link(x, y - tam, fin - x, tam + 3, link);
    return fin;
  }
  if (visual) {
    doc.rect(0, 0, doc.page.width, 129).fill(oscuro);
    doc.rect(0, 0, 6, 129).fill("#387fff");
  }
  linea(margen, 40, nombre, 22, "B", visual ? "#fff" : tinta);
  linea(margen, 65, perfil, 13, "B", visual ? "#95c2ff" : oscuro);
  linea(margen, 88, contacto, 10, "R", visual ? "#fff" : tinta);
  let x = margen,
    y = 141;
  for (const link of enlaces(header))
    x = linea(x, 107, link.texto, 10, "R", visual ? "#b4d3ff" : azul, link.url) + 20;
  let anterior;
  for (const { tag, texto } of bloques(main, "h2|h3|p")) {
    if (tag === "h3" && anterior === "p") y += 8;
    anterior = tag;
    if (tag === "h2") {
      y += 18;
      const fin = linea(margen, y, texto, 12, "B", visual ? azul : oscuro);
      if (visual)
        doc
          .moveTo(fin + 12, y - 4)
          .lineTo(margen + ancho, y - 4)
          .stroke("#cdd8eb");
      y += 22;
    } else if (tag === "h3") {
      const [link] = enlaces(texto);
      const fin = linea(margen, y, texto.split("<a ")[0].trim(), 10.5, "B", oscuro);
      if (link) linea(fin + 10, y, link.texto, 8.6, "R", azul, link.url);
      y += 16;
    } else {
      const options = { width: ancho, baseline: "alphabetic" };
      doc.font("R").fontSize(10.3).fillColor(tinta);
      options.lineGap = 15.7 - doc.currentLineHeight(true);
      const alto = doc.heightOfString(texto, options);
      doc.text(texto, margen, y, options);
      y += alto;
    }
  }
  if (y > doc.page.height - 15) throw Error("El contenido excede una página A4.");
  const listo = pipeline(doc, createWriteStream(archivo));
  doc.end();
  await listo;
  await mkdir(ruta("../public/documentos/"), { recursive: true });
  await copyFile(archivo, publico);
}
