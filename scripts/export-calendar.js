/**
 * Calendar Export Script using Puppeteer
 *
 * Usage:
 *   npm run export                        # Export current month as PNG
 *   npm run export:year                   # Export full year (12 files)
 *   npm run export:light                  # Export light theme (PNG, PDF, SVG)
 *   npm run export -- --theme=light       # Export light theme
 *   npm run export -- --format=pdf        # Export as PDF
 *   npm run export -- --format=svg        # Export as SVG
 *   npm run export -- --all-formats       # Export PNG, PDF, and SVG
 */

import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Parse command line arguments
const args = process.argv.slice(2).reduce((acc, arg) => {
  const [key, value] = arg.replace('--', '').split('=');
  acc[key] = value === undefined ? true : value;
  return acc;
}, {});

const CONFIG = {
  url: args.url || 'http://localhost:5174',
  format: args.format || 'png',
  theme: args.theme || 'dark',
  outputDir: path.resolve(args.output || './exports'),
  fullYear: args['full-year'] || false,
  allFormats: args['all-formats'] || false,
  month: args.month !== undefined ? parseInt(args.month) : null,
  year: args.year !== undefined ? parseInt(args.year) : new Date().getFullYear(),
};

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

function ensureOutputDir() {
  if (!fs.existsSync(CONFIG.outputDir)) {
    fs.mkdirSync(CONFIG.outputDir, { recursive: true });
  }
}

async function exportMonth(browser, month, year, format) {
  const page = await browser.newPage();

  // Set a large viewport for high-quality capture
  await page.setViewport({
    width: 1200,
    height: 1800,
    deviceScaleFactor: 2,
  });

  try {
    const monthName = MONTH_NAMES[month];
    const themeLabel = CONFIG.theme === 'light' ? 'Light' : 'Dark';
    console.log(`\n  Exporting ${monthName} ${year} (${themeLabel}, ${format.toUpperCase()})...`);

    // Navigate to the app
    console.log(`  Loading...`);
    await page.goto(CONFIG.url, {
      waitUntil: 'networkidle0',
      timeout: 60000
    });

    // Wait for calendar to be visible
    await page.waitForSelector('.calendar-container', {
      visible: true,
      timeout: 30000
    });

    // Wait for fonts to load
    await page.evaluate(() => document.fonts.ready);

    // Wait for everything to settle
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Set theme and hide UI elements
    await page.evaluate((theme) => {
      // Set the theme
      document.documentElement.setAttribute('data-theme', theme);

      // Force theme colors to apply
      if (theme === 'light') {
        document.body.style.backgroundColor = '#f8f6f1';
        document.body.style.color = '#1a1a1a';
      }

      // Hide header and sidebar
      const header = document.querySelector('header');
      if (header) header.style.display = 'none';

      document.querySelectorAll('aside, [class*="Sidebar"], .no-print').forEach(el => {
        el.style.display = 'none';
      });

      // Hide navigation arrows (round buttons at top corners)
      document.querySelectorAll('.calendar-container button').forEach(btn => {
        const rect = btn.getBoundingClientRect();
        if (rect.width < 60 && rect.height < 60 && btn.querySelector('svg')) {
          btn.style.visibility = 'hidden';
        }
      });

      // Adjust main layout
      const main = document.querySelector('main');
      if (main) {
        main.style.display = 'block';
        main.style.padding = '0';
        if (theme === 'light') {
          main.style.backgroundColor = '#f8f6f1';
        }
      }

      // Center the calendar
      const wrapper = document.querySelector('main > div.flex-1');
      if (wrapper) {
        wrapper.style.padding = '40px';
        wrapper.style.maxWidth = 'none';
        wrapper.style.display = 'flex';
        wrapper.style.justifyContent = 'center';
        if (theme === 'light') {
          wrapper.style.backgroundColor = '#f8f6f1';
        }
      }

      // Remove animations
      document.querySelectorAll('*').forEach(el => {
        el.style.animation = 'none';
        el.style.transition = 'none';
      });
    }, CONFIG.theme);

    // Wait for theme to apply
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Get calendar element
    const calendarElement = await page.$('.calendar-container');
    if (!calendarElement) {
      throw new Error('Calendar container not found');
    }

    // Generate filename
    const themePrefix = CONFIG.theme === 'light' ? 'Light' : 'Dark';
    const filename = path.join(
      CONFIG.outputDir,
      `Calendar_${themePrefix}_${year}_${String(month + 1).padStart(2, '0')}_${monthName}.${format}`
    );

    console.log(`  Capturing ${format.toUpperCase()}...`);

    // All formats use the same approach: screenshot the calendar element
    // This ensures pixel-perfect output matching what's displayed on screen

    // First, take a PNG screenshot of the calendar element
    const screenshotBuffer = await calendarElement.screenshot({
      type: 'png',
      encoding: 'binary',
    });

    if (format === 'png') {
      // Save PNG directly
      fs.writeFileSync(filename, screenshotBuffer);
    } else if (format === 'pdf') {
      // Convert PNG to PDF
      const calendarBounds = await calendarElement.boundingBox();
      const width = calendarBounds.width * 2; // Account for deviceScaleFactor
      const height = calendarBounds.height * 2;

      // Create a minimal PDF with the image embedded
      const base64Image = screenshotBuffer.toString('base64');

      // Use a new page to create PDF from the image
      const pdfPage = await browser.newPage();
      await pdfPage.setContent(`
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              * { margin: 0; padding: 0; }
              body {
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 100vh;
                background: ${CONFIG.theme === 'light' ? '#f8f6f1' : '#0a0a0f'};
              }
              img {
                max-width: 100%;
                height: auto;
              }
            </style>
          </head>
          <body>
            <img src="data:image/png;base64,${base64Image}" />
          </body>
        </html>
      `, { waitUntil: 'networkidle0' });

      await pdfPage.pdf({
        path: filename,
        width: `${Math.ceil(width / 2) + 80}px`,
        height: `${Math.ceil(height / 2) + 80}px`,
        printBackground: true,
        margin: { top: '40px', right: '40px', bottom: '40px', left: '40px' },
      });

      await pdfPage.close();
    } else if (format === 'svg') {
      // Create SVG with embedded PNG image
      const calendarBounds = await calendarElement.boundingBox();
      const width = calendarBounds.width * 2;
      const height = calendarBounds.height * 2;
      const base64Image = screenshotBuffer.toString('base64');

      const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg"
     xmlns:xlink="http://www.w3.org/1999/xlink"
     width="${width}"
     height="${height}"
     viewBox="0 0 ${width} ${height}">
  <image
    width="${width}"
    height="${height}"
    xlink:href="data:image/png;base64,${base64Image}"
  />
</svg>`;

      fs.writeFileSync(filename, svgContent, 'utf-8');
    }

    console.log(`  ✓ Saved: ${path.basename(filename)}`);
    return filename;

  } finally {
    await page.close();
  }
}

async function main() {
  console.log('\n╔════════════════════════════════════════╗');
  console.log('║     Calendar Export (Puppeteer)        ║');
  console.log('╚════════════════════════════════════════╝\n');

  const themeLabel = CONFIG.theme === 'light' ? 'Light' : 'Dark';
  console.log(`  URL:    ${CONFIG.url}`);
  console.log(`  Theme:  ${themeLabel}`);
  console.log(`  Format: ${CONFIG.allFormats ? 'PNG, PDF, SVG' : CONFIG.format.toUpperCase()}`);
  console.log(`  Output: ${CONFIG.outputDir}`);

  ensureOutputDir();

  // Determine which formats to export
  const formats = CONFIG.allFormats ? ['png', 'pdf', 'svg'] : [CONFIG.format];

  let browser;
  try {
    console.log('\n  Launching browser...');
    browser = await puppeteer.launch({
      headless: true,
      timeout: 60000,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--disable-web-security',
        '--allow-running-insecure-content',
      ],
    });

    const month = CONFIG.month !== null ? CONFIG.month : new Date().getMonth();

    if (CONFIG.fullYear) {
      console.log(`\n  Exporting full year ${CONFIG.year} (12 months)...`);
      for (let m = 0; m < 12; m++) {
        for (const fmt of formats) {
          await exportMonth(browser, m, CONFIG.year, fmt);
        }
      }
    } else {
      for (const fmt of formats) {
        await exportMonth(browser, month, CONFIG.year, fmt);
      }
    }

    console.log('\n╔════════════════════════════════════════╗');
    console.log('║          Export Complete!              ║');
    console.log('╚════════════════════════════════════════╝\n');
    console.log(`  Files saved to: ${CONFIG.outputDir}\n`);

  } catch (error) {
    console.error('\n  ✗ Error:', error.message);
    console.error('\n  Make sure the dev server is running: npm run dev\n');
    process.exit(1);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

main();
