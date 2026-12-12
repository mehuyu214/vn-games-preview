// W2 質的改善：美咲編の選択 b191（s3）に判定直前の回収分岐 b1621 を与える
// 診断（2026-12-12 14:46 ラン）：前ラン候補の判定フラグ台詞回収の続き。
// 美咲編では ask/seek/s1/s2 に台詞回収分岐がある一方、選択 b191「傘を磨き、
// 感謝の手紙を添えようと提案する（s3:1）／傘はそのまま返すのがいいと言う
// （s3:0）」の s3 は GOOD/NORMAL 判定 b215/b217 に使われるのみで、傘を磨いて
// 手紙を添えた経験も、飾らずそのまま返すと決めた経験も、相沢へ言い出す
// 直前の場面へ接続していなかった。
// 対応：s1 回収分岐（b1588、b1595/b1601 で合流）の直後・判定 b213 の直前に
// branch b1621 を挿入。s3>=1 なら「傘を磨いて、手紙を添えようって言って
// くれた。五年分の言葉、ちゃんと届けられるよ」、else なら「傘はそのまま
// 返そうって言ってくれた。飾らない言葉で、ちゃんと伝えられるよ」と回収
// して b213 へ合流する。判定前の共通ルートのため両分岐とも到達可能で、
// s3 の判定条件・既存セーブ互換は不変。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_misaki_s3_callback_b1621.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'misaki');

const THEN = [
  ['b1622', '美咲', '傘を磨いて、', 'b1623'],
  ['b1623', '美咲', '手紙を添えよう', 'b1624'],
  ['b1624', '美咲', 'って言って', 'b1625'],
  ['b1625', '美咲', 'くれた。', 'b1626'],
  ['b1626', '美咲', '五年分の言葉、', 'b1627'],
  ['b1627', '美咲', 'ちゃんと', 'b1628'],
  ['b1628', '美咲', '届けられるよ。', 'b213'],
];
const ELSE = [
  ['b1629', '美咲', '傘はそのまま', 'b1630'],
  ['b1630', '美咲', '返そうって', 'b1631'],
  ['b1631', '美咲', '言ってくれた。', 'b1632'],
  ['b1632', '美咲', '飾らない', 'b1633'],
  ['b1633', '美咲', '言葉で、', 'b1634'],
  ['b1634', '美咲', 'ちゃんと', 'b1635'],
  ['b1635', '美咲', '伝えられるよ。', 'b213'],
];

const choice = g.scenes.find(x => x.id === 'b191');
if (!choice || !choice.choice) throw new Error('choice not found: b191');
if (JSON.stringify(choice.choice[0].set) !== '{"s3":1}' ||
    JSON.stringify(choice.choice[1].set) !== '{"s3":0}') {
  throw new Error(`b191 set mismatch: ${JSON.stringify(choice.choice)}`);
}
for (const gid of ['b215', 'b217']) {
  const gate = g.scenes.find(x => x.id === gid);
  if (!gate || !gate.branch || gate.branch.flag !== 's3' || gate.branch.min !== 1) {
    throw new Error(`${gid} branch mismatch: ${JSON.stringify(gate)}`);
  }
}
const anchors = ['b1595', 'b1601'].map(id => g.scenes.find(x => x.id === id));
for (const a of anchors) {
  if (!a || a.jump !== 'b213') throw new Error(`${a && a.id}.jump mismatch: ${a && a.jump}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'b1621')) throw new Error('id collision: b1621');

for (const a of anchors) a.jump = 'b1621';
g.scenes.push({ id: 'b1621', branch: { flag: 's3', min: 1, then: 'b1622', else: 'b1629' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: b1595/b1601 -> b1621(branch s3) -> b1622..b1628 / b1629..b1635 -> b213 (15 new nodes)');
