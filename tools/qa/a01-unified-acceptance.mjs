import { readFile, writeFile, unlink } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import vm from 'node:vm';
import { parse } from 'parse5';
import { chromium } from 'playwright';

const htmlPath = 'digital-twin/eva-sphere-a01-unified-v4151.html';
const html = await readFile(htmlPath, 'utf8');
const document = parse(html);
const all = [];
function walk(node) { all.push(node); for (const child of node.childNodes || []) walk(child); if (node.content) walk(node.content); }
walk(document);
const elements = all.filter(node => node.tagName);
const ids = elements.flatMap(node => (node.attrs || []).filter(a => a.name === 'id').map(a => a.value));
const duplicates = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
const scripts = elements.filter(node => node.tagName === 'script');
const iframes = elements.filter(node => node.tagName === 'iframe');
const srcdoc = elements.filter(node => (node.attrs || []).some(a => a.name === 'srcdoc'));
const metaVersion = elements.find(node => node.tagName === 'meta' && (node.attrs || []).some(a => a.name === 'name' && a.value === 'eva-sphere-version'));
const version = metaVersion?.attrs?.find(a => a.name === 'content')?.value;
if (duplicates.length) throw new Error('Duplicate live DOM IDs: ' + duplicates.join(', '));
if (iframes.length || srcdoc.length) throw new Error('Unified document must not contain iframe/srcdoc.');
if (version !== '4.15.1') throw new Error('Unexpected build version: ' + version);
if (html.includes('wix-site-script') || html.includes('manage.wix.com/_api/headless-business-setup')) throw new Error('Wix business bootstrap must not be part of the platform-neutral core.');
if (!html.includes('cdn.jsdelivr.net/npm/three@0.185.0')) throw new Error('Three.js r185 dependency is not declared as expected.');

let compiled = 0;
for (let i = 0; i < scripts.length; i++) {
  const node = scripts[i];
  const type = (node.attrs || []).find(a => a.name === 'type')?.value || 'text/javascript';
  if (type === 'application/ld+json' || type === 'application/json' || type === 'importmap') continue;
  const code = node.childNodes?.map(n => n.value || '').join('') || '';
  if (!code.trim()) continue;
  if (type === 'module') {
    const path = join(tmpdir(), 'a01-module-' + process.pid + '-' + i + '.mjs');
    await writeFile(path, code, 'utf8');
    const result = spawnSync(process.execPath, ['--check', path], { encoding: 'utf8' });
    await unlink(path).catch(() => {});
    if (result.status !== 0) throw new Error('Module script #' + i + ' syntax error: ' + result.stderr);
  } else {
    try { new vm.Script(code, { filename: 'inline-script-' + i + '.js' }); }
    catch (error) { throw new Error('Classic script #' + i + ' syntax error: ' + error.message); }
  }
  compiled++;
}
console.log(JSON.stringify({ static: 'PASS', version, liveDomIds: ids.length, uniqueIds: new Set(ids).size, scriptsCompiled: compiled, iframeCount: iframes.length, wixBootstrap: 'removed from core' }, null, 2));

const server = createServer(async (_req, res) => {
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
  res.end(html);
});
await new Promise(resolve => server.listen(4173, '127.0.0.1', resolve));
let browser;
try {
  browser = await chromium.launch({ headless: true, args: ['--enable-webgl', '--use-gl=swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const pageErrors = [];
  const consoleErrors = [];
  page.on('pageerror', error => pageErrors.push(error.stack || error.message));
  page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
  await page.goto('http://127.0.0.1:4173', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction(() => !!document.querySelector('#publicExperienceHost')?.shadowRoot, null, { timeout: 15000 });
  await page.waitForFunction(() => { const button = document.querySelector('#publicExperienceHost')?.shadowRoot?.querySelector('#h-b'); return !!button && !!button.textContent.trim(); }, null, { timeout: 15000 }).catch(() => {});
  const runtimeDiagnostic = await page.evaluate(() => {
    const host = document.querySelector('#publicExperienceHost');
    const app = document.querySelector('#appShell');
    const root = host?.shadowRoot;
    return { hostHidden: host?.hidden, appClass: app?.className, rootChildren: root?.childElementCount, rootText: root?.textContent?.slice(0, 500), rootHtmlLength: root?.innerHTML?.length, cta: root?.querySelector('#h-b')?.outerHTML, proxyReady: !!window.__A01_LANDING_DOCUMENT, proxyButtonText: window.__A01_LANDING_DOCUMENT?.getElementById?.('h-b')?.textContent, runnerScripts: [...document.scripts].map(x => x.id || x.type || 'inline').slice(-5) };
  });
  if (!runtimeDiagnostic.cta) throw new Error('Landing runtime did not mount its CTA: ' + JSON.stringify({ runtimeDiagnostic, pageErrors, consoleErrors: consoleErrors.slice(0, 20) }));
  const initial = await page.evaluate(() => ({
    title: document.title,
    landingButton: document.querySelector('#publicExperienceHost').shadowRoot.querySelector('#h-b')?.textContent?.trim(),
    landingActive: !document.querySelector('#publicExperienceHost').hidden && document.querySelector('#appShell').classList.contains('is-under-landing')
  }));
  if (!initial.landingActive || !initial.landingButton) throw new Error('Landing did not reach its initial interactive state: ' + JSON.stringify({ initial, runtimeDiagnostic, pageErrors, consoleErrors: consoleErrors.slice(0, 20) }));
  await page.locator('#publicExperienceHost').locator('#h-b').click();
  await page.waitForFunction(() => document.querySelector('#publicExperienceHost').hidden && !document.querySelector('#appShell').classList.contains('is-under-landing'), null, { timeout: 10000 });
  const moduleKeys = ['docs', 'registry', 'commons', 'engineering', 'book'];
  for (const key of moduleKeys) {
    await page.locator('[data-nav="' + key + '"]').click();
    await page.waitForFunction(k => {
      const host = window.__A01_INLINE_MODULE_HOSTS?.[k];
      return !document.querySelector('#integratedWorkspace').hidden && !!host?.shadowRoot && host.parentElement === document.querySelector('#integratedModuleMount') && document.querySelector('#appShell').classList.contains('integrated-mode');
    }, key, { timeout: 20000 });
  }
  await page.locator('#returnLandingBtn').click();
  await page.waitForFunction(() => !document.querySelector('#publicExperienceHost').hidden && document.querySelector('#appShell').classList.contains('is-under-landing'), null, { timeout: 10000 });
  const canvasState = await page.evaluate(() => {
    const canvas = document.querySelector('#stage canvas');
    if (!canvas) return { canvas: false, webgl2: false };
    let context = null;
    try { context = canvas.getContext('webgl2'); } catch {}
    return { canvas: true, webgl2: !!context };
  });
  const appConsoleErrors = consoleErrors.filter(message => /A-01 section render failed|A-01 local Three.js loader failed|TypeError|ReferenceError|SyntaxError|Failed to resolve module specifier/.test(message));
  if (pageErrors.length || appConsoleErrors.length) throw new Error('Browser runtime errors: ' + [...pageErrors, ...appConsoleErrors].join(' | '));
  if (!canvasState.canvas || !canvasState.webgl2) throw new Error('WebGL2 canvas did not initialize: ' + JSON.stringify(canvasState));
  console.log(JSON.stringify({ browser: 'PASS', initialLanding: initial, modulesMounted: moduleKeys, returnToLanding: 'PASS', webglCanvas: canvasState, applicationConsoleErrors: appConsoleErrors }, null, 2));

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction(() => !!document.querySelector('#publicExperienceHost')?.shadowRoot?.querySelector('#h-b'), null, { timeout: 45000 });
  const mobileLandingWidth = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, document: document.documentElement.scrollWidth, body: document.body.scrollWidth }));
  if (mobileLandingWidth.document > mobileLandingWidth.viewport + 2 || mobileLandingWidth.body > mobileLandingWidth.viewport + 2) throw new Error('Mobile landing horizontal overflow: ' + JSON.stringify(mobileLandingWidth));
  await page.locator('#publicExperienceHost').locator('#h-b').click();
  await page.waitForFunction(() => document.querySelector('#publicExperienceHost').hidden && !document.querySelector('#appShell').classList.contains('is-under-landing'), null, { timeout: 10000 });
  const mobileWorkspaceWidth = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, document: document.documentElement.scrollWidth, body: document.body.scrollWidth }));
  if (mobileWorkspaceWidth.document > mobileWorkspaceWidth.viewport + 2 || mobileWorkspaceWidth.body > mobileWorkspaceWidth.viewport + 2) throw new Error('Mobile workspace horizontal overflow: ' + JSON.stringify(mobileWorkspaceWidth));
  console.log(JSON.stringify({ mobile: 'PASS', landing: mobileLandingWidth, workspace: mobileWorkspaceWidth }, null, 2));
} finally {
  if (browser) await browser.close();
  server.close();
}
