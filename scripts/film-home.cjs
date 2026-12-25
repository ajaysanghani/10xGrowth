/**
 * Films the home page for the play button in its hero (public/film/*.mp4).
 *
 *   pnpm build && pnpm --filter 10xgrowth-website start -p 3300
 *   npm i --prefix /tmp/film playwright && export NODE_PATH=/tmp/film/node_modules
 *   node scripts/film-home.cjs wide stills    one picture per stop: look at these first
 *   node scripts/film-home.cjs wide           every frame, and wide.txt for ffmpeg (then the same with "tall")
 *   ffmpeg -f concat -safe 0 -i /tmp/film/wide.txt -vf "scale=1920:1080,fps=30,format=yuv420p" \
 *     -c:v libx264 -crf 23 -maxrate 1600k -bufsize 3200k -movflags +faststart 10xgrowth-wide.mp4
 *   (scale=1080:1920 for "tall")
 */
const { chromium } = require("playwright");
const fs = require("fs");

const [cut, mode] = process.argv.slice(2);
const OUT = "/tmp/film";
const BASE = process.env.BASE_URL || "http://localhost:3300";
const tall = cut === "tall";
const stills = mode === "stills";
const RATE = 0.3; // animations run slower while filming, and are played back at their normal speed
const [W, H, DPR] = tall ? [405, 720, 1080 / 405] : [1280, 720, 1.5];
const dir = `${OUT}/${cut}`;
const CSS = `html{scroll-behavior:auto!important;overflow:hidden!important} header,footer,.mobile-cta-bar,.hero-play,.hero-play-hint,main .link,main .btn{display:none!important}
.hero-kolam{min-height:100vh;padding:0!important;${tall ? "padding-top:44px!important;padding-bottom:40px!important" : "display:flex;align-items:center"}} #how-it-works{min-height:100vh;${tall ? "padding-top:56px!important" : "display:flex;align-items:center"}}
#cur{position:fixed;z-index:80;width:30px;height:30px;margin:-15px;border-radius:50%;background:hsl(37 100% 58% / .55);border:3px solid hsl(var(--neel));left:-80px;top:-80px;pointer-events:none}
#end{position:fixed;inset:0;z-index:90;background:hsl(var(--neel));color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;opacity:0;pointer-events:none}
#end h2{font-size:${tall ? 46 : 84}px;line-height:1.05;max-width:none}
#end .whatsapp-qr{width:${tall ? 170 : 190}px;height:${tall ? 170 : 190}px;border-radius:20px;margin-top:${tall ? 40 : 36}px} #end .scan{margin-top:14px;font-size:${tall ? 16 : 18}px;color:hsl(229 62% 88%)} #end .reach{margin-top:${tall ? 36 : 28}px;display:flex;flex-direction:${tall ? "column" : "row"};gap:${tall ? 8 : 40}px;font-size:${tall ? 24 : 26}px;font-weight:600} #end .late{opacity:0}
#welcome{position:fixed;inset:0;z-index:95;background:hsl(var(--neel));color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center} #welcome img{height:${tall ? 72 : 104}px;width:auto;margin-bottom:${tall ? 40 : 48}px} #welcome p{font-size:${tall ? 36 : 60}px;line-height:1.1;font-weight:650;font-stretch:112%} #end img{height:${tall ? 40 : 46}px;width:auto;margin-bottom:${tall ? 40 : 44}px}`;
(async () => {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch({ channel: "chrome" });
  const c = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: DPR, isMobile: tall, hasTouch: tall });
  await c.route(
    (url) => url.origin !== new URL(BASE).origin,
    (r) => r.abort(),
  ); // no analytics from filming
  const p = await c.newPage();
  const cdp = await c.newCDPSession(p);
  await cdp.send("Animation.enable");
  if (!stills) await cdp.send("Animation.setPlaybackRate", { playbackRate: RATE });
  await p.addInitScript((css) => {
    const add = () => {
      const s = document.createElement("style");
      s.textContent = css;
      document.head.append(s);
    };
    document.head ? add() : document.addEventListener("readystatechange", () => document.head && add(), { once: true });
  }, CSS);
  await p.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
  const list = [];
  let last = Date.now(),
    n = 0,
    site = 0;
  const frame = async () => {
    const f = `${dir}/${String(n++).padStart(5, "0")}.jpg`;
    await p.screenshot({ path: f, type: "jpeg", quality: 92 });
    const now = Date.now();
    const dt = ((now - last) / 1000) * RATE;
    last = now;
    site += dt;
    list.push([f, dt]);
    return dt;
  };
  const hold = async (s, name) => {
    if (stills) {
      await p.waitForTimeout(Math.min(s, 4.4) * 1000);
      await p.screenshot({ path: `${dir}/still-${String(n++).padStart(2, "0")}-${name}.jpg`, type: "jpeg", quality: 92 });
      return;
    }
    let t = 0;
    while (t < s) t += await frame();
  };
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const line = (x) => x;
  const over = async (s, step, e = ease) => {
    if (stills) return step(1);
    let t = 0;
    while (t < s) {
      t += await frame();
      await step(e(Math.min(1, t / s)));
    }
  };
  const scrollTo = async (y, s, e) => {
    const from = await p.evaluate(() => scrollY);
    await over(s, (k) => p.evaluate((v) => window.scrollTo(0, v), from + (y - from) * k), e);
  };
  const tap = async (loc) => {
    const r = await loc.boundingBox();
    const x = r.x + r.width / 2,
      y = r.y + r.height / 2 + 34;
    const a = await p.evaluate(() => {
      const s = document.getElementById("cur").style;
      return [parseFloat(s.left) || innerWidth * 0.62, parseFloat(s.top) || innerHeight + 30];
    });
    await over(0.5, (k) =>
      p.evaluate(
        ([l, m]) => {
          const s = document.getElementById("cur").style;
          s.left = l + "px";
          s.top = m + "px";
        },
        [a[0] + (x - a[0]) * k, a[1] + (y - a[1]) * k],
      ),
    );
    await loc.dispatchEvent("click");
  };
  const y = (sel, gap) =>
    p.evaluate(
      ([q, g]) => {
        const e = document.querySelector(q);
        return e.getBoundingClientRect().top + scrollY - g;
      },
      [sel, gap],
    );
  const word = (i) => p.locator("#gaps button[aria-pressed]").nth(i);

  // The welcome card, then the page starts its own drawing again underneath as the card fades.
  await p.waitForTimeout(1500);
  await p.evaluate(() => {
    const card = document.createElement("div");
    card.id = "welcome";
    const logo = document.querySelector("header img").cloneNode();
    logo.removeAttribute("class");
    logo.removeAttribute("style");
    const words = document.createElement("p");
    words.textContent = "Welcome to 10xGrowth";
    card.append(logo, words);
    document.body.append(card);
    window.opening = document.querySelector(".hero-kolam").getAnimations({ subtree: true });
    window.opening.forEach((a) => {
      a.pause();
      a.currentTime = 0;
    });
  });
  await p.waitForTimeout(300);
  last = Date.now();
  await hold(1.6, "welcome");
  await p.evaluate(() => window.opening.forEach((a) => a.play()));
  await over(0.5, (k) => p.evaluate((v) => (document.getElementById("welcome").style.opacity = 1 - v), k), line);
  await p.evaluate(() => document.getElementById("welcome").remove());
  await hold(tall ? 3.4 : 3.9, "hero");
  // Added once React has taken over the page, or it would remove them.
  await p.evaluate(() => {
    const cur = document.createElement("div");
    cur.id = "cur";
    document.body.append(cur);
    const end = document.createElement("div");
    end.id = "end";
    const h = document.createElement("h2");
    h.textContent = document.querySelector("#contact-heading").textContent;
    const logo = document.querySelector("header img").cloneNode();
    logo.removeAttribute("class");
    logo.style.color = "";
    const qr = document.querySelector("#contact .whatsapp-qr").cloneNode(true);
    const scan = document.createElement("p");
    scan.className = "scan";
    scan.textContent = "Scan to chat on WhatsApp";
    const reach = document.createElement("p");
    reach.className = "reach";
    for (const start of ["tel:", "mailto:"]) {
      const line = document.createElement("span");
      line.textContent = document.querySelector(`#contact a[href^="${start}"]`).textContent.trim();
      reach.append(line);
    }
    [qr, scan, reach].forEach((e) => e.classList.add("late"));
    end.append(logo, h, qr, scan, reach);
    document.body.append(end);
  });
  if (tall) {
    await scrollTo(await y(".hero-kolam figure", 150), 0.9);
    await hold(1.1, "hero-lines");
  }
  await scrollTo(await y("#gaps-heading", tall ? 54 : 42), 1.1);
  await hold(0.5, "gaps");
  await tap(word(5));
  await hold(1.2, "gaps-1");
  await tap(word(8));
  await hold(1.3, "gaps-2");
  await p.evaluate(() => (document.getElementById("cur").style.display = "none"));
  if (tall) {
    await scrollTo(await y("#gaps h3", 90), 0.9);
    await hold(1.2, "gaps-result");
  }
  await scrollTo(await y("#additions-heading", tall ? 54 : 46), 1.1);
  await hold(1.2, "additions");
  if (tall) await scrollTo((await y("#additions-heading", 54)) + 1640, 3.6, line);
  else await scrollTo((await y("#additions-heading", 46)) + 512, 1.0);
  await hold(tall ? 0.6 : 1.4, "additions-2");
  await scrollTo(await y("#audiences-heading", tall ? 54 : 78), 1.1);
  await hold(1.7, "audiences");
  await scrollTo(await y("#how-it-works", 0), 1.2);
  await hold(1.9, "steps");
  await over(0.45, (k) => p.evaluate((v) => (document.getElementById("end").style.opacity = v), k), line);
  await over(0.7, (k) => p.evaluate((v) => document.querySelectorAll("#end .late").forEach((e) => (e.style.opacity = v)), k), line);
  await hold(4.5, "end");
  if (!stills) {
    fs.writeFileSync(`${OUT}/${cut}.txt`, list.map(([f, d]) => `file '${f}'\nduration ${d.toFixed(4)}`).join("\n") + `\nfile '${list.at(-1)[0]}'\n`);
  }
  console.log(cut, n, "pictures", site.toFixed(1), "s");
  await b.close();
})();
