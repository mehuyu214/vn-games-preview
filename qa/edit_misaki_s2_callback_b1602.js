// W2 質的改善：美咲編の選択 b108（s2）に傘の返し方を選ぶ直前の回収分岐 b1602 を与える
// 診断（2026-12-12 13:46 ラン）：前ラン（美咲 s1 回収）の続きとして
// 判定フラグの台詞回収を展開する。美咲編では ask/seek/s1 に台詞回収分岐が
// ある一方、選択 b108「落とし物の台帳を調べるのを手伝う（s2:1）／今日は
// 棚卸しを優先する（s2:0）」の s2 は GOOD/NORMAL 判定 b214/b216 に使われる
// のみで、台帳を一緒に調べた経験も、棚卸しを先にして約束どおり後で二人で
// 見た経験も、相沢の正体が分かり傘の返し方を選ぶ b191 へ接続していなかった。
// 対応：b190 の末尾 b425 の jump を branch b1602 へ付け替え、b191 の直前に
// 回収分岐を挿入。s2>=1 なら「あの日、台帳を一緒に調べてくれた。五年分の
// 埃の中から、答えが見つかった。だから今度は、傘を返す番だね」、else なら
// 「あの日、棚卸しを先にしてくれた。約束どおり、後で二人で台帳を見た。
// 仕事を守る優しさが、今の答えに繋がったんだね」と回収して b191 へ合流する。
// 判定前の共通ルートのため両分岐とも到達可能で、s2 の判定条件・既存セーブ
// 互換は不変。台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_misaki_s2_callback_b1602.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'misaki');

// [id, name, text, jump]
const THEN = [
  ['b1603', '美咲', 'あの日、台帳を', 'b1604'],
  ['b1604', '美咲', '一緒に調べて', 'b1605'],
  ['b1605', '美咲', 'くれた。', 'b1606'],
  ['b1606', '美咲', '五年分の埃の', 'b1607'],
  ['b1607', '美咲', '中から、', 'b1608'],
  ['b1608', '美咲', '答えが', 'b1609'],
  ['b1609', '美咲', '見つかった。', 'b1610'],
  ['b1610', '美咲', 'だから今度は、', 'b1611'],
  ['b1611', '美咲', '傘を返す番だね。', 'b191'],
];
const ELSE = [
  ['b1612', '美咲', 'あの日、棚卸しを', 'b1613'],
  ['b1613', '美咲', '先にしてくれた。', 'b1614'],
  ['b1614', '美咲', '約束どおり、', 'b1615'],
  ['b1615', '美咲', '後で二人で', 'b1616'],
  ['b1616', '美咲', '台帳を見た。', 'b1617'],
  ['b1617', '美咲', '仕事を守る', 'b1618'],
  ['b1618', '美咲', '優しさが、', 'b1619'],
  ['b1619', '美咲', '今の答えに', 'b1620'],
  ['b1620', '美咲', '繋がったんだね。', 'b191'],
];

const choice = g.scenes.find(x => x.id === 'b108');
if (!choice || !choice.choice) throw new Error('choice not found: b108');
if (JSON.stringify(choice.choice[0].set) !== '{"s2":1}' ||
    JSON.stringify(choice.choice[1].set) !== '{"s2":0}') {
  throw new Error(`b108 set mismatch: ${JSON.stringify(choice.choice)}`);
}
for (const gid of ['b214', 'b216']) {
  const gate = g.scenes.find(x => x.id === gid);
  if (!gate || !gate.branch || gate.branch.flag !== 's2' || gate.branch.min !== 1) {
    throw new Error(`${gid} branch mismatch: ${JSON.stringify(gate)}`);
  }
}
const anchor = g.scenes.find(x => x.id === 'b425');
if (!anchor || anchor.jump !== 'b191') throw new Error(`b425.jump mismatch: ${anchor && anchor.jump}`);
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'b1602')) throw new Error('id collision: b1602');

anchor.jump = 'b1602';
g.scenes.push({ id: 'b1602', branch: { flag: 's2', min: 1, then: 'b1603', else: 'b1612' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: b425 -> b1602(branch s2) -> b1603..b1611 / b1612..b1620 -> b191 (19 new nodes)');
