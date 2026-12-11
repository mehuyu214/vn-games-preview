// W2 質的改善：セレナ編の選択 e146 にフラグ serious と後段の回収を与える
// 診断（2026-12-12 07:46 ラン）：前ラン候補の続き。セレナ編の love は
// 代入仕様のため e146「宣言する『本気です』／笑って流す『演技ですよ』」
// （love:3／setなし）は e173・e204 以降の選択に上書きされ、回収分岐も
// accept（e918、本音の選択直前）・honest（e905、約束直前）のみで、
// アランの前で本気と宣言した／演技だと笑って流した経験が、告白の選択
// e204 へ接続していなかった。
// 対応：e146 に set {love:3, serious:1} / {serious:0} を併設し
// （love の終盤判定 e235 は不変、既存セーブ互換も維持）、
// e493 の jump を branch e936 へ付け替えて e204 の直前に回収分岐を挿入。
// serious>=1 なら「あの日、本気ですと言ってくださった。演技のつもりが、
// 本物になりました。だから今、聞かせてください」、else なら「あの日、
// 演技ですよと笑って流されましたあの笑顔が、ずっと胸に残って。
// だから今、本当のことを」と、どちらの選択も告白する／言えない選択の
// 前段として回収する。GOOD/NORMAL 分岐 e235 より前の共通ルートのため
// 両方に効く。accept 回収（e918）・honest 回収（e905）とは場面を分けた。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_serena_serious_callback_e936.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

// [id, name, text, jump]
const THEN = [
  ['e937', 'セレナ', 'あの日、', 'e938'],
  ['e938', 'セレナ', '本気ですと', 'e939'],
  ['e939', 'セレナ', '言ってくださった。', 'e940'],
  ['e940', 'セレナ', '演技のつもりが、', 'e941'],
  ['e941', 'セレナ', '本物になりました。', 'e942'],
  ['e942', 'セレナ', 'だから今、', 'e943'],
  ['e943', 'セレナ', '聞かせてください。', 'e204'],
];
const ELSE = [
  ['e944', 'セレナ', 'あの日、', 'e945'],
  ['e945', 'セレナ', '演技ですよと', 'e946'],
  ['e946', 'セレナ', '笑って流されました', 'e947'],
  ['e947', 'セレナ', 'あの笑顔が、', 'e948'],
  ['e948', 'セレナ', 'ずっと胸に残って。', 'e949'],
  ['e949', 'セレナ', 'だから今、', 'e950'],
  ['e950', 'セレナ', '本当のことを。', 'e204'],
];

const choice = g.scenes.find(x => x.id === 'e146');
if (!choice || !choice.choice) throw new Error('choice not found: e146');
if (choice.choice[0].jump !== 'e147' || choice.choice[1].jump !== 'e152') {
  throw new Error(`e146 jumps mismatch: ${JSON.stringify(choice.choice)}`);
}
if (JSON.stringify(choice.choice[0].set) !== '{"love":3}' || choice.choice[1].set) {
  throw new Error(`e146 set mismatch: ${JSON.stringify(choice.choice)}`);
}
const anchor = g.scenes.find(x => x.id === 'e493');
if (!anchor) throw new Error('anchor not found: e493');
if (anchor.jump !== 'e204') throw new Error(`e493.jump mismatch: ${anchor.jump}`);
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'e936')) throw new Error('id collision: e936');

choice.choice[0].set = { love: 3, serious: 1 };
choice.choice[1].set = { serious: 0 };
anchor.jump = 'e936';
g.scenes.push({ id: 'e936', branch: { flag: 'serious', min: 1, then: 'e937', else: 'e944' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e146 set serious, e493 -> e936(branch serious) -> e937..e943 / e944..e950 -> e204 (15 new nodes)');
