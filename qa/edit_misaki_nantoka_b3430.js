// W2 質的改善：美咲編 b136 区間（長地の文なし65ノード）の履行欠落解消。
// 店長は落とし物の処分を前に「まあ、なんとかなるっしょ。……なんとか、
// しないとね。おれの代で終わらせない」と言うが、そのまま美咲の
// 「……店長。台帳の備考、知ってますか」へ進む。「なんとか」を保証
// として受け取れば、美咲は安心して傘の行方を店長に委ねてしまう。
// 根拠のない慰めとして切り捨てれば、店長が初めて口にした覚悟まで
// 無かったことになる。どちらにもせず、約束ではない店長の「やる」を
// 店長のまま聞く選び直し b3430 以降を b1264 の直後に挿入し、
// b140 へ接続する。
// 診断（2026-12-31 13:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長の美咲編 b136 区間（65ノード、
// b3341 の長地の文から b3244 の長地の文まで）を現行テキストで確認した。
// 区間直前の b3333-b3341 は店長の代わりに答えず聞く声を彼女のままに
// する軸、区間末尾の b3244 以降は五年の沈黙を守られた／奪われたの
// どちらとも決めず怒るかどうかを彼女のままにする軸であるのに対し、
// ここでは店長の「なんとか」の受け取り方——保証として委ねるのか、
// 根拠のない慰めとして切り捨てるのか——という軸が別であることを
// 確認した（新規フレーズ「約束じゃ」「なんとかは」「委ねて」
// 「安心して」は美咲編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1264・b140 へ到達する状態集合が
// 一致すること、変更後に新規場面・b140 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「まあ、なんとかなるっしょ。……なんとか、しないとね。おれの代で終わらせない」——店長は笑って言った。なんとかは保証ではない。保証として受け取れば、美咲さんは安心して傘の行方を店長に委ねてしまう。根拠のない慰めとして切り捨てれば、店長が初めて口にした覚悟まで無かったことになる。美咲さんが、聞いた。'],
  ['美咲', 'なんとか、って'],
  ['美咲', '約束ですか'],
  ['店長', '約束じゃ'],
  ['店長', 'ないよ'],
  ['店長', 'でも、やる'],
  ['美咲', '……じゃあ'],
  ['美咲', '約束じゃなくて'],
  ['美咲', '店長の、やる、で'],
  ['美咲', '聞きます'],
  ['店長', 'ああ。それで'],
  ['店長', '聞いてくれ'],
];
const START = 3430;

const anchor = g.scenes.find(x => x.id === 'b1264');
if (!anchor || anchor.name !== '店長' || anchor.text !== '終わらせない' || anchor.jump !== 'b140') {
  throw new Error(`b1264 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b710', '処分される'],
  ['b140', '……店長。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['約束じゃ', 'なんとかは', '委ねて', '安心して']) {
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
  const hits = { ['b' + START]: new Set(), b1264: new Set(), b140: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(JSON.stringify(f));
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
const sameSet = (a, b) => a.size === b.size && [...a].every(x => b.has(x));
if (!sameSet(before.hits.b1264, before.hits.b140) || before.hits.b1264.size === 0) {
  throw new Error(`b1264/b140 states before mismatch: ${[...before.hits.b1264]} vs ${[...before.hits.b140]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: 'なんとかを保証として安心して委ねることにも、根拠のない慰めとして切り捨てることにもせず、約束ではない店長の「やる」は店長のまま、聞くかどうかは美咲さんのままであるための一息だった。美咲さんは、店長を見た。', jump: 'b140' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b1264)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b140, before.hits.b140)) {
  throw new Error(`b140 merge mismatch: ${[...after.hits.b140]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b1264->b${START}, merge b140; states=${before.hits.b1264.size} ${[...before.hits.b1264].join(' ')}; ends=${ends.join(',')}`);
