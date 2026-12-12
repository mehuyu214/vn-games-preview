// W2 質的改善：美咲編 NORMAL ルートに ask の回収分岐 b1684 を与える
// 診断（2026-12-13 06:46 ラン）：前ラン候補「副次フラグのエンディング
// 回収：美咲 ask/seek、凛 guard/close/open、優奈 handed/together/
// ledger/invite/plan、セレナ honest/accept/serious/truth/confess/
// promise のうち、エンディング場面と接続できるものから」に対応。
// 美咲編 ask（b67「美咲に、傘のことを聞いてみる（ask:1）／何も聞かず、
// 夜勤を続ける（ask:0）」）の回収 b1560 は判定前（b1560→b209）で
// 「だから、今言える」と前向きに回収するのみで、エンディングでは
// 二度と回収されない。NORMAL ルートでは相沢は傘を受け取らないまま
// 去り（b251）、美咲は「五年待って、何も言えなかった」（b252-b716）と
// 傘をバックヤードへ戻す。ask=1（あの雨の夜、傘のことを聞かれた型）は
// あの時も言えず今日も言えなかった対比として、ask=0（何も聞かず沈黙を
// 守られた型）は守られた沈黙の先でも言えなかった対比として、どちらも
// 「預かったままの傘」と直接接続できる。対応：相沢が去った直後の地の文
// b251 に jump を付け、美咲の「……わたし、」b252 の直前に ask 回収を
// 挿入する。ask>=1 なら「あの雨の夜、傘のこと、聞いてくれたね。あの
// 時も、言えなくて。今日も、言えなかった。傘は、まだここにある。」、
// else なら「あの雨の夜、何も聞かずにいてくれたね。沈黙を、守って
// くれた。なのに、私は言えなかった。傘は、まだここにある。」と美咲
// 自身の言葉で回収して b252 へ合流。三か月後の組合せ型回収 b1636 とは
// 場面を分けた（こちらは去った直後の夜）。判定条件・既存セーブ互換は
// 不変（ask は s1/s2/s3 と独立で NORMAL でも 0/1 両到達）。台詞ノードは
// 9字以内（検証付き）。全員成人・合意ありは維持。R18なし。既存ノード
// ID不変。
// 使い方: node qa/edit_misaki_normal_ask_callback_b1684.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'misaki');

const THEN = [
  ['b1685', '美咲', 'あの雨の夜、', 'b1686'],
  ['b1686', '美咲', '傘のこと、', 'b1687'],
  ['b1687', '美咲', '聞いてくれたね。', 'b1688'],
  ['b1688', '美咲', 'あの時も、', 'b1689'],
  ['b1689', '美咲', '言えなくて。', 'b1690'],
  ['b1690', '美咲', '今日も、', 'b1691'],
  ['b1691', '美咲', '言えなかった。', 'b1692'],
  ['b1692', '美咲', '傘は、まだ', 'b1693'],
  ['b1693', '美咲', 'ここにある。', 'b252'],
];
const ELSE = [
  ['b1694', '美咲', 'あの雨の夜、', 'b1695'],
  ['b1695', '美咲', '何も聞かずに', 'b1696'],
  ['b1696', '美咲', 'いてくれたね。', 'b1697'],
  ['b1697', '美咲', '沈黙を、', 'b1698'],
  ['b1698', '美咲', '守ってくれた。', 'b1699'],
  ['b1699', '美咲', 'なのに、私は', 'b1700'],
  ['b1700', '美咲', '言えなかった。', 'b1701'],
  ['b1701', '美咲', '傘は、まだ', 'b1702'],
  ['b1702', '美咲', 'ここにある。', 'b252'],
];

// 判定ゲート b213-b217（s1/s2/s3 のうち2つ以上で GOOD b218、他は NORMAL b245）
const gateExpect = {
  b213: { flag: 's1', min: 1, then: 'b214', else: 'b216' },
  b214: { flag: 's2', min: 1, then: 'b218', else: 'b215' },
  b215: { flag: 's3', min: 1, then: 'b218', else: 'b245' },
  b216: { flag: 's2', min: 1, then: 'b217', else: 'b245' },
  b217: { flag: 's3', min: 1, then: 'b218', else: 'b245' },
};
for (const [id, exp] of Object.entries(gateExpect)) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !n.branch || n.branch.flag !== exp.flag || n.branch.min !== exp.min ||
      n.branch.then !== exp.then || n.branch.else !== exp.else) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n)}`);
  }
}
// 挿入点 b251（相沢が去った直後の地の文、jump なしで b252 へ落ちる）
const anchor = g.scenes.find(x => x.id === 'b251');
if (!anchor || anchor.jump !== undefined || anchor.name !== '' ||
    !anchor.text.startsWith('タクシーは雨の中へ消えた')) {
  throw new Error(`b251 mismatch: ${JSON.stringify(anchor)}`);
}
const idx251 = g.scenes.findIndex(x => x.id === 'b251');
if (g.scenes[idx251 + 1].id !== 'b252') throw new Error('b251 fallthrough is not b252');
// 判定前の ask 回収 b1560
const askCb = g.scenes.find(x => x.id === 'b1560');
if (!askCb || !askCb.branch || askCb.branch.flag !== 'ask' || askCb.branch.min !== 1 ||
    askCb.branch.then !== 'b1561' || askCb.branch.else !== 'b1568') {
  throw new Error(`b1560 branch mismatch: ${JSON.stringify(askCb)}`);
}
// ask の型前提を検証（b67 は両選択とも ask を明示代入、ask の設定箇所は b67 のみ）
const b67 = g.scenes.find(x => x.id === 'b67');
if (!b67 || b67.choice[0].set.ask !== 1 || b67.choice[1].set.ask !== 0) {
  throw new Error(`b67 set mismatch: ${JSON.stringify(b67 && b67.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'ask' in c.set && n.id !== 'b67') throw new Error(`unexpected ask setter: ${n.id}`);
  }
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'b1684')) throw new Error('id collision: b1684');

g.scenes.find(x => x.id === 'b251').jump = 'b1684';
g.scenes.push({ id: 'b1684', branch: { flag: 'ask', min: 1, then: 'b1685', else: 'b1694' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: b251 -> b1684(branch ask>=1) -> b1685..b1693 / b1694..b1702 -> b252 (19 new nodes)');
