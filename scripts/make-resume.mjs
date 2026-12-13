/**
 * make-resume.mjs: turns scripts/resume/resume.html into public/resume.pdf.
 *
 * Run it with:  npm run resume
 *
 * It opens the HTML in a hidden Chromium browser (via Playwright) and
 * "prints" it to PDF. It stops with an error if the content no longer fits
 * on one A4 page, so you notice before uploading a cut-off resume.
 *
 * Optional: `npm run resume -- --preview out.png` also saves a PNG preview.
 */
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';

const htmlUrl = new URL('./resume/resume.html', import.meta.url).href;
const pdfPath = fileURLToPath(new URL('../public/resume.pdf', import.meta.url));

const browser = await chromium.launch();
try {
  // 794 × 1123 CSS pixels = one A4 page at 96 dpi.
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
  await page.goto(htmlUrl);
  await page.evaluate(() => document.fonts.ready); // wait for Fraunces + Inter

  // Does everything fit on one page? Compare the content's real height with the page.
  const { contentBottom, pageHeight } = await page.evaluate(() => {
    const content = document.querySelector('.columns');
    return {
      contentBottom: content.getBoundingClientRect().bottom,
      pageHeight: document.body.getBoundingClientRect().height,
    };
  });
  if (contentBottom > pageHeight - 20) {
    throw new Error(
      `Resume is too long for one A4 page (content ends at ${Math.round(contentBottom)}px, ` +
        `page is ${Math.round(pageHeight)}px). Shorten some text in scripts/resume/resume.html.`,
    );
  }

  await page.pdf({ path: pdfPath, format: 'A4', printBackground: true, preferCSSPageSize: true });
  console.log('Wrote public/resume.pdf');

  const previewIndex = process.argv.indexOf('--preview');
  if (previewIndex !== -1) {
    const previewPath = process.argv[previewIndex + 1];
    await page.screenshot({ path: previewPath, scale: 'device' });
    console.log(`Wrote preview ${previewPath}`);
  }
} finally {
  await browser.close();
}
