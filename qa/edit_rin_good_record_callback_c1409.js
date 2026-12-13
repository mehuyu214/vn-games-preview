// W2 質的改善：凛編 GOOD ルートに record の回収分岐 c1409 を与える
// 診断（2026-12-13 20:46 ラン）：前ラン候補「GOOD エンディング側の
// 回収の棚卸し：NORMAL 回収済みフラグが GOOD 側でも両値到達可能か
// フラグ付き状態探索で検証し、エンディング場面と接続できるものから
// GOOD 回収を追加する」に対応。棚卸し結果（各作品の GOOD エンド到達
// 状態でのフラグ値集合）：桜 a527 は doubt/press/saw/todo/film 全て
// {0,1}（film は GOOD 回収 a1024 済み、残り4件未回収）、美咲 b293 は
// ask/seek {0,1}（s1/s2/s3 は GOOD 型区別 b1656 あり、ask/seek 未回収）、
// 凛 c1172 は record/guard/close/open {0,1}（stand/join は判定フラグで
// 1固定、4件とも GOOD 未回収）、優奈 d270 は handed/together/ledger/
// invite {0,1}（plan は 0 固定で GOOD 回収不能、4件未回収）、セレナ
// e455 は honest/accept/serious/truth/confess/promise 全て {0,1}
// （love>=5 型区別 e1006 あり、6件未回収）。本ランは接続の最も直接な
// 凛 record を実装する。凛編 record（c18「待ってください。消す理由を
// 聞かせて（record:1）／言われた通り、フォルダを消す（record:0）」）の
// 回収は判定前 c145（ログが故意じゃない証拠になる／訂正文書を二人で
// 書く）と NORMAL c1396（「あの夜のことは忘れない」の直後、記録は
// 残ったのに気持ちは残せなかった）のみで、GOOD エンディングでは
// 二度と回収されない。GOOD 終盤、時計の場面で凛は「あの夜のことも」
// （c1243）と切り出し、悠太は「忘れませんよ」（c1244）と応える。
// record=1（ログを残し時刻まで証拠になった型）は「あの記録が私たちを
// 守った」、record=0（言われた通りフォルダを消した型）は「記録は
// 残らなかったけど、あの夜から始まった」として、どちらもこの「あの夜」
// の回想と直後の地の文「数えるための時計は、いつの間にか思い出すための
// 時計になっていた」（c1246）へ直接接続できる。対応：悠太の「忘れ
// ませんよ」c1244 の直後・凛の「ふふ、なら」c1245 の直前に record 回収
// を挿入する。record>=1 なら「あの夜のログは、残してくれた。時刻まで、
// 証拠になった。あの記録が、私たちを守ったの。」、else なら「あの夜、
// フォルダは消した。記録は、残らなかった。でも、あの夜から、始まった
// の。」と凛自身の言葉で回収して c1245 へ合流する。判定前の record
// 回収 c145・NORMAL の record 回収 c1396 とは場面・時制を分けた
// （こちらは GOOD の時計の場面、守った／始まったという前向きな回収）。
// 両分岐とも GOOD ルートで到達可能（record の設定箇所は c18 のみ、
// stand/join と独立。フラグ付き状態探索で c1244 への record=0/1 両到達
// と stand=1・join=1 を検証）。判定条件・既存セーブ互換は不変。
// 台詞ノードは9字以内（検証付き）。全員成人・合意ありは維持。R18なし。
// 既存ノードID不変。
// 使い方: node qa/edit_rin_good_record_callback_c1409.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

const THEN = [
  ['c1410', '凛', 'あの夜のログは、', 'c1411'],
  ['c1411', '凛', '残してくれた。', 'c1412'],
  ['c1412', '凛', '時刻まで、', 'c1413'],
  ['c1413', '凛', '証拠になった。', 'c1414'],
  ['c1414', '凛', 'あの記録が、', 'c1415'],
  ['c1415', '凛', '私たちを守ったの。', 'c1245'],
];
const ELSE = [
  ['c1416', '凛', 'あの夜、', 'c1417'],
  ['c1417', '凛', 'フォルダは消した。', 'c1418'],
  ['c1418', '凛', '記録は、', 'c1419'],
  ['c1419', '凛', '残らなかった。', 'c1420'],
  ['c1420', '凛', 'でも、あの夜から、', 'c1421'],
  ['c1421', '凛', '始まったの。', 'c1245'],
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
// 挿入点 c1244（悠太「忘れませんよ」、jump で c1245 へ）
const anchor = g.scenes.find(x => x.id === 'c1244');
if (!anchor || anchor.jump !== 'c1245' || anchor.name !== '悠太' ||
    anchor.text !== '忘れませんよ') {
  throw new Error(`c1244 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 c1243（凛「あの夜のことも」→ c1244）
const pred = g.scenes.find(x => x.id === 'c1243');
if (!pred || pred.jump !== 'c1244' || pred.name !== '凛' || pred.text !== 'あの夜のことも') {
  throw new Error(`c1243 mismatch: ${JSON.stringify(pred)}`);
}
// 合流点 c1245（凛「ふふ、なら」）
const merge = g.scenes.find(x => x.id === 'c1245');
if (!merge || merge.name !== '凛' || merge.text !== 'ふふ、なら') {
  throw new Error(`c1245 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の record 回収 c145 と NORMAL の record 回収 c1396（場面を分ける前提）
const recordCb = g.scenes.find(x => x.id === 'c145');
if (!recordCb || !recordCb.branch || recordCb.branch.flag !== 'record' || recordCb.branch.min !== 1 ||
    recordCb.branch.then !== 'c146' || recordCb.branch.else !== 'c150') {
  throw new Error(`c145 branch mismatch: ${JSON.stringify(recordCb)}`);
}
const normalCb = g.scenes.find(x => x.id === 'c1396');
if (!normalCb || !normalCb.branch || normalCb.branch.flag !== 'record' || normalCb.branch.min !== 1 ||
    normalCb.branch.then !== 'c1397' || normalCb.branch.else !== 'c1403') {
  throw new Error(`c1396 branch mismatch: ${JSON.stringify(normalCb)}`);
}
// record の型前提を検証（c18 は両選択とも record を明示代入、record の設定箇所は c18 のみ）
const c18 = g.scenes.find(x => x.id === 'c18');
if (!c18 || c18.choice[0].set.record !== 1 || c18.choice[1].set.record !== 0) {
  throw new Error(`c18 set mismatch: ${JSON.stringify(c18 && c18.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'record' in c.set && n.id !== 'c18') throw new Error(`unexpected record setter: ${n.id}`);
  }
}
// フラグ付き状態探索：挿入点 c1244 に record=0/1 の両状態で到達でき、
// 全到達状態が GOOD（stand=1 かつ join=1）であること
const byId = {};
g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
function nxts(n, flags) {
  if (n.choice) return n.choice.map(c => [c.jump, { ...flags, ...(c.set || {}) }]);
  if (n.branch) return [[(flags[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, flags]];
  if (n.jump) return [[n.jump, flags]];
  const i = byId[n.id].i;
  return g.scenes[i + 1] ? [[g.scenes[i + 1].id, flags]] : [];
}
const seen = new Set();
const q = [[g.scenes[0].id, {}]];
const recordAtAnchor = new Set();
let anchorStates = 0;
while (q.length) {
  const [id, f] = q.shift();
  const key = id + '|' + JSON.stringify(f);
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'c1244') {
    anchorStates++;
    recordAtAnchor.add(f.record || 0);
    if ((f.stand || 0) !== 1 || (f.join || 0) !== 1) {
      throw new Error(`c1244 reached off GOOD route: ${JSON.stringify(f)}`);
    }
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
}
if (!anchorStates || !recordAtAnchor.has(0) || !recordAtAnchor.has(1)) {
  throw new Error(`record reachability at c1244: states=${anchorStates} values=${[...recordAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'c1409')) throw new Error('id collision: c1409');

g.scenes.find(x => x.id === 'c1244').jump = 'c1409';
g.scenes.push({ id: 'c1409', branch: { flag: 'record', min: 1, then: 'c1410', else: 'c1416' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: c1244 -> c1409(branch record>=1) -> c1410..c1415 / c1416..c1421 -> c1245 (13 new nodes)');
