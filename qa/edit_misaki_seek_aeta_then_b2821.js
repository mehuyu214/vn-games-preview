// W2 質的改善：美咲編 b1703 seek then 経路（seek>=1、NORMAL側）の
// 「連絡先を、聞いたよね。店長も、知らなかった。待って、会えたのに。
// 言葉は、出なかった」への履行欠落解消。
// 聞いて知らなくて待って会えたのに言葉が出なかったことを、
// 聞いたことの無駄にも、会えたことの失敗にも、
// 出なかった夜を閉じる理由にもせず、
// 会えたまま・出なかったまま、彼女の言葉である選び直し
// b2821 以降をこの経路だけに挿入し、b256 へ接続。
// 診断（2026-12-26 01:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。前ランの次回候補
// 美咲 b1703／b1739 の seek 両経路を照合した。b1739（GOOD側）は直前
// b2085-b2111 が「今につながる正解にせず」軸を既に扱うため対象外とし、
// b1703 then 経路は回収台詞 b1704-b1711 から合流点 b256 へ直行し、
// 「待って、会えたのに。言葉は、出なかった」自体への現在場面の受け取りが
// 無いことを現行テキストで確認した。分岐直前の b2031-b2057 は店長の言葉を
// 会える約束にしない軸、合流後の b1972 以降は待つ時間を励ましにしない軸で、
// ここでは会えたことの帰属——聞いて待って会えたことは出なかったことの
// 失敗ではなく、会えたまま出なかったのも彼女である——という軸が別である
// ことを確認して対象にした（「会えたまま」「聞いたまま」「知らなかったまま」
// は美咲編に未使用）。
// 対応：b1711 の jump を b256 から新規場面へ付け替え、この経路だけに
// 挿入した（b1703 の branch 自体は不変。else 経路は b1719 から従来どおり
// 合流）。新規場面では悠太が「聞いて待って会えたのに、出なかったと言いたい
// です」と受け取り直し、美咲が「会えたのを失敗にしないで」と小さく衝突する。
// 悠太は聞いたことを無駄だったことにすれば出なかった夜を閉じられる気がした
// 逃げを認め、美咲の「聞いたのも私。会えたのも私。出なかったのも私だよ」へ
// 「会えたままにします。出なかったのも、あなたのままです」と選び直す。
// 美咲は「じゃあ、会えたまま、出なかったまま、ここにいるね」と受ける。
// 地の文で聞いたことを無駄にも会えたことを失敗にも閉じる理由にもせず
// b256 へ接続した。合流直後の店長の口癖は、会えたまま・出なかったままの
// 続きとして地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1711 へ到達する状態が seek>=1 のみ・
// b256 へ到達する状態が両型であること、変更後に新規場面へ到達する状態が
// 同条件のみ・b256 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「連絡先を、聞いたよね。店長も、知らなかった。待って、会えたのに。言葉は、出なかった」——美咲さんはそう言った。でも聞いて待って会えたことは、出なかったことの失敗ではなかった。'],
  ['悠太', '聞いて待って'],
  ['悠太', '会えたのに、'],
  ['悠太', '出なかったと'],
  ['悠太', '言いたいです'],
  ['美咲', '会えたのを', 'sad'],
  ['美咲', '失敗に', 'sad'],
  ['美咲', 'しないで', 'sad'],
  ['悠太', '聞いたことを'],
  ['悠太', '無駄だったと'],
  ['悠太', '思えれば'],
  ['悠太', '出なかった夜も'],
  ['悠太', '閉じられる'],
  ['悠太', '気がしました'],
  ['美咲', '聞いたのも私', 'serious'],
  ['美咲', '会えたのも私', 'serious'],
  ['美咲', '出なかったのも', 'serious'],
  ['美咲', '私だよ', 'serious'],
  ['悠太', '会えたままに'],
  ['悠太', 'します。出な'],
  ['悠太', 'かったのも、'],
  ['悠太', 'あなたのままです'],
];
const TAIL = [
  ['美咲', 'じゃあ、会えた', 'sad'],
  ['美咲', 'まま、出なかった', 'sad'],
  ['美咲', 'まま、ここに', 'sad'],
  ['美咲', 'いるね', 'sad'],
];
const START = 2821;

const brNode = g.scenes.find(x => x.id === 'b1703');
if (!brNode || brNode.branch.flag !== 'seek' || brNode.branch.min !== 1 ||
    brNode.branch.then !== 'b1704' || brNode.branch.else !== 'b1712') {
  throw new Error(`b1703 branch mismatch: ${JSON.stringify(brNode)}`);
}
const tail = g.scenes.find(x => x.id === 'b1711');
if (!tail || tail.name !== '美咲' || tail.text !== '出なかった。' || tail.jump !== 'b256') {
  throw new Error(`b1711 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('b256').slice().sort();
if (predsBefore.join(',') !== 'b1711,b1719') {
  throw new Error(`b256 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1704', '連絡先を'],
  ['b1707', '知らなかった'],
  ['b1709', '会えたのに'],
  ['b256', '店長の口癖'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['会えたまま', '聞いたまま', '知らなかったまま']) {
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
  const hits = { ['b' + START]: new Set(), b1711: new Set(), b256: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`seek=${f.seek || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const sought = s => +s.split('=')[1] >= 1;
const before = explore();
if (before.hits.b1711.size === 0 || ![...before.hits.b1711].every(sought)) {
  throw new Error(`b1711 states before mismatch: ${[...before.hits.b1711]}`);
}
if (![...before.hits.b256].some(sought) || ![...before.hits.b256].some(s => !sought(s))) {
  throw new Error(`b256 states before mismatch: ${[...before.hits.b256]}`);
}

g.scenes.find(x => x.id === 'b1711').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '連絡先を聞いて店長も知らなくて待って会えたのに言葉が出なかったことを、聞いたことの無駄にも、会えたことの失敗にも、出なかった夜を閉じる理由にもせず、彼女が自分の言葉で「じゃあ、会えたまま、出なかったまま、ここにいるね」と言えるよう、聞いたことは聞いたまま、会えたことは会えたまま、出なかったことも彼女のままにするための手だった。美咲さんは傘を抱えたまま、入口の方を見た。', jump: 'b256' });
const after = explore();
const startHits = after.hits['b' + START];
if (startHits.size === 0 || ![...startHits].every(sought)) {
  throw new Error(`b${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.b256].some(sought) || ![...after.hits.b256].some(s => !sought(s))) {
  throw new Error(`b256 merge mismatch: ${[...after.hits.b256]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('b256').slice().sort();
const expected = predsBefore.filter(id => id !== 'b1711').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b256 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1711->b${START}, merge b256; ends=${[...after.endsReached].join(',')}`);
