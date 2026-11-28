import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { baseURL, packages, published } from "./routes.mjs";

const candidates = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/usr/bin/chromium",
  "/usr/bin/google-chrome",
];
const executable = process.env.BROWSER_EXECUTABLE ?? candidates.find(existsSync);
if (!executable || !existsSync(executable)) throw new Error("Set BROWSER_EXECUTABLE to a Chromium browser.");

const profile = await mkdtemp(join(tmpdir(), "kanchan-qa-"));
const browser = spawn(executable, [
  "--headless=new", "--disable-gpu", "--no-first-run",
  "--remote-debugging-port=0", "--user-data-dir=" + profile, "about:blank",
], { stdio: "ignore", windowsHide: true });
const browserExit = new Promise((resolve) => {
  browser.once("error", resolve);
  browser.once("exit", resolve);
});

async function waitForPort() {
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      const activePort = await readFile(join(profile, "DevToolsActivePort"), "utf8");
      return activePort.split("\n")[0].trim();
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
      await delay(250);
    }
  }
  throw new Error("Browser debugging port did not become available.");
}

let ws;
try {
  const port = await waitForPort();
  const tabs = await fetch("http://127.0.0.1:" + port + "/json/list").then((response) => response.json());
  ws = new WebSocket(tabs.find((tab) => tab.type === "page").webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });
  const consoleErrors = [];
  let destination = "/";
  let id = 0;
  const pending = new Map();
  const assetErrors = new Set();
  ws.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    const { method, params } = message;
    if (method === "Runtime.exceptionThrown") {
      const error = params.exceptionDetails;
      consoleErrors.push(destination + ": " + (error.exception?.description ?? error.text));
    }
    if (method === "Runtime.consoleAPICalled" && params.type === "error") {
      consoleErrors.push(destination + ": " + params.args.map((arg) => arg.value ?? arg.description).join(" "));
    }
    if (method === "Network.responseReceived" && params.response.status >= 400 &&
        ["Image", "Media", "Font", "Script", "Stylesheet"].includes(params.type)) {
      assetErrors.add(params.response.status + " " + params.response.url);
    }
    pending.get(message.id)?.(message);
  };

  function send(method, params = {}) {
    return new Promise((resolveCommand, reject) => {
      const commandId = ++id;
      const timeout = setTimeout(() => {
        pending.delete(commandId);
        reject(new Error("Browser command timed out: " + method));
      }, 15000);
      pending.set(commandId, (message) => {
        clearTimeout(timeout);
        pending.delete(commandId);
        if (message.error) reject(new Error(message.error.message));
        else resolveCommand(message.result);
      });
      ws.send(JSON.stringify({ id: commandId, method, params }));
    });
  }

  async function ev(expression) {
    const result = await send("Runtime.evaluate", { expression, returnByValue: true });
    if (result.exceptionDetails) throw new Error(expression);
    return result.result.value;
  }

  async function wait(expression) {
    for (let attempt = 0; attempt < 60; attempt++) {
      if (await ev(expression)) return;
      await delay(250);
    }
    throw new Error("Browser condition timed out: " + expression);
  }

  async function go(path) {
    destination = path;
    const url = new URL(path, baseURL).href;
    await send("Page.navigate", { url });
    await wait('location.href === ' + JSON.stringify(url) + ' && document.readyState === "complete"');
  }

  async function key(key, code) {
    for (const type of ["keyDown", "keyUp"]) {
      await send("Input.dispatchKeyEvent", {
        type, key, code: key, windowsVirtualKeyCode: code, nativeVirtualKeyCode: code,
        ...(key === "Enter" && type === "keyDown" ? { text: "\r" } : {}),
      });
    }
  }

  function click(selector) {
    return ev("document.querySelector(" + JSON.stringify(selector) + ").click()");
  }

  await send("Runtime.enable");
  await send("Network.enable");
  await send("Network.setBlockedURLs", { urls: ["*://wa.me/*", "*://www.google.com/*"] });

  await send('Emulation.setDeviceMetricsOverride',{width:1280,height:850,deviceScaleFactor:1,mobile:false});
  await go('/');
  await key('Tab',9);
  assert.equal(await ev('document.activeElement.textContent.trim()'),'Skip to content');
  assert.equal(await ev('getComputedStyle(document.activeElement).outlineStyle'),'solid');
  await key('Enter',13);
  await wait('document.activeElement.id === "main-content"');
  await ev('document.querySelector("nav[aria-label=Primary] button").focus()');
  await key('Enter',13);
  await wait('document.activeElement.getAttribute("aria-expanded") === "true"');
  await key('Tab',9);
  await wait('document.activeElement.textContent.trim() === "Therapies"');
  await key('Escape',27);
  await wait('document.activeElement.getAttribute("aria-expanded") === "false"');
  await send('Emulation.setDeviceMetricsOverride',{width:390,height:670,deviceScaleFactor:1,mobile:false});
  await go('/about');
  const menu='button[aria-controls=mobile-navigation]';
  await click(menu);
  await wait('document.activeElement.textContent.trim() === "Home"');
  assert.deepEqual(await ev('[...document.querySelectorAll("#mobile-navigation ul a")].map(a=>a.getAttribute("href"))'),['/','/services/therapies','/services/packages','/membership','/about','/#contact']);
  await key('Escape',27);
  await wait('!document.querySelector("#mobile-navigation") && document.activeElement.getAttribute("aria-controls") === "mobile-navigation"');
  await click(menu);
  await wait('!!document.querySelector("#mobile-navigation")');
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 850, deviceScaleFactor: 1, mobile: false });
  await wait('!document.querySelector("#mobile-navigation")');
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 670, deviceScaleFactor: 1, mobile: false });
  await click(menu);
  await wait('!!document.querySelector("#mobile-navigation")');
  await click('#mobile-navigation a[href="/#contact"]');
  await wait('location.hash === "#contact" && !document.querySelector("#mobile-navigation")');
  await wait('Math.abs(document.querySelector("#contact").getBoundingClientRect().top - 72) < 2');
  await go('/services/packages/'+packages[0][0]);
  assert.equal(await ev('Array.from(document.querySelectorAll("main a")).some(a => a.hostname === "wa.me" && a.textContent.includes("WhatsApp"))'), true);
  await go('/services/therapies');
  await click('main a[href="/services/therapies/ayurvedic-massage"]');
  await wait('location.pathname === "/services/therapies/ayurvedic-massage"');
  assert.equal(await ev('Array.from(document.querySelectorAll("main a")).some(a => a.hostname === "wa.me" && a.textContent.includes("WhatsApp"))'), true);
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
  await go('/?video-check=1');
  const play='button[aria-label="Play background video"]';
  await wait('!!document.querySelector('+JSON.stringify(play)+')');
  assert.equal(await ev('!!document.querySelector("video[src]")'),false);
  assert.equal(await ev('performance.getEntriesByType("resource").some(r=>r.name.includes(".mp4"))'),false);
  assert.equal(await ev('Array.from(document.images).every(i=>i.hasAttribute("alt"))'),true);
const mapHref=await ev("Array.from(document.querySelectorAll('#contact a')).find(a => a.href.startsWith('https://maps.app.goo.gl/'))?.href");
  assert.equal(mapHref,'https://maps.app.goo.gl/aiWgRWV6KrPijn3g9');
  assert.equal(await ev('document.querySelectorAll("#contact iframe").length'),1);
  assert.equal(await ev('Array.from(document.links).some(a=>a.hostname==="wa.me")'),true);
  await ev('document.querySelector('+JSON.stringify(play)+').scrollIntoView({behavior:"instant",block:"center"})');
  await ev('document.querySelector('+JSON.stringify(play)+').focus()');
  await key('Enter',13);
  await wait('!!document.querySelector("video") && document.querySelector("video").currentTime > 0.05');
  await key('Enter',13);
  await wait('document.querySelector("video")?.paused');
  await key('Enter',13);
  await wait('!document.querySelector("video")?.paused');
  console.log('Browser contact, alt text, on-demand video and pause/resume passed');
  for (const width of [320,390,768,1024,1280]) {
    await send('Emulation.setDeviceMetricsOverride',{width,height:800,deviceScaleFactor:1,mobile:false});
    for(const path of published) {
      await go(path);
      const dims=await ev('({page:document.documentElement.scrollWidth, viewport:document.documentElement.clientWidth, main:document.querySelector("main")?.getBoundingClientRect().width})');
      assert.ok(dims.page <= dims.viewport && dims.main <= dims.viewport, JSON.stringify({width,path,dims}));
    }
  }
  for (const width of [320, 1280]) {
    await send("Emulation.setDeviceMetricsOverride", { width, height: 800, deviceScaleFactor: 1, mobile: false });
    await go("/admin");
    assert.equal(await ev('document.querySelector("main h1").textContent'), "Staff administration");
    assert.equal(await ev(`!!document.querySelector('nav[aria-label="Staff navigation"]')`), false);
    assert.equal(await ev("document.documentElement.scrollWidth <= document.documentElement.clientWidth"), true);
  }
  console.log("Unauthenticated staff entry passed at mobile and desktop widths.");
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await go('/');
  await wait('!!document.querySelector("#featured-treatments-heading").closest("section").querySelector("video")');
  assert.deepEqual(consoleErrors, []);
  assert.deepEqual([...assetErrors], []);
  console.log('Reduced-motion featured-video fallback passed');
  console.log('Layout: 14 routes x 5 widths passed, no document overflow or JavaScript console errors');

  console.log("Navigation, keyboard focus, mobile menu, inquiry links and video controls passed.");
} finally {
  ws?.close();
  browser.kill();
  await Promise.race([browserExit, delay(3000, undefined, { ref: false })]);
  if (dirname(resolve(profile)) !== resolve(tmpdir())) throw new Error("Unexpected browser profile path");
  await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
