/**
 * Export Server - Runs alongside dev server to handle export requests from UI
 *
 * Start with: npm run export:server
 * Then use the export button in the app
 */

import express from 'express';
import cors from 'cors';
import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const OUTPUT_DIR = path.resolve(__dirname, '../exports');

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

let browser = null;

async function getBrowser() {
  if (!browser) {
    browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
      ],
    });
  }
  return browser;
}

async function exportCalendar(options) {
  const { theme = 'light', format = 'png', month, year, url = 'http://localhost:5174' } = options;

  const browser = await getBrowser();
  const page = await browser.newPage();

  await page.setViewport({
    width: 1200,
    height: 1800,
    deviceScaleFactor: 2,
  });

  try {
    const monthName = MONTH_NAMES[month];

    await page.goto(url, {
      waitUntil: 'networkidle0',
      timeout: 60000
    });

    await page.waitForSelector('.calendar-container', {
      visible: true,
      timeout: 30000
    });

    await page.evaluate(() => document.fonts.ready);
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Set theme and hide UI elements
    await page.evaluate((theme) => {
      document.documentElement.setAttribute('data-theme', theme);

      if (theme === 'light') {
        document.body.style.backgroundColor = '#f8f6f1';
        document.body.style.color = '#1a1a1a';
      }

      const header = document.querySelector('header');
      if (header) header.style.display = 'none';

      document.querySelectorAll('aside, [class*="Sidebar"], .no-print').forEach(el => {
        el.style.display = 'none';
      });

      document.querySelectorAll('.calendar-container button').forEach(btn => {
        const rect = btn.getBoundingClientRect();
        if (rect.width < 60 && rect.height < 60 && btn.querySelector('svg')) {
          btn.style.visibility = 'hidden';
        }
      });

      const main = document.querySelector('main');
      if (main) {
        main.style.display = 'block';
        main.style.padding = '0';
        if (theme === 'light') {
          main.style.backgroundColor = '#f8f6f1';
        }
      }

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

      document.querySelectorAll('*').forEach(el => {
        el.style.animation = 'none';
        el.style.transition = 'none';
      });
    }, theme);

    await new Promise(resolve => setTimeout(resolve, 1000));

    const calendarElement = await page.$('.calendar-container');
    if (!calendarElement) {
      throw new Error('Calendar container not found');
    }

    const themePrefix = theme === 'light' ? 'Light' : 'Dark';
    const filename = `Calendar_${themePrefix}_${year}_${String(month + 1).padStart(2, '0')}_${monthName}.${format}`;
    const filepath = path.join(OUTPUT_DIR, filename);

    // Take screenshot
    const screenshotBuffer = await calendarElement.screenshot({
      type: 'png',
      encoding: 'binary',
    });

    if (format === 'png') {
      fs.writeFileSync(filepath, screenshotBuffer);
    } else if (format === 'pdf') {
      const calendarBounds = await calendarElement.boundingBox();
      const width = calendarBounds.width * 2;
      const height = calendarBounds.height * 2;
      const base64Image = screenshotBuffer.toString('base64');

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
                background: ${theme === 'light' ? '#f8f6f1' : '#0a0a0f'};
              }
              img { max-width: 100%; height: auto; }
            </style>
          </head>
          <body>
            <img src="data:image/png;base64,${base64Image}" />
          </body>
        </html>
      `, { waitUntil: 'networkidle0' });

      await pdfPage.pdf({
        path: filepath,
        width: `${Math.ceil(width / 2) + 80}px`,
        height: `${Math.ceil(height / 2) + 80}px`,
        printBackground: true,
        margin: { top: '40px', right: '40px', bottom: '40px', left: '40px' },
      });

      await pdfPage.close();
    } else if (format === 'svg') {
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

      fs.writeFileSync(filepath, svgContent, 'utf-8');
    }

    return { success: true, filename, filepath };

  } finally {
    await page.close();
  }
}

// Export endpoint
app.post('/api/export', async (req, res) => {
  try {
    const { theme, format, month, year } = req.body;
    console.log(`\n  Exporting ${MONTH_NAMES[month]} ${year} (${theme}, ${format.toUpperCase()})...`);

    const result = await exportCalendar({
      theme,
      format,
      month,
      year,
    });

    console.log(`  ✓ Saved: ${result.filename}`);
    res.json(result);
  } catch (error) {
    console.error('  ✗ Error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Export all formats endpoint
app.post('/api/export-all', async (req, res) => {
  try {
    const { theme, month, year } = req.body;
    const formats = ['png', 'pdf', 'svg'];
    const results = [];

    for (const format of formats) {
      console.log(`\n  Exporting ${MONTH_NAMES[month]} ${year} (${theme}, ${format.toUpperCase()})...`);
      const result = await exportCalendar({ theme, format, month, year });
      console.log(`  ✓ Saved: ${result.filename}`);
      results.push(result);
    }

    res.json({ success: true, files: results });
  } catch (error) {
    console.error('  ✗ Error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Cleanup on exit
process.on('SIGINT', async () => {
  if (browser) {
    await browser.close();
  }
  process.exit();
});

app.listen(PORT, () => {
  console.log('\n╔════════════════════════════════════════╗');
  console.log('║     Calendar Export Server             ║');
  console.log('╚════════════════════════════════════════╝\n');
  console.log(`  Server running on http://localhost:${PORT}`);
  console.log(`  Output directory: ${OUTPUT_DIR}\n`);
  console.log('  Ready to receive export requests from UI.\n');
});
