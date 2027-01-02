// W2 質的改善：凛編 c82 区間（長地の文なし31ノード）の履行欠落解消。
// 真壁は「完璧主義の凛さんがいるんだから安心だ」「本番で会おう」と言って
// 去り、直後は笑顔の圧と凛の沈黙の地の文（c88）へ直行していた。そのままでは
// 「安心だ」は凛が大丈夫だと言い続けなければならない保証か、真壁を敵と
// 決めつけて守る側に回る材料にしかならない。完璧主義を安心の保証にも、
// 笑顔の圧を敵の証拠にもせず、圧は圧のまま置く選び直し c3557 以降を
// c1185 の直後に挿入し、c88 へ接続する。
// 診断（2027-01-02 11:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。長地の文なし区間を
// 経路ベースで再走査し、末尾・直後に挿入済み選び直しがある処理済み区間と
// 山場区間（告白・H・ED直前等）を除いた最長31ノードの凛編 c82 区間を
// 現行テキストで確認した。区間直後の c88 は笑顔の圧と沈黙の地の文、
// その後の c89 以降は真壁がどこまで知っているか、c2054 以降は「私たちは」
// の軸であるのに対し、ここでは「安心だ」の受け取り方——保証させるのか、
// 敵と決めつけるのか——という軸が別であることを確認した（新規フレーズ
// 「保証にしない」「敵にしない」「圧は圧」「安心の材料」は凛編に未使用
// であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1185 到達状態と c88 到達状態が
// 同集合であること、変更後に新規場面到達状態が c1185 と同集合で
// c88 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「本番で会おう、凛さん、助手くん」——ドアが閉まった。真壁先生の「完璧主義の凛さんがいるんだから安心だ」は、褒め言葉の形をしていた。だが安心だと言われた側は、大丈夫だと言い続けなければならない気がした。俺は凛さんへ向き直った。'],
  ['悠太', '凛さん、'],
  ['悠太', '大丈夫、ですよね'],
  ['凛', 'それ、私に'],
  ['凛', '保証させるの？'],
  ['悠太', '……すみません'],
  ['悠太', '安心したくて'],
  ['凛', '真壁先生は'],
  ['凛', '敵、かしら'],
  ['悠太', '決めつけたい'],
  ['悠太', 'です。でも'],
  ['悠太', 'まだ分かりません'],
  ['凛', '圧は圧のまま'],
  ['凛', '置きなさい'],
  ['悠太', 'はい。保証にも'],
  ['悠太', '敵にもしません'],
  ['凛', '……それでいいわ'],
];
const START = 3557;

const anchor = g.scenes.find(x => x.id === 'c1185');
if (!anchor || anchor.name !== '真壁' || anchor.text !== '助手くん。' || anchor.jump !== 'c88') {
  throw new Error(`c1185 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['c308', '完璧主義'],
  ['c1076', '安心だ'],
  ['c88', '笑顔の圧'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
for (const ph of ['保証にしない', '敵にしない', '圧は圧', '安心の材料']) {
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
  const hits = { ['c' + START]: new Set(), c1185: new Set(), c88: new Set() };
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
if (before.hits.c1185.size === 0 || !sameSet(before.hits.c1185, before.hits.c88)) {
  throw new Error(`c1185/c88 states before mismatch: ${[...before.hits.c1185]} vs ${[...before.hits.c88]}`);
}

anchor.jump = 'c' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '完璧主義を安心の保証にも、笑顔の圧を敵の証拠にもせず、圧は圧のまま置く言い直しだった。凛さんは何も言わず、モニタへ向き直った。', jump: 'c88' });
const after = explore();
if (!sameSet(after.hits['c' + START], before.hits.c1185)) {
  throw new Error(`c${START} states mismatch: ${[...after.hits['c' + START]]}`);
}
if (!sameSet(after.hits.c88, before.hits.c88)) {
  throw new Error(`c88 merge mismatch: ${[...after.hits.c88]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${LINES.length + 1} nodes), c1185->c${START}, merge c88; states=${before.hits.c1185.size}; ends=${ends.join(',')}`);
