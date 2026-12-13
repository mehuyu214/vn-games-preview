// W2 質的改善：凛編 NORMAL ルートに record の回収分岐 c1396 を与える
// 診断（2026-12-13 19:46 ラン）：前ラン候補「副次フラグのエンディング
// 回収：凛 record の NORMAL 回収。record は c18 で設定され、stand
// （c197）／join（c49）と独立、両値とも NORMAL 到達可能。回収は判定前
// c145 のみで NORMAL 回収なし」に対応。凛編 record（c18「待って
// ください。消す理由を聞かせて（record:1）／言われた通り、フォルダを
// 消す（record:0）」。最初の夜、凛にフォルダ削除を命じられた場面）の
// 回収 c145 は判定前（c145→c146/c150）で、record=1 は残したアクセスログ
// が「故意じゃない証拠」になり、record=0 は訂正文書を二人で書く方向へ
// つなぐ前向きな回収のみで、エンディングでは二度と回収されない。
// NORMAL ルートでは発表は成功し助成金も決まった（c270）が、凛は
// 「あの夜のことは忘れない。でも私たち、全部は話せなかったわ、結局」
// （c278-c1199）と告げる。record=1（ログを残し時刻まで証拠になった型）
// は「あの夜の記録は残ったのに私の気持ちは残せなかった」、record=0
// （言われた通りフォルダを消した型）は「あの夜の記録も私の気持ちも
// 残せなかった」として、どちらも「あの夜のことは忘れない」という
// 凛自身の言葉と NORMAL の「全部は話せなかった」結末へ直接接続できる。
// 対応：「あの夜のことは忘れない。」c943 の直後・「でも私たち、」c384
// の直前に record 回収を挿入する。record>=1 なら「あの夜のログは、
// 残してくれた。時刻まで、証拠になった。なのに、気持ちは
// 残せなかった。」、else なら「あの夜、フォルダは消した。記録は、
// 残らなかった。私の気持ちも、残せなかった。」と凛自身の言葉で
// 回収して c384 へ合流し、直後の「でも私たち、全部は話せなかった」
// へ自然につなげる。判定前の record 回収 c145・stand/join 型区別
// c1334・guard 回収 c1354・open 回収 c1383・close 回収 c1370 とは場面を
// 分けた（こちらは「あの夜のことは忘れない」の直後、過去形の告白の
// 場面）。これで凛編の副次フラグ（record/guard/close/open）は全て
// NORMAL エンディング回収を持ち、全5作品の副次フラグのエンディング
// 回収が一巡する（優奈 plan・セレナ truth/confess/promise は NORMAL
// 内で片側到達不能のため対象外として記録済み）。判定条件・既存セーブ
// 互換は不変（record は stand/join と独立で NORMAL でも 0/1 両到達。
// フラグ付き状態探索で検証）。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_rin_normal_record_callback_c1396.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

const THEN = [
  ['c1397', '凛', 'あの夜のログは、', 'c1398'],
  ['c1398', '凛', '残してくれた。', 'c1399'],
  ['c1399', '凛', '時刻まで、', 'c1400'],
  ['c1400', '凛', '証拠になった。', 'c1401'],
  ['c1401', '凛', 'なのに、気持ちは', 'c1402'],
  ['c1402', '凛', '残せなかった。', 'c384'],
];
const ELSE = [
  ['c1403', '凛', 'あの夜、', 'c1404'],
  ['c1404', '凛', 'フォルダは消した。', 'c1405'],
  ['c1405', '凛', '記録は、', 'c1406'],
  ['c1406', '凛', '残らなかった。', 'c1407'],
  ['c1407', '凛', '私の気持ちも、', 'c1408'],
  ['c1408', '凛', '残せなかった。', 'c384'],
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
// 挿入点 c943（凛「忘れない。」、jump で c384 へ）
const anchor = g.scenes.find(x => x.id === 'c943');
if (!anchor || anchor.jump !== 'c384' || anchor.name !== '凛' ||
    anchor.text !== '忘れない。') {
  throw new Error(`c943 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 c278（凛「あの夜のことは」→ c943）
const pred = g.scenes.find(x => x.id === 'c278');
if (!pred || pred.jump !== 'c943' || pred.text !== 'あの夜のことは') {
  throw new Error(`c278 mismatch: ${JSON.stringify(pred)}`);
}
// 合流点 c384（凛「でも私たち、」）
const merge = g.scenes.find(x => x.id === 'c384');
if (!merge || merge.name !== '凛' || merge.text !== 'でも私たち、') {
  throw new Error(`c384 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の record 回収 c145
const recordCb = g.scenes.find(x => x.id === 'c145');
if (!recordCb || !recordCb.branch || recordCb.branch.flag !== 'record' || recordCb.branch.min !== 1 ||
    recordCb.branch.then !== 'c146' || recordCb.branch.else !== 'c150') {
  throw new Error(`c145 branch mismatch: ${JSON.stringify(recordCb)}`);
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
// フラグ付き状態探索：挿入点 c943 に record=0/1 の両状態で到達できること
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
while (q.length) {
  const [id, f] = q.shift();
  const key = id + '|' + JSON.stringify(f);
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'c943') recordAtAnchor.add(f.record || 0);
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
}
if (!recordAtAnchor.has(0) || !recordAtAnchor.has(1)) {
  throw new Error(`record reachability at c943: ${[...recordAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'c1396')) throw new Error('id collision: c1396');

g.scenes.find(x => x.id === 'c943').jump = 'c1396';
g.scenes.push({ id: 'c1396', branch: { flag: 'record', min: 1, then: 'c1397', else: 'c1403' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: c943 -> c1396(branch record>=1) -> c1397..c1402 / c1403..c1408 -> c384 (13 new nodes)');
