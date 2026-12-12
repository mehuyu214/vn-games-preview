// W2 質的改善：桜編 GOOD ルートに doubt の型区別回収分岐 a959 を与える
// 診断（2026-12-13 02:46 ラン）：前ラン候補「GOOD 側の型区別：桜 GOOD の
// doubt 型（a49 は trust と独立で GOOD でも 0/1 両到達、NORMAL 側 a942 の対）」。
// 桜編の判定 a207 は trust>=2 で GOOD（a208）。trust は a197 の二択で
// 3／1 しか取らないため GOOD 側（trust==3）には判定フラグ自体の型区別が
// ない。一方、冒頭の選択 a49「今の嘘、どういうことか聞く（doubt:1）／
// 今は聞かず、様子を見る（doubt:0）」は a197 と独立で、GOOD 到達は
// doubt=1（最初から嘘へ踏み込んだ型）と doubt=0（聞かずに見守り続けた型）
// の2型に分かれる。NORMAL 側は a942 で型区別が付いたが、GOOD 側には
// なかった。既存の doubt 回収 a856 は判定前の共通ルートで「だから今、
// こうして話せてるの」と回収するため場面を分ける。GOOD ルートでは
// フィルムの行方回収 a901（a908／a915 で合流）が閉館後ギャラリーの
// 告白 a246「嘘つかないから」へ直結しており、嘘を巡る doubt の型は
// この告白の誠実さへ直接接続できる。対応：a908 と a915 の jump を
// branch a959（doubt>=1）へ付け替え、フィルム回収の直後・告白 a246 の
// 直前に doubt 回収を挿入する。doubt>=1 なら「嘘を聞かれた日、
// 怖かった。でも逃げなかったね。その目が、今もまっすぐなの。
// だから言えるの。」、else なら「聞かずに待たれた日、救われた。
// 信じて、隣にいたね。その優しさが、背中を押すの。だから言えるの。」
// とさくら自身の言葉で型を回収して a246 へ合流する。a245 の地の文
// 「嘘のない、まっすぐな目だった」とも呼応する。両分岐とも GOOD
// ルートで到達可能（doubt は a197・a232 の選択と独立）。判定条件・
// 既存セーブ互換は不変。台詞ノードは9字以内（検証付き）。全員成人・
// 合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_sakura_good_doubt_callback_a959.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

const THEN = [
  ['a960', 'さくら', '嘘を聞かれた日、', 'a961'],
  ['a961', 'さくら', '怖かった。でも', 'a962'],
  ['a962', 'さくら', '逃げなかったね。', 'a963'],
  ['a963', 'さくら', 'その目が、今も', 'a964'],
  ['a964', 'さくら', 'まっすぐなの。', 'a965'],
  ['a965', 'さくら', 'だから言えるの。', 'a246'],
];
const ELSE = [
  ['a966', 'さくら', '聞かずに待たれた', 'a967'],
  ['a967', 'さくら', '日、救われた。', 'a968'],
  ['a968', 'さくら', '信じて、隣に', 'a969'],
  ['a969', 'さくら', 'いたね。その', 'a970'],
  ['a970', 'さくら', '優しさが、背中を', 'a971'],
  ['a971', 'さくら', '押すの。だから', 'a972'],
  ['a972', 'さくら', '言えるの。', 'a246'],
];

const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2 ||
    gate.branch.then !== 'a208' || gate.branch.else !== 'a277') {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
const film = g.scenes.find(x => x.id === 'a901');
if (!film || !film.branch || film.branch.flag !== 'film' || film.branch.min !== 1 ||
    film.branch.then !== 'a902' || film.branch.else !== 'a909') {
  throw new Error(`a901 branch mismatch: ${JSON.stringify(film)}`);
}
for (const id of ['a908', 'a915']) {
  const anchor = g.scenes.find(x => x.id === id);
  if (!anchor || anchor.jump !== 'a246' || anchor.name !== 'さくら') {
    throw new Error(`${id} mismatch: ${JSON.stringify(anchor)}`);
  }
}
const confession = g.scenes.find(x => x.id === 'a246');
if (!confession || confession.name !== 'さくら') throw new Error(`a246 mismatch: ${JSON.stringify(confession)}`);
// doubt の型前提を検証（a49 は両選択とも doubt を明示代入、a197・a232 と独立）
const a49 = g.scenes.find(x => x.id === 'a49');
if (!a49 || a49.choice[0].set.doubt !== 1 || a49.choice[1].set.doubt !== 0) {
  throw new Error(`a49 set mismatch: ${JSON.stringify(a49 && a49.choice)}`);
}
const a197 = g.scenes.find(x => x.id === 'a197');
if (!a197 || a197.choice[0].set.trust !== 3 || a197.choice[1].set.trust !== 1 ||
    a197.choice[0].set.doubt !== undefined || a197.choice[1].set.doubt !== undefined) {
  throw new Error(`a197 set mismatch: ${JSON.stringify(a197 && a197.choice)}`);
}
const a232 = g.scenes.find(x => x.id === 'a232');
if (!a232 || a232.choice[0].set.film !== 1 || a232.choice[1].set.film !== 0 ||
    a232.choice[0].set.doubt !== undefined || a232.choice[1].set.doubt !== undefined) {
  throw new Error(`a232 set mismatch: ${JSON.stringify(a232 && a232.choice)}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'a959')) throw new Error('id collision: a959');

g.scenes.find(x => x.id === 'a908').jump = 'a959';
g.scenes.find(x => x.id === 'a915').jump = 'a959';
g.scenes.push({ id: 'a959', branch: { flag: 'doubt', min: 1, then: 'a960', else: 'a966' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: a908/a915 -> a959(branch doubt>=1) -> a960..a965 / a966..a972 -> a246 (14 new nodes)');
