// W2 質的改善：セレナ編の選択 e173 にフラグ truth と後段の回収を与える
// 診断（2026-12-12 08:46 ラン）：前ラン候補の続き。セレナ編の love は
// 代入仕様のため e173「本音を言う『認められたい』／教師面する
// 『授業を続けましょう』」（love:4／setなし）は e204・e226 の選択に
// 上書きされ、回収分岐も honest（e905）・accept（e918）・
// serious（e936）のみで、試されていたと知った夜に本音を言った／
// 教師面した経験が、満了日の判定 e235 へ接続していなかった。
// 対応：e173 に set {love:4, truth:1} / {truth:0} を併設し
// （love の終盤判定 e235 は不変、既存セーブ互換も維持）、
// e226 の両選択の合流点 e499・e715 の jump を branch e951 へ
// 付け替えて判定 e235 の直前に回収分岐を挿入。
// truth>=1 なら「あの日、認められたいと本音を言ってくださいました。
// あの言葉が、明日の判定を支えます」、else なら「あの日、授業を
// 続けましょうと教師の顔をなさいました。でも今夜の先生は、
// もう違いますわ」と、どちらの選択も判定の前段として回収する。
// GOOD/NORMAL 分岐 e235 より前の共通ルートのため両方に効く。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_serena_truth_callback_e951.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

// [id, name, text, jump]
const THEN = [
  ['e952', 'セレナ', 'あの日、', 'e953'],
  ['e953', 'セレナ', '認められたいと', 'e954'],
  ['e954', 'セレナ', '本音を言って', 'e955'],
  ['e955', 'セレナ', 'くださいました。', 'e956'],
  ['e956', 'セレナ', 'あの言葉が、', 'e957'],
  ['e957', 'セレナ', '明日の判定を', 'e958'],
  ['e958', 'セレナ', '支えます。', 'e235'],
];
const ELSE = [
  ['e959', 'セレナ', 'あの日、', 'e960'],
  ['e960', 'セレナ', '授業を続けましょう', 'e961'],
  ['e961', 'セレナ', 'と教師の顔を', 'e962'],
  ['e962', 'セレナ', 'なさいました。', 'e963'],
  ['e963', 'セレナ', 'でも今夜の', 'e964'],
  ['e964', 'セレナ', '先生は、もう', 'e965'],
  ['e965', 'セレナ', '違いますわ。', 'e235'],
];

const choice = g.scenes.find(x => x.id === 'e173');
if (!choice || !choice.choice) throw new Error('choice not found: e173');
if (choice.choice[0].jump !== 'e174' || choice.choice[1].jump !== 'e179') {
  throw new Error(`e173 jumps mismatch: ${JSON.stringify(choice.choice)}`);
}
if (JSON.stringify(choice.choice[0].set) !== '{"love":4}' || choice.choice[1].set) {
  throw new Error(`e173 set mismatch: ${JSON.stringify(choice.choice)}`);
}
const anchors = ['e499', 'e715'].map(id => g.scenes.find(x => x.id === id));
for (const a of anchors) {
  if (!a) throw new Error('anchor not found');
  if (a.jump !== 'e235') throw new Error(`${a.id}.jump mismatch: ${a.jump}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'e951')) throw new Error('id collision: e951');

choice.choice[0].set = { love: 4, truth: 1 };
choice.choice[1].set = { truth: 0 };
for (const a of anchors) a.jump = 'e951';
g.scenes.push({ id: 'e951', branch: { flag: 'truth', min: 1, then: 'e952', else: 'e959' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e173 set truth, e499/e715 -> e951(branch truth) -> e952..e958 / e959..e965 -> e235 (15 new nodes)');
