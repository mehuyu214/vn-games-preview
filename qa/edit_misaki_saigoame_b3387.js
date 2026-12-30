// W2 質的改善：美咲編 b160 区間（長地の文なし70ノード）の履行欠落解消。
// 藤井の情報で相沢が月末に海外へ治療に行くと知り、天気予報では月末に
// 一回だけ大きな雨。美咲は「最後の雨……。その日に、全部終わるんですね。
// 返せても、返せなくても」と言い切るが、誰も受けないまま閉店後の
// バックヤードへ場面が転換する。月末という日付に「全部終わる」と
// 決めさせて五年をその日で閉じるものにすることにも、終わらないと
// 言って彼の事情と彼女の覚悟を軽くすることにもせず、終わるのは
// 雨待ちのまま、五年は彼女のままにする選び直し b3387 以降を
// b1286 の直後に挿入し、b172 へ接続する。
// 診断（2026-12-31 05:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長級の美咲編 b160 区間（70ノード、
// b160 から b1286 まで）を現行テキストで確認した。区間直前の
// b2515-b2533 は待つことを「しかない」の残りにしない軸、区間内は
// 藤井の情報の開示であるのに対し、ここでは月末という日付が全部の
// 終わりを決めるのかという軸が別であることを確認した（新規フレーズ
// 「終わる日じゃ」「全部は終わ」「日付で」「終わるのは」は美咲編に
// 未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1286・b172 へ到達する状態集合が
// 一致すること、変更後に新規場面・b172 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「返せても、返せなくても」——美咲さんはそう言い切った。だが月末という日付に「全部終わる」と決めさせれば、五年間はその日で閉じるものになる。逆に終わらないと言えば、治療で海外へ行く彼の事情も、彼女の覚悟も軽くなる。店長は、天気予報の画面を閉じた。'],
  ['美咲', '全部、終わる'],
  ['美咲', '日なんですね'],
  ['悠太', '終わるのは'],
  ['悠太', '雨待ちです'],
  ['美咲', '五年は'],
  ['悠太', '日付では'],
  ['悠太', '決めません'],
  ['美咲', '返せなくても'],
  ['悠太', '返せなくても'],
  ['悠太', '終わりじゃ'],
  ['悠太', 'ありません'],
  ['美咲', '……うん'],
  ['美咲', 'その日まで'],
  ['美咲', '待つのは私'],
];
const START = 3387;

const anchor = g.scenes.find(x => x.id === 'b1286');
if (!anchor || anchor.name !== '美咲' || anchor.text !== '返せなくても' || anchor.jump !== 'b172') {
  throw new Error(`b1286 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b964', '全部終わる'],
  ['b172', '閉店後のバックヤード'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['終わる日じゃ', '全部は終わ', '日付で', '終わるのは']) {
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
  const hits = { ['b' + START]: new Set(), b1286: new Set(), b172: new Set() };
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
if (!sameSet(before.hits.b1286, before.hits.b172) || before.hits.b1286.size === 0) {
  throw new Error(`b1286/b172 states before mismatch: ${[...before.hits.b1286]} vs ${[...before.hits.b172]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '月末という日付に全部を終わらせることにも、終わらないと言って彼の事情と彼女の覚悟を軽くすることにもせず、終わるのは雨待ちのまま、五年は彼女のままであるための頷きだった。美咲さんは、傘に目を落とした。', jump: 'b172' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b1286)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b172, before.hits.b172)) {
  throw new Error(`b172 merge mismatch: ${[...after.hits.b172]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b1286->b${START}, merge b172; states=${before.hits.b1286.size} ${[...before.hits.b1286].join(' ')}; ends=${ends.join(',')}`);
