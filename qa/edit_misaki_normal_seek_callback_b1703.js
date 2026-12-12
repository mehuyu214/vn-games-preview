// W2 質的改善：美咲編 NORMAL ルートに seek の回収分岐 b1703 を与える
// 診断（2026-12-13 07:46 ラン）：前ラン候補「副次フラグのエンディング
// 回収：美咲 seek、凛 guard/close/open、優奈 handed/together/ledger/
// invite/plan、セレナ honest/accept/serious/truth/confess/promise の
// うち、エンディング場面と接続できるものから」に対応。美咲編 seek
// （b155「店長に、相沢の連絡先を聞く（seek:1）／店長を信じて、雨を
// 待つ（seek:0）」）の回収 b1575 は判定前で「待つしかなかったから、
// 今ここで会えたんだね」「その答えが、今、ここにいる」と前向きに回収
// するのみで、エンディングでは二度と回収されない。NORMAL ルートでは
// 相沢は傘を受け取らないまま去り、美咲は傘をバックヤードへ戻して
// 「また、預かるから」（b437）と預かり続け、三か月後も「もう来ない
// かもしれない人を、それでも待つ目で」（b257）入口を見ている。
// seek=1（連絡先を聞いたが店長も知らず待つしかなかった型）は「待って
// 会えたのに言葉は出なかった」対比として、seek=0（店長を信じて雨を
// 待つと決めた型）は店長の「それが、あんたの強さだよ」（b712-b1213）を
// 受けた「待つ強さはあったのに言葉は出なかった」対比として、どちらも
// NORMAL の「待つ」結末と直接接続できる。対応：店長の「それしか言え
// なくて」b995 の直後・悠太の独白 b256 の直前に seek 回収を挿入する
// （seek の選択相手が店長であり、店長の言葉への応答として置く）。
// seek>=1 なら「連絡先を、聞いたよね。店長も、知らなかった。待って、
// 会えたのに。言葉は、出なかった。」、else なら「雨を待つって、決めた
// よね。店長を信じて、五年を信じて。待つ強さは、あったのに。言葉は、
// 出なかった。」と美咲自身の言葉で回収して b256 へ合流。ask 回収
// b1684（相沢が去った直後）・組合せ型回収 b1636（三か月後）とは場面を
// 分けた（こちらは店長の言葉の直後、その夜のうち）。判定条件・既存
// セーブ互換は不変（seek は s1/s2/s3 と独立で NORMAL でも 0/1 両
// 到達）。台詞ノードは9字以内（検証付き）。全員成人・合意ありは維持。
// R18なし。既存ノードID不変。
// 使い方: node qa/edit_misaki_normal_seek_callback_b1703.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'misaki');

const THEN = [
  ['b1704', '美咲', '連絡先を、', 'b1705'],
  ['b1705', '美咲', '聞いたよね。', 'b1706'],
  ['b1706', '美咲', '店長も、', 'b1707'],
  ['b1707', '美咲', '知らなかった。', 'b1708'],
  ['b1708', '美咲', '待って、', 'b1709'],
  ['b1709', '美咲', '会えたのに。', 'b1710'],
  ['b1710', '美咲', '言葉は、', 'b1711'],
  ['b1711', '美咲', '出なかった。', 'b256'],
];
const ELSE = [
  ['b1712', '美咲', '雨を待つって、', 'b1713'],
  ['b1713', '美咲', '決めたよね。', 'b1714'],
  ['b1714', '美咲', '店長を信じて、', 'b1715'],
  ['b1715', '美咲', '五年を信じて。', 'b1716'],
  ['b1716', '美咲', '待つ強さは、', 'b1717'],
  ['b1717', '美咲', 'あったのに。', 'b1718'],
  ['b1718', '美咲', '言葉は、', 'b1719'],
  ['b1719', '美咲', '出なかった。', 'b256'],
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
// 挿入点 b995（店長「それしか言えなくて」、jump で b256 へ）
const anchor = g.scenes.find(x => x.id === 'b995');
if (!anchor || anchor.jump !== 'b256' || anchor.name !== '店長' ||
    anchor.text !== 'それしか言えなくて') {
  throw new Error(`b995 mismatch: ${JSON.stringify(anchor)}`);
}
// 判定前の seek 回収 b1575
const seekCb = g.scenes.find(x => x.id === 'b1575');
if (!seekCb || !seekCb.branch || seekCb.branch.flag !== 'seek' || seekCb.branch.min !== 1 ||
    seekCb.branch.then !== 'b1576' || seekCb.branch.else !== 'b1582') {
  throw new Error(`b1575 branch mismatch: ${JSON.stringify(seekCb)}`);
}
// seek の型前提を検証（b155 は両選択とも seek を明示代入、seek の設定箇所は b155 のみ）
const b155 = g.scenes.find(x => x.id === 'b155');
if (!b155 || b155.choice[0].set.seek !== 1 || b155.choice[1].set.seek !== 0) {
  throw new Error(`b155 set mismatch: ${JSON.stringify(b155 && b155.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'seek' in c.set && n.id !== 'b155') throw new Error(`unexpected seek setter: ${n.id}`);
  }
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'b1703')) throw new Error('id collision: b1703');

g.scenes.find(x => x.id === 'b995').jump = 'b1703';
g.scenes.push({ id: 'b1703', branch: { flag: 'seek', min: 1, then: 'b1704', else: 'b1712' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: b995 -> b1703(branch seek>=1) -> b1704..b1711 / b1712..b1719 -> b256 (17 new nodes)');
