// W2 質的改善：桜編 a290 区間（長地の文なし15ノード）の履行欠落解消。
// 「来年も桜、撮ろうね」と指切りをし、「わたしたち、いい友達だよね」
// 「、また明日ね」と閉じたまま帰り道の横断歩道（a842）へ直行していた。
// そのままでは指切りが来年も撮れる証明として来年の二人を縛るか、
// 「いい友達」が嘘として裁かれるかで閉じてしまう。
// 指切りを来年撮れる証明にも、「いい友達」を嘘にもせず、約束は約束した
// 日のまま、友達は友達のまま置く選び直し a2958 以降を a581 の直後に
// 挿入し、a842 へ接続する。
// 診断（2027-01-03 00:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。長地の文（地の文
// 40字以上）なし区間を経路ベースで再走査し、末尾・直後に挿入済み選び
// 直しがある処理済み区間と告白・ED直前・H等の山場区間を除いて現行
// テキストで確認した15ノードの桜編 a290 区間を対象にした。区間直後の
// a842 以降は横断歩道と「待つ時間も写真の一部」の軸（a1879 以降が既に
// 扱う）であるのに対し、ここでは指切りと「いい友達」の受け取り方——
// 来年の証明にするのか、嘘の証拠にするのか——という軸が別であることを
// 確認した（新規フレーズ「いい友達のまま」「友達は友達」「約束した日」
// 「来年の二人」「撮れる証明」は桜編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a581 到達状態が a842 到達状態の
// 部分集合であること、変更後に新規場面到達状態が a581 と同集合で
// a842 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「いい友達だよね」——さくらはそう言った。指切りを来年も撮れる証明にすれば、約束は来年の二人を縛るものになる。かといって「いい友達」を嘘として裁けば、今日の彼女の言葉を俺の気持ちで上書きすることになる。どちらでもない置き方が要る。俺は歩きながら言った。'],
  ['悠太', 'さくら、さっきの'],
  ['悠太', 'いい友達、だけど'],
  ['さくら', '……うん'],
  ['悠太', '嘘には、しないよ'],
  ['さくら', '嘘じゃ、ないよ'],
  ['悠太', '指切りも、来年'],
  ['悠太', '撮れる証明には'],
  ['悠太', 'しない'],
  ['さくら', 'じゃあ、約束は？'],
  ['悠太', '来年撮るかは'],
  ['悠太', '来年の二人が'],
  ['悠太', '決める。今日は'],
  ['悠太', '約束した日として'],
  ['悠太', '置くよ'],
  ['さくら', '……いい友達の'],
  ['さくら', 'まま、だね'],
  ['悠太', 'ああ。そのまま'],
  ['悠太', 'また明日'],
];
const START = 2958;

const anchor = g.scenes.find(x => x.id === 'a581');
if (!anchor || anchor.name !== 'さくら' || anchor.text !== '、また明日ね' || anchor.jump !== 'a842') {
  throw new Error(`a581 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['a528', '来年も桜、撮ろうね'],
  ['a637', '指切り、しよ'],
  ['a638', 'いい友達だよね'],
  ['a842', '帰り道、駅前の横断歩道'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
for (const ph of ['いい友達のまま', '友達は友達', '約束した日', '来年の二人', '撮れる証明']) {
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
  const hits = { ['a' + START]: new Set(), a581: new Set(), a842: new Set() };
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
if (before.hits.a581.size === 0 || ![...before.hits.a581].every(x => before.hits.a842.has(x))) {
  throw new Error(`a581/a842 states before mismatch: ${[...before.hits.a581]} vs ${[...before.hits.a842]}`);
}

anchor.jump = 'a' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '指切りを来年撮れる証明にも、「いい友達」を嘘にもせず、約束は約束した日のまま、友達は友達のまま置く言い直しだった。さくらは、小さく笑った。', jump: 'a842' });
const after = explore();
if (!sameSet(after.hits['a' + START], before.hits.a581)) {
  throw new Error(`a${START} states mismatch: ${[...after.hits['a' + START]]}`);
}
if (!sameSet(after.hits.a842, before.hits.a842)) {
  throw new Error(`a842 merge mismatch: ${[...after.hits.a842]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${LINES.length + 1} nodes), a581->a${START}, merge a842; states=${before.hits.a581.size}; ends=${ends.join(',')}`);
