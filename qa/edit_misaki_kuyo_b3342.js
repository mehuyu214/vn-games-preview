// W2 質的改善：美咲編 b02 区間（長地の文なし72ノード）の履行欠落解消。
// 美咲は廃棄弁当について「食べるのが一番の供養だよ」と言い、
// 悠太は「目が完全に笑ってますよ」「供養の顔じゃないです」と
// からかうが、その受け取りが無かった。笑っていることを供養が
// 嘘・軽いことの証拠にすることにも、神妙な顔を作るよう求める
// ことにもせず、笑ったまま手を合わせる選び直し b3342 以降を
// b1379 の直後に挿入し、b08 へ接続する。
// 診断（2026-12-30 23:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長の美咲編 b02-b474 区間
// （72ノード、b1517 の長地の文から b15 の長地の文まで）を
// 現行テキストで確認した。後段 b1972 以降は「いつもの供養に
// 隠れず」という軸であるのに対し、ここでは笑いながら供養する
// こと——笑っているなら供養は嘘なのか、神妙な顔でなければ
// ならないのか——という軸が別であることを確認した
// （新規フレーズ「笑っても」「神妙な顔」「笑ったまま手を」「供養が嘘」
// 「顔を作」は美咲編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1379・b08 へ到達する状態集合が
// 一致すること、変更後に新規場面・b08 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「供養の顔じゃないです」——美咲さんは箸を止めた。笑っているなら供養は嘘だと言えば、彼女は神妙な顔を作らなければならなくなる。笑いを消させてまで、正しさを取りたいわけじゃない。俺は、唐揚げへ目を戻した。'],
  ['美咲', '笑っても、'],
  ['美咲', 'いいの？'],
  ['悠太', 'はい、笑った'],
  ['悠太', 'ままです'],
  ['美咲', '神妙な顔、'],
  ['美咲', 'しなくていい？'],
  ['悠太', 'しなくて'],
  ['悠太', 'いいんです'],
];
const START = 3342;

const anchor = g.scenes.find(x => x.id === 'b1379');
if (!anchor || anchor.name !== '悠太' || !(anchor.text || '').includes('じゃないです') || anchor.jump !== 'b08') {
  throw new Error(`b1379 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b06', '食べるのが一番の'],
  ['b1297', '笑ってますよ'],
  ['b306', '供養の顔'],
  ['b08', 'おーい、二人とも。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['笑っても', '神妙な顔', '笑ったまま手を', '供養が嘘', '顔を作']) {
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
  const hits = { ['b' + START]: new Set(), b1379: new Set(), b08: new Set() };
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
if (!sameSet(before.hits.b1379, before.hits.b08) || before.hits.b1379.size === 0) {
  throw new Error(`b1379/b08 states before mismatch: ${[...before.hits.b1379]} vs ${[...before.hits.b08]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '笑っていることを供養が嘘・軽いことの証拠にすることにも、神妙な顔を作るよう求めることにもせず、笑ったまま手を合わせるための頷きだった。美咲さんは、もう一度箸を取った。', jump: 'b08' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b1379)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b08, before.hits.b08)) {
  throw new Error(`b08 merge mismatch: ${[...after.hits.b08]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b1379->b${START}, merge b08; states=${before.hits.b1379.size} ${[...before.hits.b1379].join(' ')}; ends=${ends.join(',')}`);
