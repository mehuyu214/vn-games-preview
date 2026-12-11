// W2 質的改善：優奈編の選択肢 d122 にフラグ ledger と後段の回収を与える
// 診断（2026-12-11 23:46 ラン）：set を一切持たない選択肢が3件あった
// （美咲 b67・b155、優奈 d122）。b67・b155 は前2ランで対応済み。
// d122「あの本の記録を調べたい／園田さんに直接聞きたい」は
// 直後の場面差分だけで終わり、詩集が園田に届いた後に回収されない。
// 対応：d122 に set {ledger:1/0} を追加し、園田が詩集を抱えて
// 頭を下げた直後（d234 → d235 GOOD/NORMAL 分岐）の間に
// branch d1512 を挿入。ledger>=1 なら台帳の記録が祖母の気持ちを
// 教えてくれたと、else なら人の声が祖母の気持ちを届けてくれたと、
// どちらの選択も届いた意味として回収して d235 へ合流する。
// 分岐前の共通ルートのため両方に効く。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_yuna_ledger_callback_d1512.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

// [id, name, text, jump]
const THEN = [
  ['d1513', '優奈', 'あの時、台帳を', 'd1514'],
  ['d1514', '優奈', '調べたいって', 'd1515'],
  ['d1515', '優奈', '言ってくれた。', 'd1516'],
  ['d1516', '優奈', '記録が、祖母の', 'd1517'],
  ['d1517', '優奈', '気持ちを', 'd1518'],
  ['d1518', '優奈', '教えてくれたの。', 'd235'],
];
const ELSE = [
  ['d1519', '優奈', 'あの時、園田さんに', 'd1520'],
  ['d1520', '優奈', '直接聞きたいって', 'd1521'],
  ['d1521', '優奈', '言ってくれた。', 'd1522'],
  ['d1522', '優奈', '人の声が、', 'd1523'],
  ['d1523', '優奈', '祖母の気持ちを', 'd1524'],
  ['d1524', '優奈', '届けてくれたの。', 'd235'],
];

const choice = g.scenes.find(x => x.id === 'd122');
if (!choice || !choice.choice) throw new Error('choice not found: d122');
if (choice.choice.some(o => o.set)) throw new Error('d122 already has set');
if (choice.choice[0].jump !== 'd123' || choice.choice[1].jump !== 'd130') {
  throw new Error(`d122 jumps mismatch: ${JSON.stringify(choice.choice)}`);
}
const anchor = g.scenes.find(x => x.id === 'd234');
if (!anchor) throw new Error('anchor not found: d234');
if (anchor.jump) throw new Error(`d234.jump mismatch: ${anchor.jump}`);
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'd1512')) throw new Error('id collision: d1512');

choice.choice[0].set = { ledger: 1 };
choice.choice[1].set = { ledger: 0 };
anchor.jump = 'd1512';
g.scenes.push({ id: 'd1512', branch: { flag: 'ledger', min: 1, then: 'd1513', else: 'd1519' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: d122 set ledger, d234 -> d1512(branch ledger) -> d1513..d1518 / d1519..d1524 -> d235 (13 new nodes)');
