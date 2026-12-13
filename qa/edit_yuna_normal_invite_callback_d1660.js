// W2 質的改善：優奈編 NORMAL ルートに invite の回収分岐 d1660 を与える
// 診断（2026-12-13 14:46 ラン）：前ラン候補「副次フラグのエンディング
// 回収：優奈 invite/plan、セレナ
// honest/accept/serious/truth/confess/promise のうち、エンディング場面
// と接続できるものから」に対応。優奈編 invite（d158「明日、届けに
// 行きましょうと言う（courage:2, invite:0）／榊さんも誘いましょうと
// 言う（invite:1）」）の回収 d1557 は判定前（d1557→d178）で「三人で
// 届けられるの。一人じゃ、言えなかった。／決められたの。榊さんにも、
// 向き合えるの。」と前向きに回収するのみで、エンディングでは二度と
// 回収されなかった。NORMAL ルートの別れの場面では優奈は「一人では、
// きっと届けられませんでした」（d275-d1362）と告げる。invite=1
// （榊さんを誘い三人で届けた型）は「三人で祖母の言葉は届けられたのに
// 私の言葉は三人でも届かない」、invite=0（明日届けようと言われ自分で
// 決めて届けられた型）は「祖母の言葉の明日は決められたのに私の言葉の
// 明日は決められない」として、どちらも NORMAL の「自分の言葉は
// 届かない」結末と直接接続できる。なお plan は NORMAL エンディング
// 回収の対象にしない：set は代入仕様で courage の設定は d29:1／d60:2／
// d158:2／d203:3 のみのため、判定ゲート d235（courage>=3 で GOOD）の
// NORMAL は plan=1（d203「まず作戦を練ろう」）の経路と一致し、NORMAL
// 内で plan の else 分岐は到達不能になる。invite は両値とも plan=1 と
// 組み合わせて NORMAL へ到達できる（invite=0 でも courage は 2）。
// 対応：「届けられませんでした。」d1362 の直後・悠太の「俺は、」d275b
// の直前に invite 回収を挿入する。invite>=1 なら「あの日、榊さんも
// 誘ってくれた。三人で、届けられた。祖母の言葉は、届いたのに。私の
// 言葉は、三人でも、届かないの。」、else なら「あの日、明日届けようと
// 言ってくれた。決められたから、届けられたのに。私の言葉は、明日を
// 決められないの。」と優奈自身の言葉で回収して d275b へ合流する。
// 判定前の invite 回収 d1557（配達前夜、館長室の場面）・together 回収
// d1615（「隣にいる」の直後）・ledger 回収 d1641（悠太の励ましへの応答
// の直後）・handed 回収 d1628（「製本中」の告白の直後）とは場面を分けた
// （こちらは「一人では届けられませんでした」の直後）。判定条件・既存
// セーブ互換は不変。台詞ノードは9字以内（検証付き）。全員成人・合意
// ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_yuna_normal_invite_callback_d1660.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

const THEN = [
  ['d1661', '優奈', 'あの日、榊さんも', 'd1662'],
  ['d1662', '優奈', '誘ってくれた。', 'd1663'],
  ['d1663', '優奈', '三人で、', 'd1664'],
  ['d1664', '優奈', '届けられた。', 'd1665'],
  ['d1665', '優奈', '祖母の言葉は、', 'd1666'],
  ['d1666', '優奈', '届いたのに。', 'd1667'],
  ['d1667', '優奈', '私の言葉は、', 'd1668'],
  ['d1668', '優奈', '三人でも、', 'd1669'],
  ['d1669', '優奈', '届かないの。', 'd275b'],
];
const ELSE = [
  ['d1670', '優奈', 'あの日、', 'd1671'],
  ['d1671', '優奈', '明日届けようと', 'd1672'],
  ['d1672', '優奈', '言ってくれた。', 'd1673'],
  ['d1673', '優奈', '決められたから、', 'd1674'],
  ['d1674', '優奈', '届けられたのに。', 'd1675'],
  ['d1675', '優奈', '私の言葉は、', 'd1676'],
  ['d1676', '優奈', '明日を', 'd1677'],
  ['d1677', '優奈', '決められないの。', 'd275b'],
];

// 判定ゲート d235（courage>=3 で GOOD d236、他は NORMAL d271）
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || !gate.branch || gate.branch.flag !== 'courage' || gate.branch.min !== 3 ||
    gate.branch.then !== 'd236' || gate.branch.else !== 'd271') {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 d1362（優奈「ませんでした。」、jump で d275b へ）
const anchor = g.scenes.find(x => x.id === 'd1362');
if (!anchor || anchor.jump !== 'd275b' || anchor.name !== '優奈' ||
    anchor.text !== 'ませんでした。') {
  throw new Error(`d1362 mismatch: ${JSON.stringify(anchor)}`);
}
// 合流点 d275b（悠太「俺は、」）
const merge = g.scenes.find(x => x.id === 'd275b');
if (!merge || merge.name !== '悠太' || merge.text !== '俺は、' ||
    merge.jump !== 'd1185') {
  throw new Error(`d275b mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の invite 回収 d1557
const cb = g.scenes.find(x => x.id === 'd1557');
if (!cb || !cb.branch || cb.branch.flag !== 'invite' || cb.branch.min !== 1 ||
    cb.branch.then !== 'd1558' || cb.branch.else !== 'd1565') {
  throw new Error(`d1557 branch mismatch: ${JSON.stringify(cb)}`);
}
// invite の型前提を検証（d158 は両選択とも invite を明示代入、
// invite の設定箇所は d158 のみ）
const d158 = g.scenes.find(x => x.id === 'd158');
if (!d158 || d158.choice[0].set.invite !== 0 || d158.choice[0].set.courage !== 2 ||
    d158.choice[1].set.invite !== 1 || 'courage' in d158.choice[1].set) {
  throw new Error(`d158 set mismatch: ${JSON.stringify(d158 && d158.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'invite' in c.set && n.id !== 'd158') throw new Error(`unexpected invite setter: ${n.id}`);
  }
}
// NORMAL 到達可能性を検証：set は代入仕様。courage>=3 を作れるのは
// d203 の plan=0 選択のみで、他はすべて 2 以下。したがって NORMAL
// （courage<3）は plan=1 の経路であり、invite の両値は plan=1 と
// 組み合わせて NORMAL へ到達できる。
const d203 = g.scenes.find(x => x.id === 'd203');
if (!d203 || d203.choice[0].set.courage !== 3 || d203.choice[0].set.plan !== 0 ||
    d203.choice[1].set.plan !== 1 || 'courage' in d203.choice[1].set) {
  throw new Error(`d203 set mismatch: ${JSON.stringify(d203 && d203.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'courage' in c.set && n.id !== 'd203' && c.set.courage > 2) {
      throw new Error(`unexpected courage setter: ${n.id} ${JSON.stringify(c.set)}`);
    }
  }
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'd1660')) throw new Error('id collision: d1660');

g.scenes.find(x => x.id === 'd1362').jump = 'd1660';
g.scenes.push({ id: 'd1660', branch: { flag: 'invite', min: 1, then: 'd1661', else: 'd1670' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: d1362 -> d1660(branch invite>=1) -> d1661..d1669 / d1670..d1677 -> d275b (18 new nodes)');
