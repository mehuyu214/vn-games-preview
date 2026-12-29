// W2 質的改善：美咲編 b48 共通区間（b35 選択肢の合流点から
// b67 選択肢まで131ノード、長地の文は b59・b1855 の2件のみ）
// の履行欠落解消。美咲の「預かります。今度こそ、ちゃんと
// 返します。約束しますから」を、俺も一緒に預かることで
// 五年の外にいない証明にも、代わりに返すことで彼女の約束を
// 俺の約束にすることにもせず、預かるのも返しに行くのも
// 彼女のまま雨の日に店で待つ選び直し b3202 以降を b59 の
// 直後（相沢が雨の中へ去り、傘を元の場所に戻した後）に
// 挿入し、店長の登場 b60 へ接続。
// 診断（2026-12-29 19:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。全5作品の分岐・選択肢経路を再走査した結果、
// 長地の文が1件以下の経路は残っておらず、全経路が2件
// （冒頭＋締め）以上だった。そこで区間単位で再走査すると、
// 美咲編 b48 共通区間が131ノードで長地の文2件と全作品で
// 最も長く薄かった。区間内の既存の選び直し b1855-b1883 は
// 聞くか黙るか・同情の軸、直前の b35 両経路は調べ方／推測の
// 軸であるのに対し、ここでは美咲の「預かります……約束
// しますから」という約束の帰属——一緒に預かると言えば
// 五年の外にいなくて済むが、それは彼女の約束を俺の約束に
// することになる——という軸が別であることを現行テキストで
// 確認した（新規フレーズ「一緒に預か」「代わりに返」
// 「約束は、わたしの」「預かるのは」「返しに行くのは」
// 「約束を代わりません」は美咲編に未使用であることを
// 機械確認）。
// 対応：b59（jump なし、配列上次が b60）の jump を新規場面
// へ付け替えた。美咲の「約束は、わたしの。代わりに返さ
// ないで」「預かるのはわたし。でも、雨の日は一緒にいて」へ
// 「約束を代わりません。預かるのは美咲さんです。俺は雨の
// 日、店で待ちます」と選び直す。地の文で約束を一緒に預かる
// 証明にも代わりに返す俺の約束にもせず b60 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b59・b60 へ到達する状態が
// s1 両値であること、変更後に新規場面へ到達する状態が
// 同条件のみ・b60 へ両値が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「預かります。今度こそ、ちゃんと返します。約束しますから」——美咲さんの声が、雨音の向こうに残っていた。バックヤードから戻ってきた彼女へ、俺も「一緒に預かります」と言えば、五年の外にいなくて済む気がした。でもそれは、彼女の約束を半分もらって、俺の約束にすることだった。'],
  ['悠太', '一緒に預かります'],
  ['悠太', 'と言いたいです'],
  ['美咲', '約束は、わたしの'],
  ['美咲', '代わりに返さないで'],
  ['悠太', '外にいるのが'],
  ['悠太', '怖いんです'],
  ['美咲', '預かるのは'],
  ['美咲', 'わたし。でも'],
  ['美咲', '雨の日は'],
  ['美咲', '一緒にいて'],
  ['悠太', '約束を代わりません'],
  ['悠太', '預かるのは'],
  ['悠太', '美咲さんです'],
  ['悠太', '俺は雨の日、'],
  ['悠太', '店で待ちます'],
  ['美咲', 'それでいいよ'],
  ['美咲', '返しに行くのは'],
  ['美咲', 'わたしだから'],
];
const START = 3202;

const idx59 = g.scenes.findIndex(x => x.id === 'b59');
const n59 = g.scenes[idx59];
if (!n59 || n59.name !== '' || !(n59.text || '').includes('知らないふりはできなかった') ||
    n59.jump || !g.scenes[idx59 + 1] || g.scenes[idx59 + 1].id !== 'b60') {
  throw new Error(`b59 mismatch: ${JSON.stringify(n59)} next=${g.scenes[idx59 + 1] && g.scenes[idx59 + 1].id}`);
}
const checks = [
  ['b1236', '預かります'],
  ['b447', '約束しますから'],
  ['b60', 'おや'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['一緒に預か', '代わりに返', '約束は、わたしの', '預かるのは', '返しに行くのは', '約束を代わりません']) {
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
  const hits = { ['b' + START]: new Set(), b59: new Set(), b60: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`s1=${f.s1 || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
for (const id of ['b59', 'b60']) {
  if (!before.hits[id].has('s1=0') || !before.hits[id].has('s1=1')) {
    throw new Error(`${id} states before mismatch: ${[...before.hits[id]]}`);
  }
}

n59.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '美咲さんの「預かります。今度こそ、ちゃんと返します。約束しますから」を、俺も一緒に預かることで五年の外にいない証明にも、代わりに返すことで彼女の約束を俺の約束にすることにもせず、預かるのも返しに行くのも彼女のまま、俺は雨の日に店で待つ側でいるための手だった。美咲さんはまだ、入口のガラスの向こうの雨を見ていた。', jump: 'b60' });
const after = explore();
if (!after.hits['b' + START].has('s1=0') || !after.hits['b' + START].has('s1=1')) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!after.hits.b60.has('s1=0') || !after.hits.b60.has('s1=1')) {
  throw new Error(`b60 merge mismatch: ${[...after.hits.b60]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b59->b${START}, merge b60; b59 states=${[...before.hits.b59].join(' ')}; ends=${ends.join(',')}`);
