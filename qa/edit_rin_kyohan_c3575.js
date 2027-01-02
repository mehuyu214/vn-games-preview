// W2 質的改善：凛編 c115 区間（長地の文なし25ノード）の履行欠落解消。
// 凛の「じゃあ共犯、確定ね、悠太。もう逃げられないわよ」へ悠太は
// 「記録係は俺に任せてください」と受け、内心で「帰らなくて正解だった。
// それだけは確かだ、うん、間違いない」と結んだまま、午前0時の地の文
// （c120）へ直行していた。そのままでは共犯が逃げられない約束として、
// 帰らなかったことが正解の証明として閉じてしまう。共犯を逃げられない
// 約束にも、帰らなかったことを正解の証明にもせず、今夜手を貸すのは
// 今夜の自分の選択であるまま置く選び直し c3575 以降を c673 の直後に
// 挿入し、c120 へ接続する。
// 診断（2027-01-02 16:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。長地の文（地の文
// 40字以上）なし区間を経路ベースで再走査し、末尾・直後に挿入済み選び
// 直しがある処理済み区間と告白・ED直前・H等の山場区間を除いた25ノードの
// 凛編 c115 区間を現行テキストで確認した。区間直前の c113・c114 は
// 研究室へ戻るまでの地の文、区間直後の c120 以降は再実験の進捗と
// 数値の再現であるのに対し、ここでは「共犯確定」「もう逃げられない」
// 「帰らなくて正解だった」の受け取り方——逃げられない約束にするのか、
// 正解の証明にするのか——という軸が別であることを確認した（新規
// フレーズ「逃げられない約束」「正解にもしません」「今夜の選択」
// 「手を貸すのは」は凛編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c673 到達状態が c120 到達状態の
// 部分集合であること（join=1 経路は c115 区間を通らず c120 へ合流）、
// 変更後に新規場面到達状態が c673 と同集合で
// c120 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「じゃあ共犯、確定ね、悠太。もう逃げられないわよ」——凛さんは笑ってそう言った。俺は記録係を引き受け、内心では「帰らなくて正解だった」と結んでいた。だがその結び方では、共犯は逃げられない約束に、帰らなかったことは正解の証明になってしまう気がした。'],
  ['悠太', '共犯確定ですね'],
  ['悠太', '逃げられませんね'],
  ['凛', '逃げられない約束に'],
  ['凛', 'する気？'],
  ['悠太', '……しません'],
  ['悠太', '帰らなかったのを'],
  ['悠太', '正解にもしません'],
  ['凛', 'じゃあ何なの'],
  ['悠太', '今夜の選択です'],
  ['悠太', '手を貸すのは'],
  ['悠太', '今夜の俺です'],
  ['凛', '……いいわ'],
  ['凛', '記録、頼むわね'],
  ['悠太', 'はい。任せて'],
  ['悠太', 'ください'],
];
const START = 3575;

const anchor = g.scenes.find(x => x.id === 'c673');
if (!anchor || anchor.name !== '悠太' || anchor.text !== 'うん、間違いない）' || anchor.jump !== 'c120') {
  throw new Error(`c673 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['c364', 'じゃあ共犯、'],
  ['c1049', 'られないわよ。'],
  ['c365', '記録係は俺に任せて'],
  ['c120', '午前0時を回った'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
for (const ph of ['逃げられない約束', '正解にもしません', '今夜の選択', '手を貸すのは']) {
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
  const hits = { ['c' + START]: new Set(), c673: new Set(), c120: new Set() };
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
if (before.hits.c673.size === 0 || ![...before.hits.c673].every(x => before.hits.c120.has(x))) {
  throw new Error(`c673/c120 states before mismatch: ${[...before.hits.c673]} vs ${[...before.hits.c120]}`);
}

anchor.jump = 'c' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '共犯を逃げられない約束にも、帰らなかったことを正解の証明にもせず、今夜手を貸すのは今夜の自分の選択であるまま置く言い直しだった。凛さんは小さく息を吐き、画面へ向き直った。', jump: 'c120' });
const after = explore();
if (!sameSet(after.hits['c' + START], before.hits.c673)) {
  throw new Error(`c${START} states mismatch: ${[...after.hits['c' + START]]}`);
}
if (!sameSet(after.hits.c120, before.hits.c120)) {
  throw new Error(`c120 merge mismatch: ${[...after.hits.c120]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${LINES.length + 1} nodes), c673->c${START}, merge c120; states=${before.hits.c673.size}; ends=${ends.join(',')}`);
