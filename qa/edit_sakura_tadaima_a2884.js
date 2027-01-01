// W2 質的改善：桜編 a14 区間（長地の文なし43ノード）の履行欠落解消。
// 写真館へ戻った悠太は、さくらに「客じゃなくて、悠太」と紹介され、
// ミキには「夏の男」と呼ばれる。そのままでは客として迎えられて
// コーヒーを飲んで帰るか、「夏の男」のまま五年前の夏へ戻るかの
// 二択になる。どちらにもせず、帰ってきた者として自分で「ただいま」
// と名乗る選び直し a2884 以降を a692 の直後に挿入し、a32 へ接続する。
// 直後の a32 で藤堂が来店し、店の空気が下がる場面の前に、悠太が
// この店へ帰ってきた者であることを置く伏線になる。
// 診断（2027-01-01 16:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、末尾が挿入済み選び直しの処理済み
// 区間（優奈編 d71・d182・d143・d87・d03、美咲編 b213、凛編 c33・c175・
// c185、桜編 a66・a85・a148 等）を除く最長43ノードの桜編 a14 区間を
// 現行テキストで確認した。区間直前の a816-a827 は信号で待つ時間の軸、
// 区間直後の a32 以降は藤堂の来店であるのに対し、ここでは「客じゃ
// なくて、悠太」「夏の男」という名乗りの受け取り方——客として
// 迎えられるのか、五年前の「夏の男」のままなのか——という軸が別で
// あることを確認した（新規フレーズ「ただいま、です」「名乗るため」
// 「帰ってきた者」は桜編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a692・a32 へ到達する状態集合が
// 一致すること、変更後に新規場面・a32 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「客じゃなくて、悠太」——さくらはそう紹介した。客として迎えられれば、名物のコーヒーを飲んで帰るだけだ。「夏の男」のままなら、五年前の夏に置いていかれる。どちらでもない名乗りが要る。俺は、カップを置いて言った。'],
  ['悠太', 'ただいま、です'],
  ['さくら', '……え？'],
  ['悠太', '客では、ないので'],
  ['ミキ', 'おお、先輩'],
  ['さくら', 'うん、ただいま'],
];
const START = 2884;

const anchor = g.scenes.find(x => x.id === 'a692');
if (!anchor || anchor.name !== 'さくら' || anchor.text !== '……半分ね' || anchor.jump !== 'a32') {
  throw new Error(`a692 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['a415', '客じゃなくて、悠太'],
  ['a586', '夏の男って'],
  ['a32', '入口のベルが鳴った'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
for (const ph of ['ただいま、です', '名乗るため', '帰ってきた者']) {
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
  const hits = { ['a' + START]: new Set(), a692: new Set(), a32: new Set() };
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
if (!sameSet(before.hits.a692, before.hits.a32) || before.hits.a692.size === 0) {
  throw new Error(`a692/a32 states before mismatch: ${[...before.hits.a692]} vs ${[...before.hits.a32]}`);
}

anchor.jump = 'a' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '客として迎えられることにも、「夏の男」のまま五年前へ戻ることにもせず、帰ってきた者として名乗るための言い直しだった。さくらは、笑った。', jump: 'a32' });
const after = explore();
if (!sameSet(after.hits['a' + START], before.hits.a692)) {
  throw new Error(`a${START} states mismatch: ${[...after.hits['a' + START]]}`);
}
if (!sameSet(after.hits.a32, before.hits.a32)) {
  throw new Error(`a32 merge mismatch: ${[...after.hits.a32]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${LINES.length + 1} nodes), a692->a${START}, merge a32; states=${before.hits.a692.size}; ends=${ends.join(',')}`);
