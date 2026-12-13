// W2 質的改善：凛編 NORMAL ルートに open の回収分岐 c1383 を与える
// 診断（2026-12-13 10:46 ラン）：前ラン候補「副次フラグのエンディング
// 回収：凛 open、優奈 handed/together/ledger/invite/plan、セレナ
// honest/accept/serious/truth/confess/promise のうち、エンディング場面
// と接続できるものから」に対応。凛編 open（c160「真壁に、こちらから
// 先に開示する（open:1）／開示せず、発表の場で正面から出す
// （open:0）」）の回収 c1291 は判定前（c1025→c1291→c171）で発表への
// 覚悟として回収するのみで、エンディングでは二度と回収されない。
// NORMAL ルートでは発表は成功し助成金も決まった（c270）が、凛は
// 「全部は話せなかったわ、結局」（c278-c1199）と告げ、悠太も
// 「言いたいことは山ほどあるのに、一つも出てこない」（c285-c841）と
// 内心で嘆く。open=1（真壁へ先に開示し逃げなかった型）は「研究の
// 真実は開示できたのに自分の気持ちは開示できないまま」、open=0
// （発表の場で正面から出した型）は「発表では真実を出せたのに自分の
// 気持ちは開示できないまま」として、どちらも NORMAL の「全部は話せ
// なかった」結末と直接接続できる。
// 対応：高峰教授への礼の直後 c982・悠太の内心 c285 の直前に open
// 回収を挿入する。open>=1 なら「真壁先生には、先に開示できた。
// 怖くても、逃げなかった。なのに、あなたには開示できないまま。」、
// else なら「発表の場では、正面から出せた。真実は、開示できた。
// なのに、あなたには開示できないまま。」と凛自身の言葉で回収して
// c285 へ合流し、直後の悠太の内心と鏡合わせにする。判定前の open
// 回収 c1291・guard 回収 c1354・close 回収 c1370 とは場面を分けた
// （こちらは教授への礼の直後、駅へ向かう前の別れの場面）。判定条件・
// 既存セーブ互換は不変（open は stand/join と独立で NORMAL でも 0/1
// 両到達）。台詞ノードは9字以内（検証付き）。全員成人・合意ありは
// 維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_rin_normal_open_callback_c1383.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

const THEN = [
  ['c1384', '凛', '真壁先生には、', 'c1385'],
  ['c1385', '凛', '先に開示できた。', 'c1386'],
  ['c1386', '凛', '怖くても、', 'c1387'],
  ['c1387', '凛', '逃げなかった。', 'c1388'],
  ['c1388', '凛', 'なのに、あなたには', 'c1389'],
  ['c1389', '凛', '開示できないまま。', 'c285'],
];
const ELSE = [
  ['c1390', '凛', '発表の場では、', 'c1391'],
  ['c1391', '凛', '正面から出せた。', 'c1392'],
  ['c1392', '凛', '真実は、', 'c1393'],
  ['c1393', '凛', '開示できた。', 'c1394'],
  ['c1394', '凛', 'なのに、あなたには', 'c1395'],
  ['c1395', '凛', '開示できないまま。', 'c285'],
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
// 挿入点 c982（凛「ございました。」、jump で c285 へ）
const anchor = g.scenes.find(x => x.id === 'c982');
if (!anchor || anchor.jump !== 'c285' || anchor.name !== '凛' ||
    anchor.text !== 'ございました。') {
  throw new Error(`c982 mismatch: ${JSON.stringify(anchor)}`);
}
// 合流点 c285（悠太の内心「（言いたいことは山」）
const merge = g.scenes.find(x => x.id === 'c285');
if (!merge || merge.name !== '悠太' || !merge.text.startsWith('（言いたいことは山')) {
  throw new Error(`c285 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の open 回収 c1291
const openCb = g.scenes.find(x => x.id === 'c1291');
if (!openCb || !openCb.branch || openCb.branch.flag !== 'open' || openCb.branch.min !== 1 ||
    openCb.branch.then !== 'c1292' || openCb.branch.else !== 'c1299') {
  throw new Error(`c1291 branch mismatch: ${JSON.stringify(openCb)}`);
}
// open の型前提を検証（c160 は両選択とも open を明示代入、open の設定箇所は c160 のみ）
const c160 = g.scenes.find(x => x.id === 'c160');
if (!c160 || c160.choice[0].set.open !== 1 || c160.choice[1].set.open !== 0) {
  throw new Error(`c160 set mismatch: ${JSON.stringify(c160 && c160.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'open' in c.set && n.id !== 'c160') throw new Error(`unexpected open setter: ${n.id}`);
  }
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'c1383')) throw new Error('id collision: c1383');

g.scenes.find(x => x.id === 'c982').jump = 'c1383';
g.scenes.push({ id: 'c1383', branch: { flag: 'open', min: 1, then: 'c1384', else: 'c1390' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: c982 -> c1383(branch open>=1) -> c1384..c1389 / c1390..c1395 -> c285 (13 new nodes)');
