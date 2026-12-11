// W2 質的改善：セレナ編の選択 e115 にフラグ accept と後段の回収を与える
// 診断（2026-12-12 06:46 ラン）：前ラン候補の続き。セレナ編の love は
// 代入仕様のため e115「引き受ける『やりましょう』／断る『教師の立場では
// 無理です』」（love:2／setなし）は e146・e173 以降の選択に上書きされ、
// 回収分岐も honest（e905、約束直前）のみで、偽装婚約を引き受けた／
// 一度断ってから一回だけと折れた経験が、審査の真相が明かされる場面
// （e157-e172）直後の本音の選択 e173 へ接続していなかった。
// 対応：e115 に set {love:2, accept:1} / {accept:0} を併設し
// （love の終盤判定 e235 は不変、既存セーブ互換も維持）、
// e338「当然ですわよね。」の jump を branch e918 へ付け替えて
// e173 の直前に回収分岐を挿入。accept>=1 なら「あの日、やりましょうと
// 言ってくださった。生徒のピンチだからと。あの言葉が、わたくしを
// ここまで連れて来たのですわ」、else なら「あの日、最初は断られましたわ。
// 教師の立場では、無理だと。それでも、一回だけと、手を差し伸べて
// くださった」と、どちらの選択も本音を言う／教師面する選択の前段として
// 回収する。GOOD/NORMAL 分岐 e235 より前の共通ルートのため両方に効く。
// honest 回収（e905、約束直前）とは場面を分けた。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_serena_accept_callback_e918.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

// [id, name, text, jump]
const THEN = [
  ['e919', 'セレナ', 'あの日、', 'e920'],
  ['e920', 'セレナ', 'やりましょうと', 'e921'],
  ['e921', 'セレナ', '言ってくださった。', 'e922'],
  ['e922', 'セレナ', '生徒のピンチ', 'e923'],
  ['e923', 'セレナ', 'だからと。', 'e924'],
  ['e924', 'セレナ', 'あの言葉が、', 'e925'],
  ['e925', 'セレナ', 'わたくしを', 'e926'],
  ['e926', 'セレナ', 'ここまで連れて', 'e927'],
  ['e927', 'セレナ', '来たのですわ。', 'e173'],
];
const ELSE = [
  ['e928', 'セレナ', 'あの日、最初は', 'e929'],
  ['e929', 'セレナ', '断られましたわ。', 'e930'],
  ['e930', 'セレナ', '教師の立場では、', 'e931'],
  ['e931', 'セレナ', '無理だと。', 'e932'],
  ['e932', 'セレナ', 'それでも、', 'e933'],
  ['e933', 'セレナ', '一回だけと、', 'e934'],
  ['e934', 'セレナ', '手を差し伸べて', 'e935'],
  ['e935', 'セレナ', 'くださった。', 'e173'],
];

const choice = g.scenes.find(x => x.id === 'e115');
if (!choice || !choice.choice) throw new Error('choice not found: e115');
if (choice.choice[0].jump !== 'e116' || choice.choice[1].jump !== 'e122') {
  throw new Error(`e115 jumps mismatch: ${JSON.stringify(choice.choice)}`);
}
if (JSON.stringify(choice.choice[0].set) !== '{"love":2}' || choice.choice[1].set) {
  throw new Error(`e115 set mismatch: ${JSON.stringify(choice.choice)}`);
}
const anchor = g.scenes.find(x => x.id === 'e338');
if (!anchor) throw new Error('anchor not found: e338');
if (anchor.jump !== 'e173') throw new Error(`e338.jump mismatch: ${anchor.jump}`);
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'e918')) throw new Error('id collision: e918');

choice.choice[0].set = { love: 2, accept: 1 };
choice.choice[1].set = { accept: 0 };
anchor.jump = 'e918';
g.scenes.push({ id: 'e918', branch: { flag: 'accept', min: 1, then: 'e919', else: 'e928' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e115 set accept, e338 -> e918(branch accept) -> e919..e927 / e928..e935 -> e173 (18 new nodes)');
