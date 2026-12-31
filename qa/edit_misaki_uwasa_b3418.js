// W2 質的改善：美咲編 b160 区間（長地の文なし70ノード）の履行欠落解消。
// 藤井は紳士について「仕事じゃないね。目当ての医者がいるんだとか、
// 本人の口から。治療だよ」と言うが、そのまま悠太の独白へ進む。
// 藤井の情報は半分噂で残り半分は本当であり、噂の半分を確定した話として
// 美咲の決断を急がせれば彼女の五年は噂に背中を押されることになり、
// 噂だからと聞かなかったことにすれば聞いたこと自体が無かったことに
// なる。どちらにもせず、聞いた範囲は聞いた範囲のまま本人の言葉を待つ
// 選び直し b3418 以降を b621 の直後に挿入し、b167 へ接続する。
// 診断（2026-12-31 11:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長の美咲編 b160 区間（70ノード、
// b2533 の長地の文から b3387 の長地の文まで）を現行テキストで確認した。
// 区間直前の b2533 は待つことを彼女の選択として残す軸、区間末尾の
// b3387 以降は月末という日付に全部を終わらせることにもしない軸である
// のに対し、ここでは藤井の情報の受け取り方——噂を確定として決断を
// 急がせるのか、噂だからと聞かなかったことにするのか——という軸が
// 別であることを確認した（新規フレーズ「噂は噂」「聞いた範囲」
// 「本人の言葉」「決断を急が」は美咲編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b621・b167 へ到達する状態集合が
// 一致すること、変更後に新規場面・b167 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「仕事じゃないね。目当ての医者がいるんだとか、本人の口から。治療だよ」——藤井さんの情報は、いつも半分噂で、残り半分は本当だ。噂の半分を確定した話として美咲さんの決断を急がせれば、彼女の五年は噂に背中を押されることになる。噂だからと聞かなかったことにすれば、聞いたこと自体が無かったことになる。美咲さんは、藤井さんを見た。'],
  ['美咲', '治療……'],
  ['美咲', 'ですか'],
  ['藤井', '聞いたのは'],
  ['藤井', 'そこまで'],
  ['悠太', '噂は噂で、'],
  ['悠太', '聞いた分は'],
  ['悠太', '聞いた分です'],
  ['美咲', 'うん'],
  ['美咲', '本人の言葉を、'],
  ['美咲', '待ちます'],
];
const START = 3418;

const anchor = g.scenes.find(x => x.id === 'b621');
if (!anchor || anchor.name !== '藤井' || anchor.text !== '治療だよ' || anchor.jump !== 'b167') {
  throw new Error(`b621 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b961', '半分噂で'],
  ['b167', '（治療……。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['噂は噂', '聞いた範囲', '本人の言葉', '決断を急が', '聞いた分は']) {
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
  const hits = { ['b' + START]: new Set(), b621: new Set(), b167: new Set() };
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
if (!sameSet(before.hits.b621, before.hits.b167) || before.hits.b621.size === 0) {
  throw new Error(`b621/b167 states before mismatch: ${[...before.hits.b621]} vs ${[...before.hits.b167]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '噂を確定した話として彼女の決断を急がせることにも、噂だからと聞かなかったことにすることにもせず、聞いた範囲は聞いた範囲のまま、本人の言葉を待つための一息だった。藤井さんは、頷いた。', jump: 'b167' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b621)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b167, before.hits.b167)) {
  throw new Error(`b167 merge mismatch: ${[...after.hits.b167]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b621->b${START}, merge b167; states=${before.hits.b621.size} ${[...before.hits.b621].join(' ')}; ends=${ends.join(',')}`);
