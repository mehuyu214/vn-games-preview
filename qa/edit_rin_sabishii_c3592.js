// W2 質的改善：凛編 c54 区間（長地の文なし18ノード）の履行欠落解消。
// 今夜は帰ると言った悠太へ凛は「正解よ。近づかないのが一番安全」と
// 言いながら寂しそうな顔をし、「気のせいよ。データの見すぎで、目が
// 疲れているだけ、ほんとに」と閉じたまま帰り際の地の文（c58）へ
// 直行していた。そのままでは寂しそうな顔が帰らない理由として使われるか、
// 「気のせい」が嘘の証拠として裁かれるかで閉じてしまう。
// 寂しさを帰らない理由にも、「気のせい」を嘘の証拠にもせず、帰る約束は
// 帰るまま、顔は顔のまま置く選び直し c3592 以降を c778 の直後に挿入し、
// c58 へ接続する。
// 診断（2027-01-02 22:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。長地の文（地の文
// 40字以上）なし区間を経路ベースで再走査し、末尾・直後に挿入済み選び
// 直しがある処理済み区間と告白・手紙開封・ED直前・H等の山場区間を除いて
// 現行テキストで確認した18ノードの凛編 c54 区間を対象にした（c150 区間は
// 直前の c3355／c3381 が「一緒に書く」軸を既に扱うため除外）。区間直後の
// c58 以降は教授の走り書きへの気づきであるのに対し、ここでは
// 「寂しそうな顔」と「気のせいよ」の受け取り方——帰らない理由にするのか、
// 嘘の証拠にするのか——という軸が別であることを確認した
// （新規フレーズ「帰らない理由」「顔は顔」「寂しさは寂しさ」は凛編に
// 未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c778 到達状態が c58 到達状態の
// 部分集合であること、変更後に新規場面到達状態が c778 と同集合で
// c58 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「気のせいよ。データの見すぎで、目が疲れているだけ、ほんとに」——凛さんはそう言った。寂しそうな顔を帰らない理由にすれば、彼女の「正解よ」を俺の都合で覆すことになる。かといって「気のせい」を嘘の証拠として裁けば、彼女が閉じた言葉を無理に開くことになる。どちらでもない置き方が要る。俺は鞄を持ったまま言った。'],
  ['悠太', '分かりました。'],
  ['悠太', '今夜は帰ります'],
  ['凛', '……ええ'],
  ['悠太', 'でも、寂しそう'],
  ['悠太', 'だったことは、'],
  ['悠太', '気のせいに'],
  ['悠太', 'しません'],
  ['凛', '帰らない理由に'],
  ['凛', 'する気？'],
  ['悠太', 'しません。帰る'],
  ['悠太', '約束は帰るまま'],
  ['悠太', 'です'],
  ['凛', '……勝手に'],
  ['凛', 'しなさい'],
  ['悠太', 'はい。明日、'],
  ['悠太', '来ます'],
];
const START = 3592;

const anchor = g.scenes.find(x => x.id === 'c778');
if (!anchor || anchor.name !== '凛' || anchor.text !== 'だけ、ほんとに。' || anchor.jump !== 'c58') {
  throw new Error(`c778 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['c54', '今夜は帰ります。'],
  ['c748', '寂しそうな'],
  ['c57', '気のせいよ。'],
  ['c58', '帰り際、俺は生データの束をめくった'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
for (const ph of ['帰らない理由', '顔は顔', '寂しさは寂しさ']) {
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
  const hits = { ['c' + START]: new Set(), c778: new Set(), c58: new Set() };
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
if (before.hits.c778.size === 0 || ![...before.hits.c778].every(x => before.hits.c58.has(x))) {
  throw new Error(`c778/c58 states before mismatch: ${[...before.hits.c778]} vs ${[...before.hits.c58]}`);
}

anchor.jump = 'c' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '寂しさを帰らない理由にも、「気のせい」を嘘の証拠にもせず、帰る約束は帰るまま、寂しさは寂しさのまま、顔は顔のまま置く言い直しだった。凛さんは、もう何も言わなかった。', jump: 'c58' });
const after = explore();
if (!sameSet(after.hits['c' + START], before.hits.c778)) {
  throw new Error(`c${START} states mismatch: ${[...after.hits['c' + START]]}`);
}
if (!sameSet(after.hits.c58, before.hits.c58)) {
  throw new Error(`c58 merge mismatch: ${[...after.hits.c58]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${LINES.length + 1} nodes), c778->c${START}, merge c58; states=${before.hits.c778.size}; ends=${ends.join(',')}`);
