// W2 質的改善：凛編 NORMAL ルートに guard の回収分岐 c1354 を与える
// 診断（2026-12-13 08:46 ラン）：前ラン候補「副次フラグのエンディング
// 回収：凛 guard（c91 廊下で真壁を追う／研究室に残り凛の作業を支える）
// ・close・open、優奈 handed/together/ledger/invite/plan、セレナ
// honest/accept/serious/truth/confess/promise のうち、エンディング場面
// と接続できるものから」に対応。凛編 guard（c91「廊下で真壁を追い、
// 探りをかわす（guard:1）／研究室に残り、凛の作業を支える（guard:0）」）
// の回収 c1261 は判定前（c1261→c197）で「守る側に回った／作業、支えて
// た。だから今も、隣にいてほしいの」と前向きに回収するのみで、
// エンディングでは二度と回収されない。NORMAL ルートでは凛は他大学の
// ポストへ移り、「あの夜のことは忘れない。でも私たち、全部は話せな
// かったわ、結局。」（c278-c1199）と告げ、悠太も「言えないことが、
// 多すぎました、俺たちには、最後まで。」（c279-c1047）と応える。
// guard=1（真壁を追い探りをかわした型）は「守る側に回って守られたのに
// 全部は話せなかった」対比として、guard=0（研究室に残りコーヒーを
// 淹れて作業を支えた型）は「支えられたのに全部は話せなかった」対比と
// して、どちらも NORMAL の「全部は話せなかった」結末と直接接続できる。
// 対応：悠太の「最後まで。」c1047 の直後・小野寺の見送り場面 c280 の
// 直前に guard 回収を挿入する（「全部は話せなかった」への凛自身の
// 振り返りとして置く）。guard>=1 なら「あの日、廊下で真壁先生を
// 追ってくれた。守る側に、回ってくれた。守られたのに、全部は話せな
// かった。」、else なら「あの日、研究室に残ってくれた。作業を、支えて
// くれた。支えられたのに、全部は話せなかった。」と凛自身の言葉で
// 回収して c280 へ合流。判定前の guard 回収 c1261・stand/join 型区別
// c1334（並木道冒頭）とは場面を分けた（こちらは別れの言葉の直後、
// 見送りの前）。判定条件・既存セーブ互換は不変（guard は stand/join
// と独立で NORMAL でも 0/1 両到達）。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_rin_normal_guard_callback_c1354.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

const THEN = [
  ['c1355', '凛', 'あの日、廊下で', 'c1356'],
  ['c1356', '凛', '真壁先生を', 'c1357'],
  ['c1357', '凛', '追ってくれた。', 'c1358'],
  ['c1358', '凛', '守る側に、', 'c1359'],
  ['c1359', '凛', '回ってくれた。', 'c1360'],
  ['c1360', '凛', '守られたのに、', 'c1361'],
  ['c1361', '凛', '全部は話', 'c1362'],
  ['c1362', '凛', 'せなかった。', 'c280'],
];
const ELSE = [
  ['c1363', '凛', 'あの日、研究室に', 'c1364'],
  ['c1364', '凛', '残ってくれた。', 'c1365'],
  ['c1365', '凛', '作業を、', 'c1366'],
  ['c1366', '凛', '支えてくれた。', 'c1367'],
  ['c1367', '凛', '支えられたのに、', 'c1368'],
  ['c1368', '凛', '全部は話', 'c1369'],
  ['c1369', '凛', 'せなかった。', 'c280'],
];

// 判定ゲート c228-c229（stand>=1 かつ join>=1 で GOOD c230、他は NORMAL c270）
const gateExpect = {
  c228: { flag: 'stand', min: 1, then: 'c229', else: 'c270' },
  c229: { flag: 'join', min: 1, then: 'c230', else: 'c270' },
};
for (const [id, exp] of Object.entries(gateExpect)) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !n.branch || n.branch.flag !== exp.flag || n.branch.min !== exp.min ||
      n.branch.then !== exp.then || n.branch.else !== exp.else) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n)}`);
  }
}
// 挿入点 c1047（悠太「最後まで。」、jump で c280 へ）
const anchor = g.scenes.find(x => x.id === 'c1047');
if (!anchor || anchor.jump !== 'c280' || anchor.name !== '悠太' ||
    anchor.text !== '最後まで。') {
  throw new Error(`c1047 mismatch: ${JSON.stringify(anchor)}`);
}
// 合流点 c280（小野寺「せ、先輩！　本当に」）
const merge = g.scenes.find(x => x.id === 'c280');
if (!merge || merge.name !== '小野寺' || merge.text !== 'せ、先輩！　本当に') {
  throw new Error(`c280 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の guard 回収 c1261
const guardCb = g.scenes.find(x => x.id === 'c1261');
if (!guardCb || !guardCb.branch || guardCb.branch.flag !== 'guard' || guardCb.branch.min !== 1 ||
    guardCb.branch.then !== 'c1262' || guardCb.branch.else !== 'c1269') {
  throw new Error(`c1261 branch mismatch: ${JSON.stringify(guardCb)}`);
}
// guard の型前提を検証（c91 は両選択とも guard を明示代入、guard の設定箇所は c91 のみ）
const c91 = g.scenes.find(x => x.id === 'c91');
if (!c91 || c91.choice[0].set.guard !== 1 || c91.choice[1].set.guard !== 0) {
  throw new Error(`c91 set mismatch: ${JSON.stringify(c91 && c91.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'guard' in c.set && n.id !== 'c91') throw new Error(`unexpected guard setter: ${n.id}`);
  }
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'c1354')) throw new Error('id collision: c1354');

g.scenes.find(x => x.id === 'c1047').jump = 'c1354';
g.scenes.push({ id: 'c1354', branch: { flag: 'guard', min: 1, then: 'c1355', else: 'c1363' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: c1047 -> c1354(branch guard>=1) -> c1355..c1362 / c1363..c1369 -> c280 (16 new nodes)');
