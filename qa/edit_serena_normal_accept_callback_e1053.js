// W2 質的改善：セレナ編 NORMAL ルートに accept の回収分岐 e1053 を与える
// 診断（2026-12-13 16:46 ラン）：前ラン候補「副次フラグのエンディング
// 回収：セレナ accept/serious のうち、エンディング場面と接続できる
// ものから」に対応。セレナ編 accept（e115「引き受ける『やりましょう』
// （love:2, accept:1）／断る『教師の立場では無理です』（accept:0）」）の
// 回収 e918 は判定前（e918→e173）で「あの言葉が、わたくしをここまで
// 連れて来たのですわ／それでも、一回だけと、手を差し伸べてくださった」
// と前向きに回収するのみで、エンディングでは二度と回収されなかった。
// NORMAL ルートでは判定は保留（＝不合格と同義）となり、鍵は開かない
// まま悠太は館を去る。accept=1（生徒のピンチだからと引き受けた型）は
// 「演技の婚約は最後まで演技のままだった」、accept=0（最初は断り
// 一回だけと折れた型）は「その一回が一年になったのに最後の言葉は
// なかった」として、どちらも NORMAL の「嘘のない言葉が足りなかった」
// 結末（e871）・「最後の言葉が聞きたかった」（e1025-e1027）と直接
// 接続できる。対応：ベルタの「誰のせいでもない……はずです」e457 の
// 直後・悠太の内心「（違う。俺のせいだ」e275 の直前に accept 回収を
// 挿入する。accept>=1 なら「あの日、やりましょうと言ってくださった。
// 生徒のピンチだからと。演技の婚約は、最後まで演技のままでしたわ。」、
// else なら「あの日、最初は断られましたわ。教師の立場では無理だと。
// 一回だけと、引き受けてくださった。その一回が、一年になりました。
// 最後の言葉は、ありませんでした。」とセレナ自身の言葉で回収して
// e275 へ合流し、直後の悠太の自責の内心と鏡合わせにする。判定前の
// accept 回収 e918（本音の選択の直前）・NORMAL 冒頭の love 型区別
// e1020・授業への礼の直後の honest 回収 e1035 とは場面を分けた
// （こちらは判定直後、皆の反応の場面）。両分岐とも NORMAL ルートで
// 到達可能（accept=1 でも love は 2 で、後段の否定選択と組み合わせて
// love<4 のまま NORMAL へ到達できる。edit スクリプトで検証済み）、
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_serena_normal_accept_callback_e1053.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

const THEN = [
  ['e1054', 'セレナ', 'あの日、', 'e1055'],
  ['e1055', 'セレナ', 'やりましょうと', 'e1056'],
  ['e1056', 'セレナ', '言ってくださった。', 'e1057'],
  ['e1057', 'セレナ', '生徒のピンチ', 'e1058'],
  ['e1058', 'セレナ', 'だからと。', 'e1059'],
  ['e1059', 'セレナ', '演技の婚約は、', 'e1060'],
  ['e1060', 'セレナ', '最後まで', 'e1061'],
  ['e1061', 'セレナ', '演技のまま', 'e1062'],
  ['e1062', 'セレナ', 'でしたわ。', 'e275'],
];
const ELSE = [
  ['e1063', 'セレナ', 'あの日、最初は', 'e1064'],
  ['e1064', 'セレナ', '断られましたわ。', 'e1065'],
  ['e1065', 'セレナ', '教師の立場では', 'e1066'],
  ['e1066', 'セレナ', '無理だと。', 'e1067'],
  ['e1067', 'セレナ', '一回だけと、', 'e1068'],
  ['e1068', 'セレナ', '引き受けて', 'e1069'],
  ['e1069', 'セレナ', 'くださった。', 'e1070'],
  ['e1070', 'セレナ', 'その一回が、', 'e1071'],
  ['e1071', 'セレナ', '一年になりました。', 'e1072'],
  ['e1072', 'セレナ', '最後の言葉は、', 'e1073'],
  ['e1073', 'セレナ', 'ありませんでした。', 'e275'],
];

// 判定ゲート e235（love>=4 で GOOD e236、他は NORMAL e270）
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 e457（ベルタ「……はずです。」、jump で e275 へ）
const anchor = g.scenes.find(x => x.id === 'e457');
if (!anchor || anchor.jump !== 'e275' || anchor.name !== 'ベルタ' ||
    anchor.text !== '……はずです。') {
  throw new Error(`e457 mismatch: ${JSON.stringify(anchor)}`);
}
// 合流点 e275（悠太「（違う。」）
const merge = g.scenes.find(x => x.id === 'e275');
if (!merge || merge.name !== '悠太' || merge.text !== '（違う。' ||
    merge.jump !== 'e766') {
  throw new Error(`e275 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の accept 回収 e918
const cb = g.scenes.find(x => x.id === 'e918');
if (!cb || !cb.branch || cb.branch.flag !== 'accept' || cb.branch.min !== 1 ||
    cb.branch.then !== 'e919' || cb.branch.else !== 'e928') {
  throw new Error(`e918 branch mismatch: ${JSON.stringify(cb)}`);
}
// accept の型前提を検証（e115 は両選択とも accept を明示代入、
// accept の設定箇所は e115 のみ）
const e115 = g.scenes.find(x => x.id === 'e115');
if (!e115 || e115.choice[0].set.accept !== 1 || e115.choice[0].set.love !== 2 ||
    e115.choice[1].set.accept !== 0 || 'love' in e115.choice[1].set) {
  throw new Error(`e115 set mismatch: ${JSON.stringify(e115 && e115.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'accept' in c.set && n.id !== 'e115') throw new Error(`unexpected accept setter: ${n.id}`);
  }
}
// NORMAL 到達可能性を検証：set は代入仕様。love>=4 を作れるのは
// e173（truth）／e204（confess）／e226（promise）の肯定選択のみで、
// honest／accept／serious の肯定は 3 以下。したがって NORMAL
// （love<4）は truth/confess/promise=0 の経路であり、accept の両値は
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
if (g.scenes.some(n => n.id === 'e1053')) throw new Error('id collision: e1053');

g.scenes.find(x => x.id === 'e457').jump = 'e1053';
g.scenes.push({ id: 'e1053', branch: { flag: 'accept', min: 1, then: 'e1054', else: 'e1063' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e457 -> e1053(branch accept>=1) -> e1054..e1062 / e1063..e1073 -> e275 (21 new nodes)');
