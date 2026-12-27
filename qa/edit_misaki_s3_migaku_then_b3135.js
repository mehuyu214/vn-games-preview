// W2 質的改善：美咲編 b1621 s3 then 経路の回収台詞
// 「傘を磨いて、手紙を添えようって言ってくれた。五年分の言葉、
// ちゃんと届けられるよ」への履行欠落解消。傘を磨く・手紙を添える
// 手間を五年分の言葉の重さ・量に換算せず、磨けなかった・
// 添えられなかった日を言葉が減った理由にもせず、磨く日も
// 磨けない日も彼女の言葉のまま受け取る選び直し b3135 以降を
// この経路だけに挿入し、b2294 へ接続。
// 診断（2026-12-27 17:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ランの次回候補 b1621 then 経路
// b1622-b1628 は回収台詞を言い切ったまま合流点 b2294 へ直行していた。
// 分岐直前の b2143-b2181 は提案を届く証拠／成果・点数にしない軸、
// 合流直後の b2294-b2332 は相沢さんの受け取りを先取り・保証しない軸、
// else 経路 b3113-b3134 は飾らなさの帰属の軸であるのに対し、
// ここでは「磨いて添える手間」の扱い——磨いた分だけ言葉が増え、
// 磨けなかったら言葉が減るのではない——という手間と言葉の量の
// 換算の軸が別であることを現行テキストで確認した。
// 対応：b1628 の jump を b2294 から新規場面へ付け替え、この経路だけに
// 挿入した（b1621 の branch 自体は不変。else 経路は b3134 経由で
// 従来どおり b2294 へ合流）。新規場面では悠太が「磨いた傘と
// 手紙ですか」と受け取り、美咲が「磨いた分だけ言葉も増える？」と
// 小さく衝突する。悠太は磨く手間を五年分の重さだと思ったと認め、
// 美咲の「磨けなかったら言葉も減る？」へ「磨く日も磨けない日も、
// 手間を言葉の量にしません。添える日も添えない日も、言葉は
// そのまま」と選び直し、美咲は「うん、磨いても磨けなくても、
// 五年分、そのまま届けるね」と受ける。地の文で量・重さに換算せず
// b2294 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1628 へ到達する状態が
// s3=1 のみ・b2294 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・b2294 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「傘を磨いて、手紙を添えようって言ってくれた。五年分の言葉、ちゃんと届けられるよ」——美咲はそう言った。磨いた傘と、添えた手紙と、五年分が、並んでいた。'],
  ['悠太', '磨いた傘と'], ['悠太', '手紙ですか'],
  ['美咲', '磨いた分だけ', 'serious'], ['美咲', '言葉も増える？', 'serious'],
  ['悠太', '磨く手間を'], ['悠太', '五年分の'],
  ['悠太', '重さだと'], ['悠太', '思いました'],
  ['美咲', '磨けなかったら', 'sad'], ['美咲', '言葉も減る？', 'sad'],
  ['悠太', '磨く日も'], ['悠太', '磨けない日も'],
  ['悠太', '手間を言葉の'], ['悠太', '量にしません'],
  ['悠太', '添える日も'], ['悠太', '添えない日も'],
  ['悠太', '言葉はそのまま'],
];
const TAIL = [
  ['美咲', 'うん、磨いても', 'smile'], ['美咲', '磨けなくても', 'smile'],
  ['美咲', '五年分、そのまま', 'smile'], ['美咲', '届けるね', 'smile'],
];
const START = 3135;

const br = g.scenes.find(x => x.id === 'b1621');
if (!br || !br.branch || br.branch.flag !== 's3' || br.branch.min !== 1 ||
    br.branch.then !== 'b1622' || br.branch.else !== 'b1629') {
  throw new Error(`b1621 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'b1628');
if (!tail || tail.name !== '美咲' || tail.text !== '届けられるよ。' || tail.jump !== 'b2294') {
  throw new Error(`b1628 mismatch: ${JSON.stringify(tail)}`);
}
function predsOf(target) {
  const r = [];
  g.scenes.forEach((n, i) => {
    if (n.jump === target) r.push(n.id);
    if (n.choice) n.choice.forEach(c => { if (c.jump === target) r.push(n.id); });
    if (n.branch && (n.branch.then === target || n.branch.else === target)) r.push(n.id);
    if (!n.jump && !n.choice && !n.branch && !n.end &&
        g.scenes[i + 1] && g.scenes[i + 1].id === target) r.push(n.id);
  });
  return r;
}
const predsBefore = predsOf('b2294').slice().sort();
if (predsBefore.join(',') !== 'b1628,b3134') {
  throw new Error(`b2294 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1622', '傘を磨いて'], ['b1626', '五年分の言葉'],
  ['b2294', 'きっと伝わります'],
  ['b2181', '提案の成果にしない'],
  ['b3134', 'そのまま聞くね'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['磨いた傘と', '手紙ですか', '磨いた分だけ', '言葉も増える', '磨く手間を', '重さだと', '磨けなかったら', '言葉も減る', '磨く日も', '磨けない日も', '量にしません', '添える日も', '添えない日も', '言葉はそのまま', '磨いても', '磨けなくても', '五年分、そのまま']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
function explore() {
  const byId = {};
  g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
  function nxts(n, flags) {
    if (n.end) return [];
    const f2 = n.set ? { ...flags, ...n.set } : flags;
    if (n.choice) return n.choice.map(c => [c.jump, { ...f2, ...(c.set || {}) }]);
    if (n.branch) return [[(f2[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, f2]];
    if (n.jump) return [[n.jump, f2]];
    const i = byId[n.id].i;
    return g.scenes[i + 1] ? [[g.scenes[i + 1].id, f2]] : [];
  }
  const seen = new Set();
  const q = [[g.scenes[0].id, {}]];
  const hits = { ['b' + START]: new Set(), b1628: new Set(), b2294: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`s3=${f.s3 || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.b1628.size === 0 || ![...before.hits.b1628].every(isTarget)) {
  throw new Error(`b1628 states before mismatch: ${[...before.hits.b1628]}`);
}
if (![...before.hits.b2294].some(isTarget) || ![...before.hits.b2294].some(s => !isTarget(s))) {
  throw new Error(`b2294 states before mismatch: ${[...before.hits.b2294]}`);
}

g.scenes.find(x => x.id === 'b1628').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '傘を磨く手間を五年分の言葉の重さにも、添えた手紙を届く量にも、磨けなかった日を言葉が減った理由にもせず、彼女が自分の言葉で「磨いても磨けなくても、五年分、そのまま届けるね」と言えるよう、磨く日も磨けない日も彼女の言葉のまま受け取るための手だった。美咲は静かに息を吐いた。', jump: 'b2294' });
const after = explore();
const startHits = after.hits['b' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`b${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.b2294].some(isTarget) || ![...after.hits.b2294].some(s => !isTarget(s))) {
  throw new Error(`b2294 merge mismatch: ${[...after.hits.b2294]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('b2294').slice().sort();
const expected = predsBefore.filter(id => id !== 'b1628').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b2294 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1628->b${START}, merge b2294; b1628 states=${[...before.hits.b1628].join(' ')}; ends=${[...after.endsReached].join(',')}`);
