// W2 質的改善：美咲編 b72 区間（長地の文なし93ノード）の履行欠落解消。
// 美咲は五年前の話で「お礼も言えなかったの。気づいたら、もう雨の
// 中だった。走って行っちゃって」と言うが、言えなかったお礼への
// 受け取りが無かった。言えなかったお礼を借りにして五年を返済の
// 時間にすることにも、走って行った人を逃げたと決めて待つことを
// 追うことにすることにもせず、そのまま聞く選び直し b3320 以降を
// b404 の直後に挿入し、b88 へ接続する。
// 診断（2026-12-30 20:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文なし区間を
// 経路ベースで再走査し、最長の美咲編 b72-b3300 区間（93ノード）を
// 現行テキストで確認した。区間末尾の b3300-b3307 は五年を「それだけ」と
// 小さくしない軸、後段 b3276-b3288 は期待したことを馬鹿にしない軸で
// あるのに対し、ここでは言えなかったお礼の帰属——借りになるのか、
// 走って行った人は逃げたことになるのか——という軸が別であることを
// 確認した（新規フレーズ「借り」「言えなかったお礼」「走って行った人」
// 「逃げたと」「返済の時間」は美咲編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b404・b88 へ到達する状態集合が
// 一致すること、変更後に新規場面・b88 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「お礼も言えなかったの。気づいたら、もう雨の中だった。走って行っちゃって」——美咲さんはそう言った。言えなかったお礼を借りにすれば、五年は返済の時間になる。走って行った人を逃げたと決めれば、待つことは追うことになる。どちらも、彼女の五年ではない。俺は、静かに首を振った。'],
  ['悠太', 'お礼は、'],
  ['悠太', '借りじゃありません'],
  ['美咲', '言えなかった'],
  ['美咲', 'のに？'],
  ['悠太', 'そのまま、'],
  ['悠太', '聞きます'],
  ['美咲', '走って行った'],
  ['美咲', '人も？'],
  ['悠太', '逃げたとは、'],
  ['悠太', '言いません'],
  ['美咲', '……うん'],
];
const START = 3320;

const anchor = g.scenes.find(x => x.id === 'b404');
if (!anchor || anchor.name !== '美咲' || !(anchor.text || '').includes('走って行っちゃって') || anchor.jump !== 'b88') {
  throw new Error(`b404 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b87', 'お礼も言え'],
  ['b1239', 'なかったの。'],
  ['b88', '傘はこの店に'],
  ['b89', 'うん。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['借り', '言えなかったお礼', '走って行った人', '逃げたと', '返済の時間', '追うことになる']) {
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
  const hits = { ['b' + START]: new Set(), b404: new Set(), b88: new Set() };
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
if (!sameSet(before.hits.b404, before.hits.b88) || before.hits.b404.size === 0) {
  throw new Error(`b404/b88 states before mismatch: ${[...before.hits.b404]} vs ${[...before.hits.b88]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '言えなかったお礼を借りにもせず、走って行った人を逃げたとも決めず、そのまま聞くための首振りだった。美咲さんは、傘の方を見た。', jump: 'b88' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b404)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b88, before.hits.b88)) {
  throw new Error(`b88 merge mismatch: ${[...after.hits.b88]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b404->b${START}, merge b88; states=${before.hits.b404.size} ${[...before.hits.b404].join(' ')}; ends=${ends.join(',')}`);
