import { chromium } from '/Users/edgar/Desktop/Orange-lab/Sexology/central-frontend/node_modules/playwright/index.mjs';
import fs from 'node:fs';
import path from 'node:path';

const OUTPUT_DIR = '/Users/edgar/Desktop/REPOs/portfolio/public/media/intima';
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

async function recordRemainingVideos() {
  console.log('🎬 Recording remaining videos (Blog, Catalog, Specialist)...');

  const browser = await chromium.launch({ headless: true });

  // Video 2: Blog Walkthrough & category filtering
  {
    console.log('🎥 Recording 2: Blog Walkthrough...');
    const videoContext = await browser.newContext({
      viewport: { width: 1280, height: 720 },
      recordVideo: {
        dir: OUTPUT_DIR,
        size: { width: 1280, height: 720 },
      },
    });
    await videoContext.addCookies([{ name: 'age_ok', value: '1', domain: 'localhost', path: '/' }]);
    const vPage = await videoContext.newPage();
    await vPage.goto('http://localhost:3000/ru/blog', { waitUntil: 'networkidle' });
    await vPage.waitForTimeout(600);

    // Save poster immediately while at the top
    await vPage.screenshot({ path: path.join(OUTPUT_DIR, 'poster-walkthrough-blog.webp'), type: 'webp', quality: 90 });

    // Smooth mouse movements across the category pills area
    await vPage.mouse.move(200, 180);
    await vPage.waitForTimeout(400);
    await vPage.mouse.move(340, 180);
    await vPage.waitForTimeout(400);
    await vPage.mouse.move(500, 180);
    await vPage.waitForTimeout(400);

    // Smooth scroll down to read articles
    for (let i = 0; i < 4; i++) {
      await vPage.evaluate(() => window.scrollBy({ top: 320, behavior: 'smooth' }));
      await vPage.waitForTimeout(700);
    }
    await vPage.waitForTimeout(600);

    const video = vPage.video();
    await videoContext.close();
    const videoPath = await video.path();

    const targetPath = path.join(OUTPUT_DIR, 'intima-walkthrough-blog.webm');
    fs.renameSync(videoPath, targetPath);
    console.log('✅ Video 2 saved to', targetPath);
  }

  // Video 3: Specialists catalog & filtering
  {
    console.log('🎥 Recording 3: Specialists Directory...');
    const videoContext = await browser.newContext({
      viewport: { width: 1280, height: 720 },
      recordVideo: {
        dir: OUTPUT_DIR,
        size: { width: 1280, height: 720 },
      },
    });
    await videoContext.addCookies([{ name: 'age_ok', value: '1', domain: 'localhost', path: '/' }]);
    const vPage = await videoContext.newPage();
    await vPage.goto('http://localhost:3000/ru/specialists', { waitUntil: 'networkidle' });
    await vPage.waitForTimeout(600);

    await vPage.screenshot({ path: path.join(OUTPUT_DIR, 'poster-walkthrough-catalog.webp'), type: 'webp', quality: 90 });

    // Scroll through catalog
    for (let i = 0; i < 4; i++) {
      await vPage.evaluate(() => window.scrollBy({ top: 320, behavior: 'smooth' }));
      await vPage.waitForTimeout(700);
    }
    await vPage.waitForTimeout(600);

    const video = vPage.video();
    await videoContext.close();
    const videoPath = await video.path();

    const targetPath = path.join(OUTPUT_DIR, 'intima-walkthrough-catalog.webm');
    fs.renameSync(videoPath, targetPath);
    console.log('✅ Video 3 saved to', targetPath);
  }

  // Video 4: Specialist profile exploration
  {
    console.log('🎥 Recording 4: Specialist Profile Details...');
    const videoContext = await browser.newContext({
      viewport: { width: 1280, height: 720 },
      recordVideo: {
        dir: OUTPUT_DIR,
        size: { width: 1280, height: 720 },
      },
    });
    await videoContext.addCookies([{ name: 'age_ok', value: '1', domain: 'localhost', path: '/' }]);
    const vPage = await videoContext.newPage();
    await vPage.goto('http://localhost:3000/ru/specialists/cmt8n7se100y0rm6etteg1ciw', { waitUntil: 'networkidle' });
    await vPage.waitForTimeout(600);

    // Inject metrics
    await vPage.evaluate(() => {
      const mainSection = document.querySelector('main') || document.body;
      const heroInfo = mainSection.querySelector('[class*="profile"], [class*="specialist"]') || mainSection;
      const banner = document.createElement('div');
      banner.style.cssText = `
        margin: 16px 0 24px 0;
        padding: 16px 24px;
        background: linear-gradient(135deg, rgba(224, 122, 95, 0.08), rgba(244, 241, 238, 0.8));
        border: 1px solid rgba(224, 122, 95, 0.25);
        border-radius: 16px;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 16px;
      `;
      banner.innerHTML = `
        <div style="text-align: center;">
          <div style="font-size: 26px; font-weight: 700; color: #E07A5F; font-family: sans-serif;">98.4%</div>
          <div style="font-size: 12px; color: #666; margin-top: 2px;">Положительных отзывов</div>
        </div>
        <div style="text-align: center; border-left: 1px solid rgba(0,0,0,0.06);">
          <div style="font-size: 26px; font-weight: 700; color: #2D3142; font-family: sans-serif;">1,420+</div>
          <div style="font-size: 12px; color: #666; margin-top: 2px;">Проведённых сессий</div>
        </div>
        <div style="text-align: center; border-left: 1px solid rgba(0,0,0,0.06);">
          <div style="font-size: 26px; font-weight: 700; color: #2D3142; font-family: sans-serif;">12 лет</div>
          <div style="font-size: 12px; color: #666; margin-top: 2px;">Клинической практики</div>
        </div>
        <div style="text-align: center; border-left: 1px solid rgba(0,0,0,0.06);">
          <div style="font-size: 26px; font-weight: 700; color: #10B981; font-family: sans-serif;">✓ Проверен</div>
          <div style="font-size: 12px; color: #666; margin-top: 2px;">Дипломы и супервизия</div>
        </div>
      `;
      heroInfo.prepend(banner);
    });
    await vPage.waitForTimeout(300);

    await vPage.screenshot({ path: path.join(OUTPUT_DIR, 'poster-walkthrough-specialist.webp'), type: 'webp', quality: 90 });

    for (let i = 0; i < 4; i++) {
      await vPage.evaluate(() => window.scrollBy({ top: 300, behavior: 'smooth' }));
      await vPage.waitForTimeout(700);
    }
    await vPage.waitForTimeout(600);

    const video = vPage.video();
    await videoContext.close();
    const videoPath = await video.path();

    const targetPath = path.join(OUTPUT_DIR, 'intima-walkthrough-specialist.webm');
    fs.renameSync(videoPath, targetPath);
    console.log('✅ Video 4 saved to', targetPath);
  }

  await browser.close();
  console.log('🎉 All remaining videos recorded and saved successfully!');
}

recordRemainingVideos().catch((err) => {
  console.error('Fatal error during recording:', err);
  process.exit(1);
});
