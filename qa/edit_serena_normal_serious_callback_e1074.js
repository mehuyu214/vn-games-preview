// W2 質的改善：セレナ編 NORMAL ルートに serious の回収分岐 e1074 を与える
// 診断（2026-12-13 17:46 ラン）：前ラン候補「副次フラグのエンディング
// 回収：セレナ serious の NORMAL 回収。serious=1 は love:3 で NORMAL
// 到達可能、serious=0 も到達可能」に対応。セレナ編 serious（e146
// 「宣言する『本気です』（love:3, serious:1）／笑って流す『演技ですよ』
// （serious:0）」。アランに「本気の顔が見たくてね」と煽られた場面）の
// 回収 e936 は判定前（e493→e936→e204）で告白の選択の前段として
// 「本物になりました。だから今、聞かせてください／あの笑顔が、ずっと
// 胸に残って。だから今、本当のことを」と前向きに回収するのみで、
// エンディングでは二度と回収されなかった。NORMAL ルートのバス停では
// 地の文が「呼ぶ資格は、嘘のない言葉でしか得られない。今日の俺には、
// その言葉がまだ足りなかった。」（e871）と総括し、悠太は「（次にあの
// 門をくぐる時は、本当の言葉を持って行く）」（e872-e875）と誓う。
// serious=1（アランの前で本気ですと言えた型）は「あの言葉は嘘じゃ
// なかったのに最後は言えなかった」、serious=0（演技ですよと笑って
// 逃げた型。ベルタの判定は「逃げです。明白な逃げ。」）は「あの逃げが
// 今日まで続いた」として、どちらも e871 の「嘘のない言葉が足りな
// かった」総括と直接接続できる。対応：e871 の直後・悠太の誓い e872 の
// 直前に serious 回収を挿入する。serious>=1 なら悠太の内心で
// 「（アランの前で、本気ですと言えた。あの言葉は、嘘じゃなかった。
// なのに最後は、言えなかった）」、else なら「（アランの前で、
// 演技ですよと笑って逃げた。あの逃げが、今日まで続いた）」と回収して
// e872 へ合流し、直後の誓いへ自然につなげる。判定前の serious 回収
// e936（告白の選択の直前）・NORMAL 冒頭の love 型区別 e1020・授業への
// 礼の直後の honest 回収 e1035・判定直後の accept 回収 e1053 とは場面
// を分けた（こちらはバス停、去り際の総括の場面。話者もセレナではなく
// 悠太の内心）。これでセレナ編の副次フラグ（honest/accept/serious）は
// 全て NORMAL エンディング回収を持った（truth/confess/promise は
// NORMAL 内で then 到達不能のため対象外）。両分岐とも NORMAL ルートで
// 到達可能（serious=1 でも love は 3 で、後段の否定選択と組み合わせて
// love<4 のまま NORMAL へ到達できる。edit スクリプトで検証済み）、
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_serena_normal_serious_callback_e1074.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

const THEN = [
  ['e1075', '悠太', '（アランの前で、', 'e1076'],
  ['e1076', '悠太', '本気ですと', 'e1077'],
  ['e1077', '悠太', '言えた。', 'e1078'],
  ['e1078', '悠太', 'あの言葉は、', 'e1079'],
  ['e1079', '悠太', '嘘じゃなかった。', 'e1080'],
  ['e1080', '悠太', 'なのに最後は、', 'e1081'],
  ['e1081', '悠太', '言えなかった）', 'e872'],
];
const ELSE = [
  ['e1082', '悠太', '（アランの前で、', 'e1083'],
  ['e1083', '悠太', '演技ですよと', 'e1084'],
  ['e1084', '悠太', '笑って逃げた。', 'e1085'],
  ['e1085', '悠太', 'あの逃げが、', 'e1086'],
  ['e1086', '悠太', '今日まで', 'e1087'],
  ['e1087', '悠太', '続いた）', 'e872'],
];

// 判定ゲート e235（love>=4 で GOOD e236、他は NORMAL e270）
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 e871（地の文「呼ぶ資格は、嘘のない言葉でしか得られない。
// 今日の俺には、その言葉がまだ足りなかった。」、jump で e872 へ）
const anchor = g.scenes.find(x => x.id === 'e871');
if (!anchor || anchor.jump !== 'e872' || anchor.name !== '' ||
    anchor.text !== '呼ぶ資格は、嘘のない言葉でしか得られない。今日の俺には、その言葉がまだ足りなかった。') {
  throw new Error(`e871 mismatch: ${JSON.stringify(anchor)}`);
}
// 合流点 e872（悠太「（次にあの門を」）
const merge = g.scenes.find(x => x.id === 'e872');
if (!merge || merge.name !== '悠太' || merge.text !== '（次にあの門を' ||
    merge.jump !== 'e873') {
  throw new Error(`e872 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の serious 回収 e936
const cb = g.scenes.find(x => x.id === 'e936');
if (!cb || !cb.branch || cb.branch.flag !== 'serious' || cb.branch.min !== 1 ||
    cb.branch.then !== 'e937' || cb.branch.else !== 'e944') {
  throw new Error(`e936 branch mismatch: ${JSON.stringify(cb)}`);
}
// serious の型前提を検証（e146 は両選択とも serious を明示代入、
// serious の設定箇所は e146 のみ）
const e146 = g.scenes.find(x => x.id === 'e146');
if (!e146 || e146.choice[0].set.serious !== 1 || e146.choice[0].set.love !== 3 ||
    e146.choice[1].set.serious !== 0 || 'love' in e146.choice[1].set) {
  throw new Error(`e146 set mismatch: ${JSON.stringify(e146 && e146.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'serious' in c.set && n.id !== 'e146') throw new Error(`unexpected serious setter: ${n.id}`);
  }
}
// NORMAL 到達可能性を検証：set は代入仕様。love>=4 を作れるのは
// e173（truth）／e204（confess）／e226（promise）の肯定選択のみで、
// honest／accept／serious の肯定は 3 以下。したがって NORMAL
// （love<4）は truth/confess/promise=0 の経路であり、serious の両値は
// それらと組み合わせて NORMAL へ到達できる。
const loveSetters = { e50: 1, e115: 2, e146: 3, e173: 4, e204: 5, e226: 6 };
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'love' in c.set) {
      if (!(n.id in loveSetters) || c.set.love !== loveSetters[n.id]) {
        throw new Error(`unexpected love setter: ${n.id} ${JSON.stringify(c.set)}`);
      }
    }
  }
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'e1074')) throw new Error('id collision: e1074');

g.scenes.find(x => x.id === 'e871').jump = 'e1074';
g.scenes.push({ id: 'e1074', branch: { flag: 'serious', min: 1, then: 'e1075', else: 'e1082' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e871 -> e1074(branch serious>=1) -> e1075..e1081 / e1082..e1087 -> e872 (14 new nodes)');
