// W2 質的改善：桜編 a990 press 回収 else 経路（press<1、a999-a1006）の
// 「小さな展示を、提案してくれたね。店の壁から、今日の個展だよ。
// 居場所を、くれたのに。本当のことは、まだ言えないの」への履行欠落解消。
// 居場所をもらったことを貸しにも、言えないことを返済の滞りにもせず、
// 居場所は借りじゃない選び直し a2518-a2543 を else 経路だけに挿入し、
// a286 へ接続。
// 診断（2026-12-24 22:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と
// W2（質的改善の継続）のみで、U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補筆頭の桜 a990 press else 経路は回収台詞から
// 藤堂の礼の場面 a286 へ直行し、「居場所を、くれたのに」自体への
// 現在場面の受け取りが無かった。
// 既存の選び直しとの切り分け：a871 press 回収 else 側の a2292 以降が
// 提案を居場所を渡した証明にせず言える日も言えない日も私の場所である軸、
// 分岐直前の a1480 が開けた個展を真実の見返りにせず言えないことも
// 受け取る軸であるのに対し、ここでは負債の否定——居場所は借りでは
// なく、言えないのは返せてないからではない——という軸が別であることを
// 現行テキストで確認して対象にした（「借りじゃない」「返せてない」
// 「貸したつもり」「居場所の貸し」「返済の滞り」「借りなし」は
// 桜編に未使用）。
// 対応：a1006 の jump を a286 から新規場面へ付け替え、else 経路だけに
// 挿入した（a990 の branch 自体は不変。then 経路は a2517 から
// 従来どおり a286 へ合流）。
// 新規場面では悠太が「居場所をくれたのに言えないのは申し訳ないですか」と
// 受け取り直し、さくらが「居場所は借りじゃないよ」と小さく衝突する。
// 悠太は貸したつもりはないが言えない日は返せてない気がすると認め、
// さくらの「言えないのは返せてないからじゃないよ」へ「提案したことは
// 居場所の貸しにしません。言えないことも返済の滞りにしません」と
// 選び直す。さくらは「じゃあ、言えない日も借りなしでいいの」と受ける。
// 地の文で居場所をもらったことを貸しにも言えないことを返済の滞りにも
// せず居場所が借りでないままであるよう a286 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a1006 へ到達する
// 状態が press<1 のみ・a286 へ到達する状態が press 両型であること、
// 変更後に新規場面へ到達する状態が press<1 のみ・a286 へ両経路が
// 到達すること・両ED（a297／a527）到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「小さな展示を、提案してくれたね。店の壁から、今日の個展だよ。居場所を、くれたのに。本当のことは、まだ言えないの」——さくらはそう言った。でも居場所をもらったことと、本当のことを言えないことは、貸し借りではなかった。'],
  ['悠太', '居場所を'],
  ['悠太', 'くれたのに'],
  ['悠太', '言えないのは'],
  ['悠太', '申し訳ない'],
  ['悠太', 'ですか'],
  ['さくら', '居場所は', 'serious'],
  ['さくら', '借りじゃないよ', 'serious'],
  ['悠太', '貸したつもりは'],
  ['悠太', 'ないですけど'],
  ['悠太', '言えない日は'],
  ['悠太', '返せてない'],
  ['悠太', '気がします'],
  ['さくら', '言えないのは', 'serious'],
  ['さくら', '返せてない', 'serious'],
  ['さくら', 'からじゃないよ', 'serious'],
  ['悠太', '提案したことは'],
  ['悠太', '居場所の貸しに'],
  ['悠太', 'しません'],
  ['悠太', '言えないことも'],
  ['悠太', '返済の滞りに'],
  ['悠太', 'しません'],
];
const START = 2518;
const CLOSING_ID = 'a' + (START + LINES.length);

const branchNode = g.scenes.find(x => x.id === 'a990');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'press', min: 1, then: 'a991', else: 'a999' })) {
  throw new Error(`a990 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a1006');
if (!tail || tail.name !== 'さくら' || tail.text !== 'まだ言えないの。' || tail.jump !== 'a286') {
  throw new Error(`a1006 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a286').slice().sort().join(',') !== 'a1006,a2517') {
  throw new Error(`a286 predecessors mismatch: ${JSON.stringify(predsOf('a286'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
const checks = [
  ['a1000', '提案してくれたね'],
  ['a1003', '居場所を'],
  ['a1004', 'くれたのに'],
  ['a286', '先日は'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['借りじゃない', '返せてない', '貸したつもり', '居場所の貸し', '返済の滞り', '借りなし']) {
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
  const hits = { ['a' + START]: new Set(), a1006: new Set(), a286: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`press=${f.press || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.a1006.size === 0 || ![...before.hits.a1006].every(s => +s.split('=')[1] < 1)) {
  throw new Error(`a1006 states before mismatch: ${[...before.hits.a1006]}`);
}
if (![...before.hits.a286].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.a286].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a286 states before mismatch: ${[...before.hits.a286]}`);
}
LINES.forEach(([name, text], i) => {
  const id = 'a' + (START + i);
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
});

g.scenes.find(x => x.id === 'a1006').jump = 'a' + START;
// さくらの受け a2538-a2540 は LINES 外で明示（smile）
const TAIL = [
  ['さくら', 'じゃあ、言えない', 'smile'],
  ['さくら', '日も借りなしで', 'smile'],
  ['さくら', 'いいの', 'smile'],
];
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '小さな展示を提案して居場所をくれたことを、「居場所を、くれたのに」で居場所の貸しにせず、言えない日を返せてない日として帳消しにもせず、彼女が自分の言葉で「言えない日も借りなしでいいの」と言える居場所が借りでないままであるよう、居場所をもらったことを貸しにも、本当のことが言えないことを返済の滞りにもしないための手だった。さくらは壁の写真から、静かに目を離した。', jump: 'a286' });
const after = explore();
const startHits = after.hits['a' + START];
if (![...startHits].every(s => +s.split('=')[1] < 1) || startHits.size === 0) {
  throw new Error(`a${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.a286].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.a286].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a286 merge mismatch: ${[...after.hits.a286]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a286').slice().sort().join(',') !== 'a2517,' + CLOSE) {
  throw new Error(`a286 predecessors after edit mismatch: ${JSON.stringify(predsOf('a286'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${ALL.length + 1} nodes), a1006->a${START}, merge a286; ends=${[...after.endsReached].join(',')}`);
