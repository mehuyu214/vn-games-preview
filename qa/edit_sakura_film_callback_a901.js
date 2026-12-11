// W2 質的改善：桜編の選択肢フラグ film に後段の回収を与える
// 診断（2026-12-11 20:46 ラン）：全5作品で choice が set するフラグと
// branch が参照するフラグを突き合わせたところ、未参照は桜 todo/film
// のみ（他作品は全て分岐に使用済み）。今回は film を対応する。
// 対応：a232「フィルムは藤堂家へ返す／館に保管し、二人で守る」の回収を、
// 個展を越えた告白直前 a245「閉館後のギャラリー…二人きりになった」と
// a246「悠太。わたし、」の間に挿入する。a245 は jump なしで次ノードへ
// 進むため、a245.jump を branch ノード a901 へ向け、film>=1 なら
// 「フィルム、返してよかったね」「藤堂さんの家で大事にされる」、
// else なら「フィルム、ここで守っていこう」「金庫の鍵は二人で持とう」と、
// どちらの選択も彼女が今告白できる理由として回収して a246 へ合流する。
// 共通ルートのため GOOD/NORMAL 両方に効く。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_sakura_film_callback_a901.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

// [id, name, text, jump]
const THEN = [
  ['a902', 'さくら', 'フィルム、返して', 'a903'],
  ['a903', 'さくら', 'よかったね', 'a904'],
  ['a904', 'さくら', '藤堂さんの家で', 'a905'],
  ['a905', 'さくら', '大事にされる', 'a906'],
  ['a906', 'さくら', 'おじいちゃんも', 'a907'],
  ['a907', 'さくら', 'きっと喜ぶ', 'a908'],
  ['a908', 'さくら', 'だから言える', 'a246'],
];
const ELSE = [
  ['a909', 'さくら', 'フィルム、ここで', 'a910'],
  ['a910', 'さくら', '守っていこう', 'a911'],
  ['a911', 'さくら', '金庫の鍵は', 'a912'],
  ['a912', 'さくら', '二人で持とう', 'a913'],
  ['a913', 'さくら', 'おじいちゃんも', 'a914'],
  ['a914', 'さくら', 'きっと喜ぶ', 'a915'],
  ['a915', 'さくら', 'だから言える', 'a246'],
];

const anchor = g.scenes.find(x => x.id === 'a245');
if (!anchor) throw new Error('anchor not found: a245');
if (anchor.jump) throw new Error(`a245.jump mismatch: ${anchor.jump}`);
const idx = g.scenes.indexOf(anchor);
if (!g.scenes[idx + 1] || g.scenes[idx + 1].id !== 'a246') {
  throw new Error(`a245 next mismatch: ${g.scenes[idx + 1] && g.scenes[idx + 1].id}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'a901')) throw new Error('id collision: a901');

anchor.jump = 'a901';
g.scenes.push({ id: 'a901', branch: { flag: 'film', min: 1, then: 'a902', else: 'a909' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: a245 -> a901(branch film) -> a902..a908 / a909..a915 -> a246 (15 new nodes)');
