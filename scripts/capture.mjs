import {chromium} from '@playwright/test';
import {mkdir} from 'node:fs/promises';
const browser=await chromium.launch({channel:process.env.PLAYWRIGHT_CHANNEL||undefined});
try{const page=await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1});await page.goto('http://127.0.0.1:4199',{waitUntil:'domcontentloaded'});await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,5000))]));await mkdir('docs/images',{recursive:true});await page.screenshot({path:'docs/images/desktop.png',fullPage:true});await page.setViewportSize({width:390,height:844});await page.screenshot({path:'docs/images/mobile.png',fullPage:true});console.log('Capturas geradas.');}finally{await browser.close();}
