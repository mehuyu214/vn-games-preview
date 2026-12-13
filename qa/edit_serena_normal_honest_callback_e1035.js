// W2 質的改善：セレナ編 NORMAL ルートに honest の回収分岐 e1035 を与える
// 診断（2026-12-13 15:46 ラン）：前ラン候補「副次フラグのエンディング
// 回収：セレナ honest/accept/serious/truth/confess/promise のうち、
// エンディング場面と接続できるものから」に対応。セレナ編 honest
// （e50「正直に聞く『なぜ隠すんですか』（love:1, honest:1）／何も
// 見なかったことにする（honest:0）」）の回収 e905 は判定前
// （e905→e226）で「あの正直さが、わたくしの嘘をほどいたの。／あの
// 優しい嘘が、わたくしを守ってくれたの。」と前向きに回収するのみで、
// エンディングでは二度と回収されなかった。NORMAL ルートでは判定は
// 保留となり、セレナは「先生の言葉は、届きませんでしたわ。」
// （e1028-e1030）／「最後の言葉が、聞きたかったですわ。」
// （e1025-e1027）と告げる。honest=1（最初の日に正直に聞かれた型）は
// 「あの正直さに嘘はほどけたのに最後の言葉は正直に言えなかった」、
// honest=0（何も見なかったことにされた型）は「優しい嘘に守られたのに
// 最後まで本当の言葉は言えなかった」として、どちらも NORMAL の
// 「嘘のない言葉が足りなかった」結末（e871）と直接接続できる。
// なお truth/confess/promise は NORMAL エンディング回収の対象に
// しない：set は代入仕様で love の設定は e50:1／e115:2／e146:3／
// e173:4／e204:5／e226:6 のみのため、判定ゲート e235（love>=4 で
// GOOD）の NORMAL は truth/confess/promise が全て 0 の経路と一致し、
// NORMAL 内でそれらの then 分岐は到達不能になる。honest は両値とも
// truth/confess/promise=0 と組み合わせて NORMAL へ到達できる
// （honest=1 でも love は最大で serious の 3）。
// 対応：「先生の授業、楽しかったですわ。本当に。」e458 の直後・悠太の
// 「セレナさん……。」e277 の直前に honest 回収を挿入する。
// honest>=1 なら「最初の日、なぜ隠すのかと聞いてくれた。あの正直さに、
// 嘘はほどけたのに。最後の言葉は、正直に言えなかったの。」、else なら
// 「最初の日、何も見なかったことにしてくれた。あの優しい嘘に、
// 守られたのに。最後まで、本当の言葉は言えなかったの。」とセレナ
// 自身の言葉で回収して e277 へ合流する。判定前の honest 回収 e905
// （約束の選択の直前）・NORMAL 冒頭の love 型区別 e1020（「言葉は
// 届いた／届かなかった」の直後）とは場面を分けた（こちらは授業への
// 礼の直後、別れの言葉の核心）。判定条件・既存セーブ互換は不変。
// 台詞ノードは9字以内（検証付き）。全員成人・合意ありは維持。
// R18なし。既存ノードID不変。
// 使い方: node qa/edit_serena_normal_honest_callback_e1035.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

const THEN = [
  ['e1036', 'セレナ', '最初の日、', 'e1037'],
  ['e1037', 'セレナ', 'なぜ隠すのかと', 'e1038'],
  ['e1038', 'セレナ', '聞いてくれた。', 'e1039'],
  ['e1039', 'セレナ', 'あの正直さに、', 'e1040'],
  ['e1040', 'セレナ', '嘘はほどけたのに。', 'e1041'],
  ['e1041', 'セレナ', '最後の言葉は、', 'e1042'],
  ['e1042', 'セレナ', '正直に', 'e1043'],
  ['e1043', 'セレナ', '言えなかったの。', 'e277'],
];
const ELSE = [
  ['e1044', 'セレナ', '最初の日、', 'e1045'],
  ['e1045', 'セレナ', '何も', 'e1046'],
  ['e1046', 'セレナ', '見なかったことに', 'e1047'],
  ['e1047', 'セレナ', 'してくれた。', 'e1048'],
  ['e1048', 'セレナ', 'あの優しい嘘に、', 'e1049'],
  ['e1049', 'セレナ', '守られたのに。', 'e1050'],
  ['e1050', 'セレナ', '最後まで、', 'e1051'],
  ['e1051', 'セレナ', '本当の言葉は', 'e1052'],
  ['e1052', 'セレナ', '言えなかったの。', 'e277'],
];

// 判定ゲート e235（love>=4 で GOOD e236、他は NORMAL e270）
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 e458（セレナ「本当に。」、jump で e277 へ）
const anchor = g.scenes.find(x => x.id === 'e458');
if (!anchor || anchor.jump !== 'e277' || anchor.name !== 'セレナ' ||
    anchor.text !== '本当に。') {
  throw new Error(`e458 mismatch: ${JSON.stringify(anchor)}`);
}
// 合流点 e277（悠太「セレナさん……。」）
const merge = g.scenes.find(x => x.id === 'e277');
if (!merge || merge.name !== '悠太' || merge.text !== 'セレナさん……。' ||
    merge.jump !== 'e531') {
  throw new Error(`e277 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の honest 回収 e905
const cb = g.scenes.find(x => x.id === 'e905');
if (!cb || !cb.branch || cb.branch.flag !== 'honest' || cb.branch.min !== 1 ||
    cb.branch.then !== 'e906' || cb.branch.else !== 'e912') {
  throw new Error(`e905 branch mismatch: ${JSON.stringify(cb)}`);
}
// honest の型前提を検証（e50 は両選択とも honest を明示代入、
// honest の設定箇所は e50 のみ）
const e50 = g.scenes.find(x => x.id === 'e50');
if (!e50 || e50.choice[0].set.honest !== 1 || e50.choice[0].set.love !== 1 ||
    e50.choice[1].set.honest !== 0 || 'love' in e50.choice[1].set) {
  throw new Error(`e50 set mismatch: ${JSON.stringify(e50 && e50.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'honest' in c.set && n.id !== 'e50') throw new Error(`unexpected honest setter: ${n.id}`);
  }
}
// NORMAL 到達可能性を検証：set は代入仕様。love>=4 を作れるのは
// e173（truth）／e204（confess）／e226（promise）の肯定選択のみで、
// honest／accept／serious の肯定は 3 以下。したがって NORMAL
// （love<4）は truth/confess/promise=0 の経路であり、honest の両値は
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
if (g.scenes.some(n => n.id === 'e1035')) throw new Error('id collision: e1035');

g.scenes.find(x => x.id === 'e458').jump = 'e1035';
g.scenes.push({ id: 'e1035', branch: { flag: 'honest', min: 1, then: 'e1036', else: 'e1044' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e458 -> e1035(branch honest>=1) -> e1036..e1043 / e1044..e1052 -> e277 (18 new nodes)');
