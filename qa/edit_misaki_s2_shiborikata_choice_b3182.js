// W2 質的改善：美咲編 b108 選択肢「落とし物の台帳を調べる
// のを手伝う」（s2=1）経路の履行欠落解消。雨の日だけに
// 絞って五年分の台帳を一本に絞った調べ方を、答えまで出した
// 俺の成果にも、「引き継いだのは傘だけじゃない。この店
// そのものだ」という推測を店長へ聞く前の答えにもせず、
// 指が止まったのは彼女・答えは聞いてからであるまま聞く
// 選び直し b3182 以降をこの経路だけに挿入し、共通場面
// b124 へ接続。
// 診断（2026-12-29 18:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。全5作品の分岐・選択肢経路を合流点までの長さと
// 長地の文の件数で再走査した結果、長地の文が1件のみの
// 選択肢経路は美咲編 b108 choice0（41ノード、長地の文は
// 冒頭の場面描写 b109 のみ）と優奈編 d158 choice1（既に
// 選び直し場面 d2713-d2737 を持つ）だけだった。b108
// choice0 経路は台帳の発見から悠太の内心「この店そのもの
// だ」b1298 で共通場面 b124 へ直行し、調べ方と推測自体への
// 現在場面の受け取りが無かった。対経路 choice1 は約束を
// 延ばさない軸 b2463-b2488、合流直後の b124 以降は店長へ
// 雨の日に直接聞く軸であるのに対し、ここでは絞った調べ方
// の帰属と推測を聞く前の答えにしないという軸が別である
// ことを現行テキストで確認した（新規フレーズ「絞った」
// 「見つけたのは私」「私の指」「聞く前に」「決めつけない」
// 「店そのもの」「調べ方」は美咲編に未使用であることを
// 機械確認）。
// 対応：b1298 の jump を b124 から新規場面へ付け替え、この
// 経路だけに挿入した（b108 の選択肢自体は不変。choice1
// 経路は b1400 から従来どおり b124 へ合流）。美咲の「私の指
// が止まっただけだよ」「答えはまだだよ」「聞く前に
// 決めつけないで」へ「調べたことを答えにしません」と選び
// 直す。地の文で絞った調べ方を成果にも推測を聞く前の答え
// にもせず b124 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1298 へ到達する状態が
// s2=1 のみ・b124 へ到達する状態が両経路であること、変更後
// に新規場面へ到達する状態が同条件のみ・b124 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「引き継いだのは、傘だけじゃない。……この店そのものだ」——俺はそう思った。雨の日だけに絞れば早い、と言ったのも俺だった。五年分を一本に絞った調べ方が、答えまで出した気になっていた。美咲さんの指は、まだそのページに止まっていた。'],
  ['悠太', '見つけたのは'],
  ['悠太', '美咲さんです'],
  ['美咲', '私の指が止まった'],
  ['美咲', 'だけだよ'],
  ['悠太', '雨の日だけに'],
  ['悠太', '絞った俺が'],
  ['悠太', '早くしたみたいで'],
  ['美咲', '絞ったのは'],
  ['美咲', '悠太くん。でも'],
  ['美咲', '答えはまだだよ'],
  ['悠太', '店そのもの、と'],
  ['悠太', '思いました'],
  ['美咲', '聞く前に'],
  ['美咲', '決めつけないで'],
  ['悠太', 'はい。調べたことを'],
  ['悠太', '答えにしません'],
  ['美咲', 'じゃあ、店長に'],
  ['美咲', '聞こう'],
];
const START = 3182;

const ch = g.scenes.find(x => x.id === 'b108');
if (!ch || !ch.choice || ch.choice.length !== 2 ||
    ch.choice[0].jump !== 'b109' || ch.choice[0].set.s2 !== 1 ||
    ch.choice[1].jump !== 'b116' || ch.choice[1].set.s2 !== 0) {
  throw new Error(`b108 choice mismatch: ${JSON.stringify(ch)}`);
}
const tail = g.scenes.find(x => x.id === 'b1298');
if (!tail || tail.name !== '悠太' || tail.text !== 'そのものだ）' || tail.jump !== 'b124') {
  throw new Error(`b1298 mismatch: ${JSON.stringify(tail)}`);
}
function predsOf(target) {
  const r = [];
  g.scenes.forEach((n, i) => {
    if (n.jump === target) r.push(n.id);
    if (n.choice) n.choice.forEach(c => { if (c.jump === target) r.push(n.id); });
    if (n.branch && (n.branch.then === target || n.branch.else === target)) r.push(n.id);
    if (!n.jump && !n.choice && !n.branch && !n.end &&
        g.scenes[i + 1] && g.scenes[i + 1].id === target) r.push(n.id);
  });
  return r;
}
const predsBefore = predsOf('b124').slice().sort();
if (predsBefore.join(',') !== 'b1298,b1400') {
  throw new Error(`b124 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b111', '雨の日だけ'],
  ['b782', '傘は一本だけのはず'],
  ['b124', '店長に、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['絞った', '見つけたのは私', '私の指', '聞く前に', '決めつけない', '店そのもの', '調べ方']) {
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
  const hits = { ['b' + START]: new Set(), b1298: new Set(), b124: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`s2=${f.s2 || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if ([...before.hits.b1298].join(',') !== 's2=1') {
  throw new Error(`b1298 states before mismatch: ${[...before.hits.b1298]}`);
}
if (!before.hits.b124.has('s2=0') || !before.hits.b124.has('s2=1')) {
  throw new Error(`b124 states before mismatch: ${[...before.hits.b124]}`);
}

g.scenes.find(x => x.id === 'b1298').jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '雨の日だけに絞って台帳を調べる手伝いをしたことを、五年分を一本に絞った俺の調べ方が答えを出したことにも、見つけたページを俺の成果にもせず、指が止まったのは彼女、答えは店長へ聞いてからであるまま、「店そのもの」という推測を聞く前の答えにしないための手だった。美咲さんは台帳から顔を上げた。', jump: 'b124' });
const after = explore();
if ([...after.hits['b' + START]].join(',') !== 's2=1') {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!after.hits.b124.has('s2=0') || !after.hits.b124.has('s2=1')) {
  throw new Error(`b124 merge mismatch: ${[...after.hits.b124]}`);
}
const ends = [...after.endsReached].sort();
if (ends.length !== 2) {
  throw new Error(`ends mismatch: ${ends}`);
}
const predsAfter = predsOf('b124').slice().sort();
const expected = predsBefore.filter(id => id !== 'b1298').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b124 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b1298->b${START}, merge b124; b1298 states=${[...before.hits.b1298].join(' ')}; ends=${ends.join(',')}`);
