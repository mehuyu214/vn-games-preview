// W2 質的改善：桜編の最初の選択肢フラグ doubt に後段の回収を与える
// 診断（本ラン着手前）：選択肢の意味を全5作品で診断した。分岐に使われる
// フラグは美咲 s1/s2/s3・優奈 courage・セレナ love は全て使用済みだが、
// 桜は doubt/press/saw/todo/film の5つ、凛は guard/close/open の3つが
// set されるだけで branch から一度も参照されておらず、その選択は直後の
// 場面差分だけで終わっていた。
// 対応：まず桜編 a49「今の嘘、どういうことか聞く／今は聞かず、様子を見る」
// （doubt）の回収を、クライマックスの trust 選択 a197 の直前に挿入する。
// a589「きてくれたから」と a197 の間に branch ノード a856 を置き、
// doubt>=1 なら「あの時、嘘を聞いてくれたね」、else なら「あの時、聞かずに
// 待ってくれたね」と、どちらの選択も彼女の信頼の理由として回収してから
// a197 へ合流する。共通ルートのため GOOD/NORMAL 両方に効く。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_sakura_doubt_callback_a856.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

// [id, name, text, jump]
const THEN = [
  ['a857', 'さくら', 'あの時、嘘を', 'a858'],
  ['a858', 'さくら', '聞いてくれたね', 'a859'],
  ['a859', 'さくら', '逃げずに、', 'a860'],
  ['a860', 'さくら', '向き合ってくれた', 'a861'],
  ['a861', 'さくら', 'だから今、', 'a862'],
  ['a862', 'さくら', 'こうして', 'a863'],
  ['a863', 'さくら', '話せてるの', 'a197'],
];
const ELSE = [
  ['a864', 'さくら', 'あの時、聞かずに', 'a865'],
  ['a865', 'さくら', '待ってくれたね', 'a866'],
  ['a866', 'さくら', '何も言わず、', 'a867'],
  ['a867', 'さくら', '隣にいてくれた', 'a868'],
  ['a868', 'さくら', 'だから今、', 'a869'],
  ['a869', 'さくら', 'こうして', 'a870'],
  ['a870', 'さくら', '話せてるの', 'a197'],
];

const a589 = g.scenes.find(n => n.id === 'a589');
if (!a589) throw new Error('anchor not found');
if (a589.jump !== 'a197') throw new Error(`a589.jump mismatch: ${a589.jump}`);
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'a856')) throw new Error('id collision: a856');

a589.jump = 'a856';
g.scenes.push({ id: 'a856', branch: { flag: 'doubt', min: 1, then: 'a857', else: 'a864' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: a589 -> a856(branch doubt) -> a857..a863 / a864..a870 -> a197 (15 new nodes)');
