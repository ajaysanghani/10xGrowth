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
#cur{position:fixed;z-index:80;width:30px;height:30px;margin:-15px;border-radius:50%;background:hsl(37 100% 58% / .55);border:3px solid hsl(231 58% 30%);left:-80px;top:-80px;pointer-events:none}
#end{position:fixed;inset:0;z-index:90;background:hsl(231 58% 30%);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;opacity:0;pointer-events:none}
#end h2{font-size:${tall ? 46 : 84}px;line-height:1.05;max-width:none} #end .words{justify-content:center;gap:${tall ? "16px 26px" : "24px 44px"}!important;max-width:${tall ? 350 : 1000}px;margin-top:${tall ? 40 : 52}px}
#end .words svg{height:${tall ? 38 : 50}px!important} #end .words span{font-size:${tall ? 24 : 32}px!important} #end .words>*{opacity:0} #end .site{margin-top:${tall ? 44 : 52}px;font-size:${tall ? 22 : 28}px;font-weight:600;color:hsl(229 62% 88%)} #end img{height:${tall ? 40 : 46}px;width:auto;margin-bottom:${tall ? 40 : 44}px}`;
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

  await hold(tall ? 3.7 : 4.2, "hero");
  // Added once React has taken over the page, or it would remove them.
  await p.evaluate(() => {
    const cur = document.createElement("div");
    cur.id = "cur";
    document.body.append(cur);
    const end = document.createElement("div");
    end.id = "end";
    const h = document.createElement("h2");
    h.textContent = document.querySelector("#contact-heading").textContent;
    const words = document.querySelector('#contact p[role="img"]').cloneNode(true);
    words.className = "words flex flex-wrap items-center";
    const logo = document.querySelector("header img").cloneNode();
    logo.removeAttribute("class");
    logo.style.color = "";
    const site = document.createElement("div");
    site.className = "site";
    site.textContent = "10xgrowth.com";
    end.append(logo, h, words, site);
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
  const count = await p.evaluate(() => document.querySelectorAll("#end .words>*").length);
  await over(
    1.5,
    (k) =>
      p.evaluate(
        ([v, m]) =>
          document.querySelectorAll("#end .words>*").forEach((e, i) => {
            const t = Math.max(0, Math.min(1, v * (m + 4) - i) / 1);
            e.style.opacity = String((e.tagName === "SPAN" ? 0.75 : 1) * Math.min(1, t));
            e.style.transform = `translateY(${(1 - Math.min(1, t)) * 10}px)`;
          }),
        [k, count],
      ),
    line,
  );
  await hold(2.6, "end");
  if (!stills) {
    fs.writeFileSync(`${OUT}/${cut}.txt`, list.map(([f, d]) => `file '${f}'\nduration ${d.toFixed(4)}`).join("\n") + `\nfile '${list.at(-1)[0]}'\n`);
  }
  console.log(cut, n, "pictures", site.toFixed(1), "s");
  await b.close();
})();
