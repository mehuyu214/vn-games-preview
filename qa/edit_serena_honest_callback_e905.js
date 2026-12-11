// W2 質的改善：セレナ編の最初の選択 e50 にフラグ honest と後段の回収を与える
// 診断（2026-12-12 01:46 ラン）：全5作品の選択肢28件を再計測したところ、
// セレナ編は回収分岐が皆無（branch は love の e235 のみ）で、しかも
// love は代入仕様のため e50/e115/e146 の初期選択は後の選択に上書きされ、
// 終盤の「嘘なしで向き合います」の約束（e226）にも接続していなかった。
// 対応：e50 に set {love:1, honest:1} / {honest:0} を併設し（love の
// 終盤判定は不変、既存セーブ互換も維持）、約束の選択 e226 の直前
// （e794 → e226）の間に branch e905 を挿入。honest>=1 なら「なぜ隠すのか
// 聞いてくれた、あの正直さが嘘をほどいた」、else なら e59 の「優しい嘘」を
// 受けて「何も見なかったことにしてくれた、あの優しい嘘が守ってくれた」と、
// どちらの選択も約束の前段として回収して e226 へ合流する。
// GOOD/NORMAL 分岐 e235 より前の共通ルートのため両方に効く。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_serena_honest_callback_e905.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

// [id, name, text, jump]
const THEN = [
  ['e906', 'セレナ', '最初の日、なぜ', 'e907'],
  ['e907', 'セレナ', '隠すのかと', 'e908'],
  ['e908', 'セレナ', '聞いてくれた。', 'e909'],
  ['e909', 'セレナ', 'あの正直さが、', 'e910'],
  ['e910', 'セレナ', 'わたくしの', 'e911'],
  ['e911', 'セレナ', '嘘をほどいたの。', 'e226'],
];
const ELSE = [
  ['e912', 'セレナ', '最初の日、何も', 'e913'],
  ['e913', 'セレナ', '見なかったことに', 'e914'],
  ['e914', 'セレナ', 'してくれた。', 'e915'],
  ['e915', 'セレナ', 'あの優しい嘘が、', 'e916'],
  ['e916', 'セレナ', 'わたくしを', 'e917'],
  ['e917', 'セレナ', '守ってくれたの。', 'e226'],
];

const choice = g.scenes.find(x => x.id === 'e50');
if (!choice || !choice.choice) throw new Error('choice not found: e50');
if (choice.choice[0].jump !== 'e51' || choice.choice[1].jump !== 'e58') {
  throw new Error(`e50 jumps mismatch: ${JSON.stringify(choice.choice)}`);
}
if (JSON.stringify(choice.choice[0].set) !== '{"love":1}' || choice.choice[1].set) {
  throw new Error(`e50 set mismatch: ${JSON.stringify(choice.choice)}`);
}
const anchor = g.scenes.find(x => x.id === 'e794');
if (!anchor) throw new Error('anchor not found: e794');
if (anchor.jump !== 'e226') throw new Error(`e794.jump mismatch: ${anchor.jump}`);
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'e905')) throw new Error('id collision: e905');

choice.choice[0].set = { love: 1, honest: 1 };
choice.choice[1].set = { honest: 0 };
anchor.jump = 'e905';
g.scenes.push({ id: 'e905', branch: { flag: 'honest', min: 1, then: 'e906', else: 'e912' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e50 set honest, e794 -> e905(branch honest) -> e906..e911 / e912..e917 -> e226 (13 new nodes)');
