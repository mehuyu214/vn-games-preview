// W2 質的改善：セレナ編 GOOD ルートに「妊娠後の審査への不安と
// 先生の在り方のすれ違いと和解」e1180-e1214 を挿入する
// 診断（2026-12-14 22:46 ラン、現行テキスト照合）：前ラン候補「セレナ編 GOOD の
// 判定後の二人だけの時間の小さなすれ違い」を現行テキストで再照合した。判定後の
// 小さな対立としては雇われの半歩後ろの癖（e802-e819）が既にあるが、妊娠側は
// 未対応のままである。e266「数ヶ月後、二人は庭のバラの下で式を挙げた。……
// そして翌春、セレナのお腹には小さな命が宿った」の1ノードで結婚式と妊娠を
// 済ませ、直後に e267「先生、今度は本当の先生ですわね。子どもの」→悠太
// 「一生現役で頑張ります」→エンド e455 へ直行する。妊娠の経過を測る時間指標
// （検診）は現行テキストに 0 件で、子の名前も一切なく（「名前」は恩師の手紙の
// 宛名 e243/e244 のみ）、一年間「審査」され続けた悠太（e157「その教師を審査し、
// 相応しいと認めた時、書斎の鍵を渡せ」）と、館の子として値踏みされてきた
// セレナ自身が、この子も「判定の子」になるのではないかという不安は一度も
// 描かれない。そのため締めの「本当の先生」も、試す側の言葉のまま軽く響く。
// 対応：e266 の直後・e267 の直前に、翌春の検診帰りの庭園の場面を挿入する
// （bg garden・loc「館・庭園」・loctime「翌春・昼」）。悠太は恩師の絵本を
// 書斎から持ってきて「この子にも、俺が教えるよ。先生として、きちんと」と
// 案じるが、セレナには審査の言葉に聞こえ「……試すの？ この子も」と小さく
// 衝突し、「審査の一年、試されたのは悠太だけじゃないのよ。館の子は値踏み
// される。この子まで判定の子にしないで。怖いのよ、少し」と不安を初めて
// 口にする（恩師の手紙 e246「セレナを試すのではない」と矛盾しない形で、
// 値踏みされる館の子の不安として描く）。悠太は謝って「教えるんじゃ
// ないんだ。横で、読むよ。判定じゃなく、家族として」と支え方を変え
// （e802 の「横に並ぶ」と e91 の絵本の記憶を接続）、セレナは「名前、
// ローザ。白いバラの子。試されずに、咲く子よ」と白いバラ（e821-e836 の
// 式の夢）の意味を自分の言葉で選び、二人はベンチに並んで絵本を開いて
// e267 へ接続する。締めの「本当の先生」が、試さず横で読む先生として
// 読めるようになる。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_serena_good_pregnancy_judgment_e1180.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

const SCENE = [
  ['e1180', '', '検診の帰り、庭園の白いバラが咲き始めていた。セレナはお腹にそっと手を当て、バラを見上げていた。俺は書斎から、恩師の絵本を持ってきていた。', 'e1181', { bg: 'garden', loc: '館・庭園', loctime: '翌春・昼' }],
  ['e1181', '悠太', '順調だって、', 'e1182'],
  ['e1182', '悠太', '言ってたね', 'e1183'],
  ['e1183', 'セレナ', 'ええ、元気よ', 'e1184'],
  ['e1184', '悠太', 'この子にも、', 'e1185'],
  ['e1185', '悠太', '俺が教えるよ', 'e1186'],
  ['e1186', '悠太', '先生として、', 'e1187'],
  ['e1187', '悠太', 'きちんとね', 'e1188'],
  ['e1188', 'セレナ', '……試すの？', 'e1189'],
  ['e1189', 'セレナ', 'この子も', 'e1190'],
  ['e1190', '悠太', '試すって、', 'e1191'],
  ['e1191', '悠太', 'そんなつもりじゃ', 'e1192'],
  ['e1192', 'セレナ', '審査の一年、', 'e1193'],
  ['e1193', 'セレナ', '試されたのは', 'e1194'],
  ['e1194', 'セレナ', '悠太だけじゃ、', 'e1195'],
  ['e1195', 'セレナ', 'ないのよ', 'e1196'],
  ['e1196', 'セレナ', '館の子は、', 'e1197'],
  ['e1197', 'セレナ', '値踏みされる', 'e1198'],
  ['e1198', 'セレナ', 'この子まで、', 'e1199'],
  ['e1199', 'セレナ', '判定の子に', 'e1200'],
  ['e1200', 'セレナ', 'しないで', 'e1201'],
  ['e1201', 'セレナ', '怖いのよ、少し', 'e1202'],
  ['e1202', '悠太', 'ごめん、セレナ', 'e1203'],
  ['e1203', '悠太', '教えるんじゃ、', 'e1204'],
  ['e1204', '悠太', 'ないんだ', 'e1205'],
  ['e1205', '悠太', '横で、読むよ', 'e1206'],
  ['e1206', '悠太', '判定じゃなく、', 'e1207'],
  ['e1207', '悠太', '家族として', 'e1208'],
  ['e1208', 'セレナ', '……横で、ね', 'e1209'],
  ['e1209', 'セレナ', '名前、ローザ', 'e1210'],
  ['e1210', 'セレナ', '白いバラの子', 'e1211'],
  ['e1211', 'セレナ', '試されずに、', 'e1212'],
  ['e1212', 'セレナ', '咲く子よ', 'e1213'],
  ['e1213', '悠太', 'ローザ、いいね', 'e1214'],
  ['e1214', '', '二人はベンチに並んで座り、恩師の絵本を開いた。セレナはお腹に手を当て、声に出して一頁を読んだ。試すための授業は、もうどこにもなかった。', 'e267'],
];

// 判定ゲート：e235（love>=4）→ e236（GOOD）、else は e270（NORMAL）
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 e266（式と翌春の妊娠、現行 jump なし・fallthrough で e267）と合流点 e267
const a1 = g.scenes.find(x => x.id === 'e266');
if (!a1 || a1.jump || a1.branch || a1.choice || a1.end || a1.bg !== 'garden' ||
    !(a1.text || '').includes('翌春') || !(a1.text || '').includes('小さな命が宿った')) {
  throw new Error(`e266 mismatch: ${JSON.stringify(a1)}`);
}
const m1 = g.scenes.find(x => x.id === 'e267');
if (!m1 || m1.name !== 'セレナ' || !(m1.text || '').includes('先生、今度は本当')) {
  throw new Error(`e267 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：審査の遺言 e157、恩師の手紙 e246（セレナを試すのではない）、絵本 e91、白いバラ e826
const e157 = g.scenes.find(x => x.id === 'e157');
if (!e157 || !(e157.text || '').includes('その教師を審査し、相応しいと認めた時、書斎の鍵を渡せ')) {
  throw new Error(`e157 mismatch: ${JSON.stringify(e157)}`);
}
const e246 = g.scenes.find(x => x.id === 'e246');
if (!e246 || !(e246.text || '').includes('セレナを試すのではない')) {
  throw new Error(`e246 mismatch: ${JSON.stringify(e246)}`);
}
const e91 = g.scenes.find(x => x.id === 'e91');
if (!e91 || !(e91.text || '').includes('日本語の絵本を読んでもらった')) {
  throw new Error(`e91 mismatch: ${JSON.stringify(e91)}`);
}
const e826 = g.scenes.find(x => x.id === 'e826');
if (!e826 || !(e826.text || '').includes('白いバラに囲まれて')) {
  throw new Error(`e826 mismatch: ${JSON.stringify(e826)}`);
}
// 前提：現行テキストに「検診」「ローザ」は 0 件（妊娠経過と命名の未対応確認）
if (g.scenes.some(n => (n.text || '').includes('検診'))) throw new Error('unexpected existing text: 検診');
if (g.scenes.some(n => (n.text || '').includes('ローザ'))) throw new Error('unexpected existing text: ローザ');
// フラグ付き状態探索（end ノードで停止）：挿入点 e266 への全到達状態が
// GOOD（e236 通過済み・e270 未通過）のみであること
const byId = {};
g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
function nxts(n, flags) {
  if (n.end) return [];
  if (n.choice) return n.choice.map(c => [c.jump, { ...flags, ...(c.set || {}) }]);
  if (n.branch) return [[(flags[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, flags]];
  if (n.jump) return [[n.jump, flags]];
  const i = byId[n.id].i;
  return g.scenes[i + 1] ? [[g.scenes[i + 1].id, flags]] : [];
}
const seen = new Set();
const q = [[g.scenes[0].id, {}, false, false]];
let anchorHits = 0;
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'e236';
  const isNormal = normal || id === 'e270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'e266') {
    anchorHits++;
    if (!isGood || isNormal) throw new Error(`e266 reached off GOOD route: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: e266=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e266').jump = 'e1180';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: e266 -> e1180..e1214 -> e267 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
