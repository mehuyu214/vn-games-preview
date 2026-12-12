// W2 質的改善：セレナ編の選択 e204 にフラグ confess と後段の回収を与える
// 診断（2026-12-12 09:46 ラン）：前ラン候補の続き。セレナ編の love は
// 代入仕様のため e204「告げる『好きです、セレナ』／言えない
// 『……寒くなってきた』」（love:5／setなし）は e226 の選択に
// 上書きされ、回収分岐も honest（e905）・accept（e918）・
// serious（e936）・truth（e951）のみで、告げた／言えなかった経験が、
// 満了日前夜にセレナが悠太の部屋を訪ねる場面 e219 へ接続して
// いなかった。
// 対応：e204 に set {love:5, confess:1} / {confess:0} を併設し
// （love の終盤判定 e235 は不変、既存セーブ互換も維持）、
// e581「グレゴリーさん。」の jump を branch e966 へ付け替えて
// e219 の直前に回収分岐を挿入。
// confess>=1 なら「あの時、好きだと言ってくださった。その言葉が、
// 今夜、わたくしをここへ連れて来たのですわ」、else なら「あの時、
// 寒くなってきたと言われましたわ。でも、その目が、本当のことを
// 言っていました。だから今夜、ここへ来ましたわ」と、どちらの選択も
// 前夜の来訪の理由として回収する。
// GOOD/NORMAL 分岐 e235 より前の共通ルートのため両方に効く。
// honest 回収（e905、約束直前）・truth 回収（e951、判定直前）とは
// 場面を分けた。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_serena_confess_callback_e966.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

// [id, name, text, jump]
const THEN = [
  ['e967', 'セレナ', 'あの時、', 'e968'],
  ['e968', 'セレナ', '好きだと', 'e969'],
  ['e969', 'セレナ', '言ってくださった。', 'e970'],
  ['e970', 'セレナ', 'その言葉が、', 'e971'],
  ['e971', 'セレナ', '今夜、わたくしを', 'e972'],
  ['e972', 'セレナ', 'ここへ連れて', 'e973'],
  ['e973', 'セレナ', '来たのですわ。', 'e219'],
];
const ELSE = [
  ['e974', 'セレナ', 'あの時、', 'e975'],
  ['e975', 'セレナ', '寒くなってきたと', 'e976'],
  ['e976', 'セレナ', '言われましたわ。', 'e977'],
  ['e977', 'セレナ', 'でも、その目が、', 'e978'],
  ['e978', 'セレナ', '本当のことを', 'e979'],
  ['e979', 'セレナ', '言っていました。', 'e980'],
  ['e980', 'セレナ', 'だから今夜、', 'e981'],
  ['e981', 'セレナ', 'ここへ来ましたわ。', 'e219'],
];

const choice = g.scenes.find(x => x.id === 'e204');
if (!choice || !choice.choice) throw new Error('choice not found: e204');
if (choice.choice[0].jump !== 'e205' || choice.choice[1].jump !== 'e211') {
  throw new Error(`e204 jumps mismatch: ${JSON.stringify(choice.choice)}`);
}
if (JSON.stringify(choice.choice[0].set) !== '{"love":5}' || choice.choice[1].set) {
  throw new Error(`e204 set mismatch: ${JSON.stringify(choice.choice)}`);
}
const anchor = g.scenes.find(x => x.id === 'e581');
if (!anchor) throw new Error('anchor not found: e581');
if (anchor.jump !== 'e219') throw new Error(`e581.jump mismatch: ${anchor.jump}`);
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'e966')) throw new Error('id collision: e966');

choice.choice[0].set = { love: 5, confess: 1 };
choice.choice[1].set = { confess: 0 };
anchor.jump = 'e966';
g.scenes.push({ id: 'e966', branch: { flag: 'confess', min: 1, then: 'e967', else: 'e974' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e204 set confess, e581 -> e966(branch confess) -> e967..e973 / e974..e981 -> e219 (16 new nodes)');
