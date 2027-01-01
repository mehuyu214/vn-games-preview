// W2 質的改善：美咲編 b16 区間（長地の文なし45ノード）の履行欠落解消。
// 相沢さんの来店で顔を真っ白にした美咲さんへ、悠太は「座りますか、
// 水、持ってきますか」と畳みかける。そのままでは座るかどうかも
// 水がいるかも悠太が決めて渡す形になる。かといって何も聞かずに
// 放っておくわけにもいかない。どちらにもせず、どうするかは
// 美咲さんのまま聞く選び直し b3529 以降を b699 の直後に挿入し、
// b23 へ接続する。直後の「レジ、代わって」は彼女自身の決定になる。
// 診断（2027-01-01 14:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、処理済み区間（美咲編 b213・b227・
// b228・b26、凛編 c33・c71、優奈編 d71 等）を除く最長45ノードの
// 美咲編 b16 区間を現行テキストで確認した。区間直前の b15 は相沢さん
// 入店の地の文、区間直後の b26 区間は彼女のペースを代わりの謝罪にも
// 待つことの圧にもしない軸であるのに対し、ここでは「座りますか、
// 水、持ってきますか」の受け取り方——悠太が決めて渡すのか、
// 何も聞かず放っておくのか——という軸が別であることを確認した
// （新規フレーズ「座らない」「勝手に決め」「どうしたい」
// 「水も、いらない」は美咲編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b699・b23 へ到達する状態集合が
// 一致すること、変更後に新規場面・b23 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「座りますか、水、持ってきますか」——俺は畳みかけてしまった。顔が真っ白なのを見て、座るかどうかも水がいるかも、俺が決めて渡す形になっていた。美咲さんは、小さく言った。'],
  ['美咲', '……座らない'],
  ['悠太', 'すみません'],
  ['悠太', '勝手に決めません'],
  ['悠太', 'どうしたいですか'],
  ['美咲', '水も、いらない'],
  ['美咲', '……うん'],
];
const START = 3529;

const anchor = g.scenes.find(x => x.id === 'b699');
if (!anchor || anchor.name !== '悠太' || anchor.text !== '水、持ってきますか' || anchor.jump !== 'b23') {
  throw new Error(`b699 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b1081', '座りますか'],
  ['b23', '悠太くん'],
  ['b925', 'レジ、代わって'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['座らない', '勝手に決め', 'どうしたい', '水も、いらない']) {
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
  const hits = { ['b' + START]: new Set(), b699: new Set(), b23: new Set() };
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
if (!sameSet(before.hits.b699, before.hits.b23) || before.hits.b699.size === 0) {
  throw new Error(`b699/b23 states before mismatch: ${[...before.hits.b699]} vs ${[...before.hits.b23]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '座らせることにも水を持ってくることにもせず、かといって何も聞かず放っておくことにもせず、どうするかは美咲さんのまま聞くための言い直しだった。美咲さんは、言った。', jump: 'b23' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b699)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b23, before.hits.b23)) {
  throw new Error(`b23 merge mismatch: ${[...after.hits.b23]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b699->b${START}, merge b23; states=${before.hits.b699.size}; ends=${ends.join(',')}`);
