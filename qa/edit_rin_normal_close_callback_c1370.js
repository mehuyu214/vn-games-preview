// W2 質的改善：凛編 NORMAL ルートに close の回収分岐 c1370 を与える
// 診断（2026-12-13 09:46 ラン）：前ラン候補「副次フラグのエンディング
// 回収：凛 close・open、優奈 handed/together/ledger/invite/plan、セレナ
// honest/accept/serious/truth/confess/promise のうち、エンディング場面
// と接続できるものから」に対応。凛編 close（c126「肩を貸して、仮眠
// させる（close:1）／熱いコーヒーを淹れて起こす（close:0）」）の回収
// c1276 は判定前（c787→c1276→c228）で「だから今夜、話したいの」と
// 前向きに回収するのみで、エンディングでは二度と回収されない。
// NORMAL ルートの駅のホームでは、凛は「私は行くわ」（c777）と告げ、
// 時計を取り出して「最初の夜は、あと47分、でしたね」「今は、あと
// 3分よ」（c1253-c1257）とあの再実験の夜を振り返る。close の選択は
// まさにその夜（午前0時過ぎ、再実験7割の場面 c120-c126）の出来事で
// あり、close=1（肩を貸され三十分眠れた型）は「人に頼れたのに言葉は
// 残せなかった」、close=0（熱いコーヒーで起きていられた型）は
// 「支えられて起きていられたのに言葉は残せなかった」として、どちらも
// 「言えなかった言葉が、喉の奥で固まっていた」（c287）NORMAL の別れ
// と直接接続できる。
// 対応：凛の「私は行くわ。」c777 の直後・時計を取り出す地の文 c1247
// の直前に close 回収を挿入する（あの夜を思い出す凛自身の言葉として
// 置き、直後の「最初の夜は、あと47分」へ自然につなげる）。
// close>=1 なら「あの夜、肩を貸してくれた。三十分、眠れたの。人に
// 頼れたのに、言葉は残せなかった。」、else なら「あの夜、熱い
// コーヒーを淹れてくれた。起きていられたのに、言葉は残せなかった。」
// と回収して c1247 へ合流。判定前の close 回収 c1276・guard 回収
// c1354（並木道）・stand/join 型区別 c1334 とは場面を分けた（こちらは
// 駅のホーム、時計の場面の直前）。判定条件・既存セーブ互換は不変
// （close は stand/join と独立で NORMAL でも 0/1 両到達）。台詞
// ノードは9字以内（検証付き）。全員成人・合意ありは維持。R18なし。
// 既存ノードID不変。
// 使い方: node qa/edit_rin_normal_close_callback_c1370.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

const THEN = [
  ['c1371', '凛', 'あの夜、肩を', 'c1372'],
  ['c1372', '凛', '貸してくれた。', 'c1373'],
  ['c1373', '凛', '三十分、眠れたの。', 'c1374'],
  ['c1374', '凛', '人に頼れたのに、', 'c1375'],
  ['c1375', '凛', '言葉は残せ', 'c1376'],
  ['c1376', '凛', 'なかった。', 'c1247'],
];
const ELSE = [
  ['c1377', '凛', 'あの夜、熱い', 'c1378'],
  ['c1378', '凛', 'コーヒーを', 'c1379'],
  ['c1379', '凛', '淹れてくれた。', 'c1380'],
  ['c1380', '凛', '起きていられた', 'c1381'],
  ['c1381', '凛', 'のに、言葉は', 'c1382'],
  ['c1382', '凛', '残せなかった。', 'c1247'],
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
// 挿入点 c777（凛「私は行くわ。」、jump で c1247 へ）
const anchor = g.scenes.find(x => x.id === 'c777');
if (!anchor || anchor.jump !== 'c1247' || anchor.name !== '凛' ||
    anchor.text !== '私は行くわ。') {
  throw new Error(`c777 mismatch: ${JSON.stringify(anchor)}`);
}
// 合流点 c1247（時計を取り出す地の文）
const merge = g.scenes.find(x => x.id === 'c1247');
if (!merge || merge.name !== '' || !merge.text.startsWith('凛はコートのポケットから')) {
  throw new Error(`c1247 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の close 回収 c1276
const closeCb = g.scenes.find(x => x.id === 'c1276');
if (!closeCb || !closeCb.branch || closeCb.branch.flag !== 'close' || closeCb.branch.min !== 1 ||
    closeCb.branch.then !== 'c1277' || closeCb.branch.else !== 'c1284') {
  throw new Error(`c1276 branch mismatch: ${JSON.stringify(closeCb)}`);
}
// close の型前提を検証（c126 は両選択とも close を明示代入、close の設定箇所は c126 のみ）
const c126 = g.scenes.find(x => x.id === 'c126');
if (!c126 || c126.choice[0].set.close !== 1 || c126.choice[1].set.close !== 0) {
  throw new Error(`c126 set mismatch: ${JSON.stringify(c126 && c126.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'close' in c.set && n.id !== 'c126') throw new Error(`unexpected close setter: ${n.id}`);
  }
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'c1370')) throw new Error('id collision: c1370');

g.scenes.find(x => x.id === 'c777').jump = 'c1370';
g.scenes.push({ id: 'c1370', branch: { flag: 'close', min: 1, then: 'c1371', else: 'c1377' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: c777 -> c1370(branch close>=1) -> c1371..c1376 / c1377..c1382 -> c1247 (13 new nodes)');
