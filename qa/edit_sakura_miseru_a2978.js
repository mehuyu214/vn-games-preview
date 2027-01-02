// W2 質的改善：桜編 a215 区間（長地の文なし17ノード）の履行欠落解消。
// 現像した写真が「隠蔽じゃなく庇護だった」と分かり、「見せよう。
// 藤堂に、この写真を」「うん。……うん、見せよう」と決めたまま
// 翌日藤堂を店に呼ぶ場面（a220）へ直行していた。そのままでは写真を
// 見せることが祖父の正しさの証明や、藤堂を謝らせるための武器として
// 閉じてしまう。見せる証明にも武器にもせず、預かったものを返しに
// 行く見せ方を選び直す場面 a2978 以降を a665 の直後に挿入し、
// a220 へ接続する。
// 診断（2027-01-03 01:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。長地の文（地の文
// 40字以上）なし区間を経路ベースで再走査し、末尾・直後に挿入済み選び
// 直しがある処理済み区間と告白・ED直前・H等の山場区間を除いて現行
// テキストで確認した17ノードの桜編 a215 区間を対象にした。区間直後の
// a220 以降は藤堂が写真を前に黙り「守られていたとは」と受け取る軸で
// あるのに対し、ここでは見せる側の見せ方の決め方——証明にするのか、
// 武器にするのか、預かったものを返すのか——という軸が別であることを
// 確認した（新規フレーズ「預かったもの」「返しに行く」「武器にしない」
// 「見せ方」は桜編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a665 到達状態が a220 到達状態の
// 部分集合であること、変更後に新規場面到達状態が a665 と同集合で
// a220 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「見せよう」——そう決めた。だが、どう見せるかはまだ決めていなかった。祖父が正しかった証明として突きつければ、写真は藤堂を謝らせるための武器になる。守るために隠した記録を、攻めるために使うことになる。それだけは違う。俺は現像液の匂いの中で言った。'],
  ['悠太', '明日、見せる前に'],
  ['悠太', '一つ決めよう'],
  ['さくら', '見せ方、だね'],
  ['悠太', 'おじいちゃんが'],
  ['悠太', '正しかった証明に'],
  ['悠太', 'しない'],
  ['さくら', '藤堂さんを'],
  ['さくら', '謝らせるため'],
  ['さくら', 'でも、ない'],
  ['悠太', '写真は、預かった'],
  ['悠太', 'ものだと思う'],
  ['さくら', '預かったものを'],
  ['さくら', '返しに行く'],
  ['悠太', 'ああ。それで'],
  ['悠太', '十分だ'],
  ['さくら', 'うん。見せよう'],
  ['さくら', '返しに行こう'],
];
const START = 2978;

const anchor = g.scenes.find(x => x.id === 'a665');
if (!anchor || anchor.name !== 'さくら' || anchor.text !== '、見せよう' || anchor.jump !== 'a220') {
  throw new Error(`a665 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['a402', '守ってたんだ'],
  ['a540', '庇護だったんだな'],
  ['a571', '藤堂に、この写真を'],
  ['a220', '翌日、藤堂を店に呼んだ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
for (const ph of ['預かったもの', '返しに行く', '武器にしない', '見せ方']) {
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
  const hits = { ['a' + START]: new Set(), a665: new Set(), a220: new Set() };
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
if (before.hits.a665.size === 0 || ![...before.hits.a665].every(x => before.hits.a220.has(x))) {
  throw new Error(`a665/a220 states before mismatch: ${[...before.hits.a665]} vs ${[...before.hits.a220]}`);
}

anchor.jump = 'a' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '写真を証明にも武器にしない見せ方だった。預かったものを、返しに行く。それで十分だと、二人は頷き合った。', jump: 'a220' });
const after = explore();
if (!sameSet(after.hits['a' + START], before.hits.a665)) {
  throw new Error(`a${START} states mismatch: ${[...after.hits['a' + START]]}`);
}
if (!sameSet(after.hits.a220, before.hits.a220)) {
  throw new Error(`a220 merge mismatch: ${[...after.hits.a220]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${LINES.length + 1} nodes), a665->a${START}, merge a220; states=${before.hits.a665.size}; ends=${ends.join(',')}`);
