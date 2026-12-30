/**
 * Prepara las imágenes de public/projects/.
 *
 *   npm run shots
 *
 * La de Velhoura se captura en vivo desde velhoura.com. Las pantallas de las
 * apps salen del repo de la web del estudio (../velhoura), que ya las tiene
 * tomadas con sesión iniciada; las webs públicas solo enseñan el login.
 */
import { mkdirSync } from "node:fs";
import puppeteer from "puppeteer-core";
import sharp from "sharp";

const OUT = "public/projects";
const APPS = "../velhoura/public/products";
const CHROME =
  process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

const PHONES = {
  "gym-exercise": "gym-tracker/exercise",
  "gym-stats": "gym-tracker/stats",
  "gym-library": "gym-tracker/library",
  "roady-home": "roady/home",
  "roady-feedback": "roady/feedback",
  "roady-path": "roady/home-path",
};

mkdirSync(OUT, { recursive: true });

await Promise.all(
  Object.entries(PHONES).map(([name, file]) =>
    sharp(`${APPS}/${file}.jpg`).resize(640).webp({ quality: 80 }).toFile(`${OUT}/${name}.webp`),
  ),
);

const browser = await puppeteer.launch({ executablePath: CHROME, headless: "shell", args: ["--hide-scrollbars"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
await page.goto("https://www.velhoura.com/", { waitUntil: "networkidle2", timeout: 45_000 });
await new Promise((r) => setTimeout(r, 3500)); // Animación de entrada.
const png = await page.screenshot();
await browser.close();
await sharp(png).webp({ quality: 82 }).toFile(`${OUT}/velhoura.webp`);
