// SAX 듣는 전자책 — 페이지 보관(판 db3553ff). 먼저 기기 것을 보이고, 인터넷이 되면 새 판을 받아 다음에 씀.
const C = 'ebk-sax-db3553ff-i3', FILES = ['./', './index.html', './manifest.webmanifest', './icon-sax-180.png', './icon-sax-512.png', './audio/ex_xsax_13_0_1.mp3', './audio/ex_xsax_13_0_2.mp3', './audio/ex_xsax_13_0_3.mp3', './audio/ex_xsax_13_0_4.mp3', './audio/ex_xsax_1_1.mp3', './audio/ex_xsax_1_2.mp3', './audio/ex_xsax_20_0.mp3', './audio/ex_xsax_2_0_1.mp3', './audio/ex_xsax_2_0_2.mp3', './audio/ex_xsax_2_0_3.mp3', './audio/ex_xsax_2_1.mp3', './audio/ex_xsax_2_2.mp3', './audio/ex_xsax_2_3.mp3', './audio/ex_xsax_2_b.mp3', './audio/ex_xsax_3_1.mp3', './audio/ex_xsax_4_1.mp3', './audio/ex_xsax_4_1_2.mp3', './audio/ex_xsax_4_2.mp3', './audio/ex_xsax_4_2_2.mp3', './audio/ex_xsax_4_3.mp3', './audio/ex_xsax_4_4.mp3', './audio/ex_xsax_5_1.mp3', './audio/ex_xsax_5_2.mp3', './audio/ex_xsax_6_0_1.mp3', './audio/ex_xsax_6_1.mp3', './audio/ex_xsax_6_2.mp3', './audio/ex_xsax_6_2_2.mp3', './audio/ex_xsax_8_0.mp3', './drawer/sax01.svg', './drawer/sax01_b.svg', './drawer/sax02.svg', './drawer/sax02_b.svg', './drawer/sax03.svg', './drawer/sax03_b.svg', './drawer/sax04.svg', './drawer/sax04_b.svg', './drawer/sax05.svg', './drawer/sax05_b.svg', './ex/cx_sax.json'];
const H = {"./audio/ex_xsax_13_0_1.mp3":"1c5cade6f9","./audio/ex_xsax_13_0_2.mp3":"e38a037da9","./audio/ex_xsax_13_0_3.mp3":"fe81830c91","./audio/ex_xsax_13_0_4.mp3":"f06520423d","./audio/ex_xsax_1_1.mp3":"080c851b43","./audio/ex_xsax_1_2.mp3":"64d74fd945","./audio/ex_xsax_20_0.mp3":"8b13411a5c","./audio/ex_xsax_2_0_1.mp3":"82931d9891","./audio/ex_xsax_2_0_2.mp3":"410880e9f2","./audio/ex_xsax_2_0_3.mp3":"8d33a2727e","./audio/ex_xsax_2_1.mp3":"a6f20d6e73","./audio/ex_xsax_2_2.mp3":"8b9b38f5c0","./audio/ex_xsax_2_3.mp3":"0339f55ecb","./audio/ex_xsax_2_b.mp3":"a042e6e673","./audio/ex_xsax_3_1.mp3":"bd6bfbbfd4","./audio/ex_xsax_4_1.mp3":"29f0dc84d9","./audio/ex_xsax_4_1_2.mp3":"b627f6fbac","./audio/ex_xsax_4_2.mp3":"013319cede","./audio/ex_xsax_4_2_2.mp3":"0d064b2940","./audio/ex_xsax_4_3.mp3":"3486a27689","./audio/ex_xsax_4_4.mp3":"3bb2707195","./audio/ex_xsax_5_1.mp3":"3bd7eaeff5","./audio/ex_xsax_5_2.mp3":"90d4ba0bf0","./audio/ex_xsax_6_0_1.mp3":"d1d15d9631","./audio/ex_xsax_6_1.mp3":"3fd2cd81ed","./audio/ex_xsax_6_2.mp3":"4e6434b4db","./audio/ex_xsax_6_2_2.mp3":"c8ac27b594","./audio/ex_xsax_8_0.mp3":"dd792db13d","./drawer/sax01.svg":"a673ee2be5","./drawer/sax01_b.svg":"34e5dd0e9b","./drawer/sax02.svg":"63a65178a3","./drawer/sax02_b.svg":"a236420296","./drawer/sax03.svg":"22a11093c8","./drawer/sax03_b.svg":"bd73c3982c","./drawer/sax04.svg":"c76c4972b4","./drawer/sax04_b.svg":"bb8ccc6cb0","./drawer/sax05.svg":"e231b8c708","./drawer/sax05_b.svg":"92b533617d","./ex/cx_sax.json":"92cbbbcf0d"};   // 파일마다 내용 지문 — 새 판에서 바뀐 파일만 새로 받음(조판 11-18 22:3x, 저자: 올릴 때마다 처음 재생이 10–20초 늦음)
const BUSY = {};
const mark = (r, h) => r.blob().then(b => new Response(b, { status: 200, headers: { 'Content-Type': r.headers.get('Content-Type') || '', 'X-H': h } }));
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => {
  const one = f => (H[f] ? caches.match(f, { ignoreSearch: true }) : Promise.resolve(null)).then(hit => (hit && hit.headers.get('X-H') === H[f]) ? c.put(f, hit)
    : fetch(new Request(f, { cache: 'reload' })).then(r => { if (!r.ok) throw new Error(f); return H[f] ? mark(r, H[f]).then(m => c.put(f, m)) : c.put(f, r); }));
  // 설치 때 받는 것은 글 · 장 예제만. 음원 · 서랍 악보는 옛 보관본에 같은 지문이 있으면 옮기기만 하고, 없으면 들을 때 받음(감사창 0948 — 아이패드 열)
  const keep = f => caches.match(f, { ignoreSearch: true }).then(hit => (hit && hit.headers.get('X-H') === H[f]) ? c.put(f, hit) : null).catch(() => null);
  const now = FILES.filter(f => !/\/(audio|drawer)\//.test(f)), later = FILES.filter(f => /\/(audio|drawer)\//.test(f));
  const q = now.slice(); const run = () => q.length ? one(q.shift()).then(run) : Promise.resolve();
  return Promise.all([run(), run()]).then(() => Promise.all(later.map(keep)));
})); });
self.addEventListener('activate', e => { /* 제 책 옛 판만 지움 — 같은 주소(github.io) 아래 다른 책 보관본은 그대로(PRG 11-23 · EBK 조판 2001 · TNS 감사 2053) */ e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ebk-sax-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const rg = e.request.headers.get('range');   // 아이패드 사파리는 음원을 조각(Range)으로 달라 함 — 보관본 전체(200)를 주면 첫 재생이 안 나옴 → 그 조각만 206으로(저자 11-18 01:11)
  if (rg) {
    let c2; e.respondWith(caches.open(C).then(c => { c2 = c; return c.match(e.request, { ignoreSearch: true }); }).then(hit => {
      if (!hit) { const f = './' + u.pathname.slice(new URL(self.registration.scope).pathname.length); if (H[f] && !BUSY[f]) { BUSY[f] = 1; e.waitUntil(fetch(f).then(r => r.ok ? mark(r, H[f]).then(m => c2.put(f, m)) : null).catch(() => null).then(() => { delete BUSY[f]; })); } return fetch(e.request); }
      return hit.arrayBuffer().then(buf => {
        const m = /bytes=(\d*)-(\d*)/.exec(rg) || [], n = buf.byteLength;
        let s0 = m[1] ? +m[1] : 0, s1 = m[2] ? +m[2] : n - 1; if (s1 >= n) s1 = n - 1;
        if (s0 >= n) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + n } });
        return new Response(buf.slice(s0, s1 + 1), { status: 206, headers: { 'Content-Type': hit.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': 'bytes ' + s0 + '-' + s1 + '/' + n, 'Content-Length': String(s1 - s0 + 1), 'Accept-Ranges': 'bytes' } });
      });
    }).catch(() => fetch(e.request)));
    return;
  }
  if (e.request.mode === 'navigate' || /\/(index\.html)?$/.test(u.pathname)) {   // 책 페이지는 인터넷이 되면 늘 새것 먼저, 안 되면 보관본(조판 11-18 — 새 판인데 옛 페이지가 보이던 것)
    e.respondWith(caches.open(C).then(c => fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => c.match(e.request, { ignoreSearch: true }))));
    return;
  }
  e.respondWith(caches.open(C).then(c => c.match(e.request, { ignoreSearch: true }).then(hit => {
    const f = './' + u.pathname.slice(new URL(self.registration.scope).pathname.length);   // 보관본이 이 판 것이면 그대로 — 열 때마다 다시 받던 것 뺌(감사창 0948 열)
    if (hit && (!H[f] || hit.headers.get('X-H') === H[f] || !hit.headers.get('X-H'))) return hit;
    return fetch(e.request).then(r => { if (r.ok) (H[f] ? mark(r.clone(), H[f]).then(m => c.put(f, m)) : c.put(e.request, r.clone())); return r; }).catch(() => hit);
  })));
});
