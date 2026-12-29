// W2 質的改善：美咲編 b131 区間（閉店告知から店長の告白まで、
// 長地の文なしで163ノード続く最長区間）の履行欠落解消。
// 店長の「言うと、待てなくなるだろ。人はさ、答えを知ると
// 急ぐから」という五年の沈黙の理由に対し、美咲が何も受け取ら
// ないまま後段で「五年、守ってくれて」と礼を言っていた問題を
// 解消する。沈黙を俺が「守ってくれた」と結論づけて怒る機会を
// 奪うものにも、俺が代わりに怒って彼女の五年を俺の怒りの材料
// にすることにもせず、怒るかどうかも感謝するかどうかも彼女の
// ままである選び直し b3244 以降を b1019 の直後に挿入し、
// b148 へ接続する。
// 診断（2026-12-29 23:46 ラン）：残る未完了は A3b（Android
// SDK待ち）と W2 のみで、U 項目はすべて完了済みのため W2 を
// 選択。前ラン次回候補のセレナ編 e1171 区間は既に選び直し
// e2072-e2111 が入っていたため、全作品の長地の文なし区間を
// 再走査し、最長の美咲編 b131-b1825（163ノード）を対象とした。
// 区間直前の b3222-b3243 は電話で答えを急ぐか雨の日まで待つか
// の軸、区間末尾の b2333-b2364 は連絡先を聞くか待つ姿から目を
// 逸らすかの軸であるのに対し、ここでは五年の沈黙の帰属——
// 守られたか奪われたかを誰が決めるか——という軸が別である
// ことを現行テキストで確認した（新規フレーズは美咲編に未使用
// であることを機械確認）。
// 対応：b1019 の jump を b148 から新規場面へ付け替えた。
// 美咲の「五年、知らずにいたんですね。わたしの五年、知らない
// まま」へ「俺が代わりに怒りません。守られたのか、奪われたの
// か決めるの
// は美咲さんです」と選び直し、美咲は「怒るかどうかも私が決め
// るの。店長、聞きます。全部、聞いてから」と受ける。地の文で
// 結論づけにも代弁の怒りにもせず b148 へ接続した。後段 b153 の
// 礼は、この受け取りを経た彼女自身の言葉になる。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1019・b148 へ到達する状態
// 集合が一致すること、変更後に新規場面・b148 へ到達する状態
// 集合が同集合であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「言うと、待てなくなるだろ」——店長は笑わなかった。五年、黙っていた理由がそれだった。美咲さんの五年は、知らされないまま過ぎた五年でもあった。俺は「守ってくれたんですね」と言いかけて、止めた。それを言うのは、俺じゃなかった。'],
  ['美咲', '五年、知らずに'],
  ['美咲', 'いたんですね'],
  ['美咲', 'わたしの五年、'],
  ['美咲', '知らないまま'],
  ['悠太', '美咲さん、'],
  ['悠太', '俺が代わりに'],
  ['悠太', '怒りません'],
  ['悠太', '守られたのか、'],
  ['悠太', '奪われたのか'],
  ['悠太', '決めるのは'],
  ['悠太', '美咲さんです'],
  ['美咲', '……うん'],
  ['美咲', '怒るかどうかも'],
  ['美咲', '私が、'],
  ['美咲', '決めるの'],
  ['美咲', '店長、聞きます'],
  ['美咲', '全部、聞いてから'],
];
const START = 3244;

const n1019 = g.scenes.find(x => x.id === 'b1019');
if (!n1019 || n1019.name !== '店長' || !(n1019.text || '').includes('と急ぐから') || n1019.jump !== 'b148') {
  throw new Error(`b1019 mismatch: ${JSON.stringify(n1019)}`);
}
const checks = [
  ['b147', '言うと、待て'],
  ['b148', '口癖'],
  ['b153', '……店長。'],
  ['b344', '五年、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['代わりに怒', '結論づけ', '怒るかどうか', 'わたしの五年', '知らないまま', '全部、聞いてから', '守られたのか']) {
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
  const hits = { ['b' + START]: new Set(), b1019: new Set(), b148: new Set() };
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
if (!sameSet(before.hits.b1019, before.hits.b148) || before.hits.b1019.size === 0) {
  throw new Error(`b1019/b148 states before mismatch: ${[...before.hits.b1019]} vs ${[...before.hits.b148]}`);
}

n1019.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '店長の五年の沈黙を、俺が「守ってくれた」と結論づけて美咲さんが怒る機会を奪うものにも、俺が代わりに怒って彼女の五年を俺の怒りの材料にすることにもせず、怒るかどうかも感謝するかどうかも彼女のままであるための手だった。店長は、まだ口癖を言わなかった。', jump: 'b148' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b1019)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b148, before.hits.b148)) {
  throw new Error(`b148 merge mismatch: ${[...after.hits.b148]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b1019->b${START}, merge b148; states=${before.hits.b1019.size} ${[...before.hits.b1019].join(' ')}; ends=${ends.join(',')}`);
