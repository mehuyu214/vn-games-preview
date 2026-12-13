// W2 質的改善：桜編 GOOD エンディングに film の回収分岐 a1024 を与える
// 診断（2026-12-13 18:46 ラン）：前ラン候補は「桜 film の NORMAL 回収。
// film は a232 で設定され判定ゲート a207（trust>=2）の trust と独立、
// 両値とも NORMAL 到達可能」だったが、実測でこの前提は誤りと判明した。
// a232 の前任は a648 のみで、その連鎖（a648←a403←a231←a574←a230←
// a467←a229←a573←a228←a733←a385←a763…）は判定ゲート a207 の then
// 側（GOOD、a208 以降の個展・フィルム処分場面）の中にあり、NORMAL
// （a277 以降、缶は開けずに藤堂へ返される）では a232 に到達しない。
// trust=1 の全経路シミュレーションでも film は未設定のまま NORMAL へ
// 到達し、film=1 は NORMAL 内で到達不能。したがって NORMAL 内に film
// 分岐を置くと then 側が死にノードになる（セレナ truth/confess/promise
// を NORMAL 回収の対象外とした前例と同じ構造）。film の選択が実際に
// 起きるのは GOOD 側であり、既存の回収 a901 は告白の直前（a245→a901→
// a959→a246）で「だから言える」と告白へつなぐ前向きな回収のみで、
// エンディング（季節が巡り、灯里の名付けの場面）では二度と回収され
// なかった。GOOD エンディングの終盤、さくらは「フィルムみたいだね。
// 時間を置くほど、幸せが濃くなるの」（a469-a482）とフィルムの比喩で
// 幸せを語る。film=1（藤堂家へ返し、あちらの家で大事にされる型）は
// 「真実も幸せも守られている」、film=0（館の金庫に二人で守り、鍵を
// 二人で持つ型）は「灯里にもいつか話せる」として、どちらもこの比喩と
// 家族の未来（a276「わたしたち家族だね」）へ直接接続できる。対応：
// 「幸せが濃くなるの」a482 の直後・悠太の内心「（ああ。」a275 の直前に
// film 回収を挿入する。film>=1 なら「フィルムは、藤堂家へ返したよね。
// あちらの家で、大事にされてる。真実も、幸せも、守られてるの。」、
// else なら「フィルムは、館の金庫に、あるの。二人で守ってる。鍵は、
// 二人で持ってる。灯里にも、いつか話せる日が来るの。」とさくら自身の
// 言葉で回収して a275 へ合流する。告白前の film 回収 a901（個展の夜）
// とは場面・時制を分けた（こちらは春、灯里の名付けの直後、過去形の
// 振り返りと未来への言及）。両分岐とも GOOD ルートで到達可能（film は
// a232 のみで設定され、GOOD 内で両値とも選択可能。edit スクリプトで
// 設定箇所を検証し、sim_all_routes の網羅で両分岐の到達を確認する）、
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_sakura_good_film_callback_a1024.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

const THEN = [
  ['a1025', 'さくら', 'フィルムは、', 'a1026'],
  ['a1026', 'さくら', '藤堂家へ', 'a1027'],
  ['a1027', 'さくら', '返したよね。', 'a1028'],
  ['a1028', 'さくら', 'あちらの家で、', 'a1029'],
  ['a1029', 'さくら', '大事にされてる。', 'a1030'],
  ['a1030', 'さくら', '真実も、幸せも、', 'a1031'],
  ['a1031', 'さくら', '守られてるの。', 'a275'],
];
const ELSE = [
  ['a1032', 'さくら', 'フィルムは、', 'a1033'],
  ['a1033', 'さくら', '館の金庫に、', 'a1034'],
  ['a1034', 'さくら', 'あるの。二人で', 'a1035'],
  ['a1035', 'さくら', '守ってる。鍵は、', 'a1036'],
  ['a1036', 'さくら', '二人で持ってる。', 'a1037'],
  ['a1037', 'さくら', '灯里にも、いつか', 'a1038'],
  ['a1038', 'さくら', '話せる日が来るの。', 'a275'],
];

// 判定ゲート a207（trust>=2 で GOOD a208、他は NORMAL a277）
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2 ||
    gate.branch.then !== 'a208' || gate.branch.else !== 'a277') {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 a482（さくら「幸せが濃くなるの」、jump で a275 へ）
const anchor = g.scenes.find(x => x.id === 'a482');
if (!anchor || anchor.jump !== 'a275' || anchor.name !== 'さくら' ||
    anchor.text !== '幸せが濃くなるの') {
  throw new Error(`a482 mismatch: ${JSON.stringify(anchor)}`);
}
// 合流点 a275（悠太「（ああ。」）
const merge = g.scenes.find(x => x.id === 'a275');
if (!merge || merge.name !== '悠太' || merge.text !== '（ああ。' ||
    merge.jump !== 'a672') {
  throw new Error(`a275 mismatch: ${JSON.stringify(merge)}`);
}
// 告白前の film 回収 a901
const cb = g.scenes.find(x => x.id === 'a901');
if (!cb || !cb.branch || cb.branch.flag !== 'film' || cb.branch.min !== 1 ||
    cb.branch.then !== 'a902' || cb.branch.else !== 'a909') {
  throw new Error(`a901 branch mismatch: ${JSON.stringify(cb)}`);
}
// film／trust の設定箇所を検証（film は a232 のみ、trust は a197 のみ）
const a232 = g.scenes.find(x => x.id === 'a232');
if (!a232 || a232.choice[0].set.film !== 1 || a232.choice[1].set.film !== 0) {
  throw new Error(`a232 set mismatch: ${JSON.stringify(a232 && a232.choice)}`);
}
const a197 = g.scenes.find(x => x.id === 'a197');
if (!a197 || a197.choice[0].set.trust !== 3 || a197.choice[1].set.trust !== 1) {
  throw new Error(`a197 set mismatch: ${JSON.stringify(a197 && a197.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'film' in c.set && n.id !== 'a232') throw new Error(`unexpected film setter: ${n.id}`);
    if (c.set && 'trust' in c.set && n.id !== 'a197') throw new Error(`unexpected trust setter: ${n.id}`);
  }
}
// a232 が GOOD 側でのみ到達することをフラグ付き状態探索で検証する：
// (node, trust, film) の到達可能状態を列挙し、a232 到達状態は全て
// trust>=2 であること、a482 到達状態に film=0 と film=1 の両方が
// あることを確認する。
const idx = new Map(g.scenes.map((n, i) => [n.id, i]));
function nextStates(n, trust, film) {
  if (n.choice) return n.choice.map(c => [c.jump, c.set && 'trust' in c.set ? c.set.trust : trust, c.set && 'film' in c.set ? c.set.film : film]);
  if (n.branch) {
    const v = n.branch.flag === 'trust' ? trust : n.branch.flag === 'film' ? film : 0;
    // trust/film 以外の分岐は両側を辿る（到達可能性の過大評価側に倒す）
    if (n.branch.flag !== 'trust' && n.branch.flag !== 'film') return [[n.branch.then, trust, film], [n.branch.else, trust, film]];
    return [[v >= n.branch.min ? n.branch.then : n.branch.else, trust, film]];
  }
  if (n.end) return [];
  if (n.jump) return [[n.jump, trust, film]];
  const i = idx.get(n.id);
  return i + 1 < g.scenes.length ? [[g.scenes[i + 1].id, trust, film]] : [];
}
const seen = new Set();
const stack = [[g.scenes[0].id, 0, -1]];
const a232Trusts = new Set();
const a482Films = new Set();
while (stack.length) {
  const [id, trust, film] = stack.pop();
  const key = `${id}|${trust}|${film}`;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'a232') a232Trusts.add(trust);
  if (id === 'a482') a482Films.add(film);
  const n = g.scenes[idx.get(id)];
  if (!n) continue;
  for (const s of nextStates(n, trust, film)) stack.push(s);
}
if (!(a232Trusts.size === 1 && a232Trusts.has(3))) {
  throw new Error(`a232 must be GOOD-only (trust=3), got trusts: ${[...a232Trusts]}`);
}
if (!(a482Films.has(0) && a482Films.has(1))) {
  throw new Error(`a482 must be reachable with film=0 and film=1, got: ${[...a482Films]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'a1024')) throw new Error('id collision: a1024');

g.scenes.find(x => x.id === 'a482').jump = 'a1024';
g.scenes.push({ id: 'a1024', branch: { flag: 'film', min: 1, then: 'a1025', else: 'a1032' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: a482 -> a1024(branch film>=1) -> a1025..a1031 / a1032..a1038 -> a275 (15 new nodes)');
