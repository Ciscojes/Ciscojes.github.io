import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

const carpeta = path.dirname(fileURLToPath(import.meta.url));
const fuentesEstandar = `${path.join(carpeta, "node_modules", "pdfjs-dist", "standard_fonts").replaceAll("\\", "/")}/`;
const archivos = [
  ["CV visual", path.join(carpeta, "Jesus_Granados_CV_ATS.pdf")],
  ["CV ATS", path.join(carpeta, "Jesus_Granados_CV_ATS_una_columna.pdf")],
];

const datosCanonicos = [
  "Jesús Francisco Granados Mora",
  "backend",
  "Técnico en Redes",
  "AICON Edificadora",
  "2019",
  "JobRadar",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "SQLAlchemy",
  "Docker",
  "Pytest",
  "GitHub Actions",
  "Gemini",
  "RAG",
  "TypeScript",
  "React",
  "Next.js",
  "Commit Academy",
  "Cloud",
  "AWS",
  "Fase final",
  "BIG School",
  "ORQENTIVA",
  "Ejecutivo en Inglés para Servicios",
  "LangGraph",
  "CloudPulse HA",
  "embeddings",
  "EC2",
  "EBS",
  "NGINX",
  "IMDSv2",
  "261 pruebas de Python",
  "26 de 32",
  "Telegram",
  "Conquer Blocks",
  "Universidad Castro Carazo",
  "Cisco Networking Academy",
];

function normalizar(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&/g, "y")
    .replace(/\s+/g, " ")
    .toLowerCase();
}

async function extraerPdf(archivo) {
  const datos = new Uint8Array(fs.readFileSync(archivo));
  const pdf = await getDocument({ data: datos, standardFontDataUrl: fuentesEstandar }).promise;
  let texto = "";
  let enlaces = 0;

  for (let pagina = 1; pagina <= pdf.numPages; pagina += 1) {
    const paginaPdf = await pdf.getPage(pagina);
    const contenido = await paginaPdf.getTextContent();
    const anotaciones = await paginaPdf.getAnnotations();
    enlaces += anotaciones.filter((anotacion) => anotacion.url).length;
    texto += `${contenido.items.map((item) => item.str).join(" ")} `;
  }

  return { paginas: pdf.numPages, texto, enlaces };
}

const html = fs.readFileSync(path.join(carpeta, "..", "index.html"), "utf8");
// Los proyectos se renderizan desde los datos bilingües de main.js.
const js = fs.readFileSync(path.join(carpeta, "..", "src", "main.js"), "utf8");
const textoWeb = normalizar(html.replace(/<[^>]+>/g, " ") + " " + js);
const plantilla = normalizar(
  fs.readFileSync(path.join(carpeta, "cv.html"), "utf8").replace(/<[^>]+>/g, " "),
);
for (const dato of datosCanonicos) {
  if (!plantilla.includes(normalizar(dato))) throw Error("Falta en cv.html " + dato);
}

const ausentesWeb = datosCanonicos.filter((dato) => !textoWeb.includes(normalizar(dato)));

console.log(
  `Datos canónicos presentes en la web: ${datosCanonicos.length - ausentesWeb.length}/${datosCanonicos.length}`,
);
if (ausentesWeb.length > 0) {
  console.error(`Ausentes en la web: ${ausentesWeb.join(", ")}`);
  process.exitCode = 1;
}

for (const [nombre, archivo] of archivos) {
  const destino = nombre === "CV visual" ? "Jesus_Granados_CV.pdf" : "Jesus_Granados_CV_ATS.pdf";
  const publico = path.join(carpeta, "..", "public", "documentos", destino);
  if (!fs.readFileSync(publico).equals(fs.readFileSync(archivo)))
    throw Error("Copia pública desactualizada " + destino);
  const resultado = await extraerPdf(archivo);
  const textoPdf = normalizar(resultado.texto);
  const faltantes = datosCanonicos.filter((dato) => !textoPdf.includes(normalizar(dato)));
  const cobertura = ((datosCanonicos.length - faltantes.length) / datosCanonicos.length) * 100;

  console.log(`\n${nombre}`);
  console.log(`Páginas: ${resultado.paginas}`);
  console.log(`Caracteres extraídos: ${resultado.texto.length}`);
  console.log(`Enlaces detectados: ${resultado.enlaces}`);
  console.log(
    `Similitud por cobertura de datos web: ${cobertura.toFixed(1)}% (${datosCanonicos.length - faltantes.length}/${datosCanonicos.length})`,
  );

  if (/jun\. 2026|sept\. 2026|ago\. 2025|dic\. 2026|80 pruebas|43 pruebas/.test(resultado.texto)) {
    console.error("Fechas de estudios o cifras de pruebas obsoletas");
    process.exitCode = 1;
  }
  if (faltantes.length > 0) {
    console.error(`Faltantes: ${faltantes.join(", ")}`);
  }
  if (resultado.paginas !== 1 || resultado.enlaces < 6 || cobertura < 100) {
    process.exitCode = 1;
  }
}

if (!process.exitCode) {
  console.log(
    "\nValidación correcta: ambos CV tienen una página, texto extraíble y 100% de cobertura de los datos canónicos de la web.",
  );
}
