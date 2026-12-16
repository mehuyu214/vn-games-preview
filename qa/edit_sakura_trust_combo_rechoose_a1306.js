// W2 質的改善：桜編 判定直前（a923/a930→組合せ回収 a931→判定ゲート
// a207 の直前）に、彼女の決断を俺の言葉で決めたい気持ちと決める重さを
// 一人に預ける沈黙へのすれ違いと、言う／受けるの選び直し
// a1306-a1336 を挿入する
// 診断（2026-12-16 13:46 ラン、現行テキスト照合）：前ラン候補
// 「GOOD/NORMAL 後段の回収場面の再照合を続け、回収台詞の直前に現在
// 場面の選び直しが無い回収1件に同じ手順で小さな対立・軸の回収を
// 追加する」に対応し、各作品の判定後・判定直前の組合せ回収の直前
// 場面を照合した。美咲編 GOOD b1656（08:46）・凛編 NORMAL c1334
// （10:46）・美咲編 NORMAL b1636（11:46）・優奈編 NORMAL d1598
// （12:46）は対応済み。次に薄かったのは桜編の組合せ回収 a931 だった。
// 決断の夜の地の文 a206「開けるか、渡すか。どちらを選んでも、もう
// 後戻りはできない」から todo 回収 a916（a917-a923「聞いてくれたから
// わたし、決められる。ありがとう、悠太」／a924-a930「隣が俺の場所
// だって言ってくれた。だから、わたし自分で決められる。ありがとう、
// 悠太」）を経て組合せ回収 a931 へ直行していた。回収は型により
// 「一緒に開けようって言ってくれた。怖くないよ、悠太となら。じゃあ、
// 開けよう」（a932-a936、trust 3）／「約束は約束だって言ってくれた。
// 守るって、決めたんだよね。じゃあ、渡そう」（a937-a941、trust 1）
// であり、判定ゲート a207 で GOOD a208「暗室の赤い灯の下、さくらと
// 二人、缶を開けた」／NORMAL a277「缶は開けられなかった。約束は
// 守られた」へ進む。だが決断の夜の現在場面で悠太は一言も発しておら
// ず、開けようと言うことも黙って待つことも彼女の決断を俺の言葉で
// 決めず決める重さを一人に預けず彼女が自分の言葉で「じゃあ」と
// 言えるよう隣で受けるための手だったと選び直した場面を経ていない
// ため、「言ってくれた」という帰属と「じゃあ、開けよう／渡そう」
// という彼女自身の決断の根拠が薄かった（「私の決断を」「決めさせ
// ないで」「俺の言葉で」「決めたいだけ」「黙るのは楽」「決める重さ」
// 「一人にできます」「決めるのは私」「願いは俺の」「言葉で言います」
// 「さくらのまま」「隣で受けます」「私の決断だね」「自分の言葉で」
// 「缶を両手で」「持ち直した」「決断を受ける」は現行テキストに
// 0 件）。開けようと繰り返すことがあの日の俺の言葉で彼女の決断を
// 決めてしまうことと紙一重であることも、黙って待つことが決める
// 重さを彼女一人に預ける楽さと表裏であることも描かれていなかった。
// 選択肢 a197 直前の選び直し（a1252-a1276、約束を盾にせず真実から
// 逃げず一人にしない軸）とは別に、ここでは決断の帰属そのものを軸に
// した。対応：a923・a930 の直後・組合せ回収 a931 の直前に同じ暗室の
// 棚の前の続きとして挿入した。悠太は「開けよう、と言いたいです。
// でも、俺の言葉で決めたいだけかもしれません」と決めたい気持ちを
// 口にするが、さくらは「私の決断を、決めさせないで」と小さく衝突
// する。悠太は「黙るのは楽です。決める重さを一人にできます」と
// 逃げの正体を認め、さくらは「決めるのは私。でも、重いの。そばに、
// いてほしいの」と本音を口にする。悠太は「言うなら、願いは俺の
// 言葉で言います。決断は、さくらのまま。黙るなら、重さから目を
// そらさず、隣で受けます」と向き合い方を選び直し、さくらは「開ける
// か、渡すか。どちらも、私の決断だね」と受けて、地の文「開けようと
// 言うことも、黙って待つことも、彼女の決断を俺の言葉で決めず、
// 決める重さを一人に預けず、彼女が自分の言葉で「じゃあ」と言える
// よう隣で受けるための手だった。さくらは缶を両手で持ち直した」で
// 組合せ回収 a931 へ接続した。二つの回収型が彼女の決断を決めたい
// 気持ちと重さを一人に預ける沈黙を引っ込めた後の具体的な手として
// 読めるようになり、合流後の GOOD a208「二人、缶を開けた」も
// NORMAL a279「……本当に、いいのか」も彼女自身の決断を受ける言葉
// として地続きになった。edit スクリプトのフラグ付き状態探索で
// 挿入点 a923・a930 への全到達状態が判定ゲートの前（a208・a277 とも
// 未通過）のみであり、trust が 1／3 の両型・todo が 0／1 の両型とも
// 到達可能であることを検証済み。判定条件・既存セーブ互換は不変、
// 台詞は9字以内、ノードID不変、全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a1306', '', '暗室の棚の前で、さくらは缶に手を添えたまま、こちらを見た。開けようと言えば、あの日の俺の言葉で彼女の決断を決めてしまう。黙って待てば、決める重さを彼女一人に預けてしまう。どちらも、そのままでは彼女の決断を受けることにはならなかった。', 'a1307'],
  ['a1307', '悠太', '開けよう、と', 'a1308'],
  ['a1308', '悠太', '言いたいです', 'a1309'],
  ['a1309', '悠太', 'でも、俺の言葉で', 'a1310'],
  ['a1310', '悠太', '決めたいだけかも', 'a1311'],
  ['a1311', '悠太', 'しれません', 'a1312'],
  ['a1312', 'さくら', '私の決断を、', 'a1313', { face: 'serious', char: true }],
  ['a1313', 'さくら', '決めさせないで', 'a1314', { face: 'serious', char: true }],
  ['a1314', '悠太', '黙るのは楽です', 'a1315'],
  ['a1315', '悠太', '決める重さを', 'a1316'],
  ['a1316', '悠太', '一人にできます', 'a1317'],
  ['a1317', 'さくら', '決めるのは私', 'a1318', { face: 'sad', char: true }],
  ['a1318', 'さくら', 'でも、重いの', 'a1319', { face: 'sad', char: true }],
  ['a1319', 'さくら', 'そばに、', 'a1320', { face: 'sad', char: true }],
  ['a1320', 'さくら', 'いてほしいの', 'a1321', { face: 'sad', char: true }],
  ['a1321', '悠太', '言うなら、', 'a1322'],
  ['a1322', '悠太', '願いは俺の', 'a1323'],
  ['a1323', '悠太', '言葉で言います', 'a1324'],
  ['a1324', '悠太', '決断は、', 'a1325'],
  ['a1325', '悠太', 'さくらのまま', 'a1326'],
  ['a1326', '悠太', '黙るなら、', 'a1327'],
  ['a1327', '悠太', '重さから', 'a1328'],
  ['a1328', '悠太', '目をそらさず、', 'a1329'],
  ['a1329', '悠太', '隣で受けます', 'a1330'],
  ['a1330', 'さくら', '開けるか、', 'a1331', { face: 'smile', char: true }],
  ['a1331', 'さくら', '渡すか', 'a1332', { face: 'smile', char: true }],
  ['a1332', 'さくら', 'どちらも、', 'a1333', { face: 'smile', char: true }],
  ['a1333', 'さくら', '私の決断だね', 'a1334', { face: 'smile', char: true }],
  ['a1334', '悠太', 'うん。隣で', 'a1335'],
  ['a1335', '悠太', 'いるよ', 'a1336'],
  ['a1336', '', '開けようと言うことも、黙って待つことも、彼女の決断を俺の言葉で決めず、決める重さを一人に預けず、彼女が自分の言葉で「じゃあ」と言えるよう隣で受けるための手だった。さくらは缶を両手で持ち直した。', 'a931'],
];

// 判定ゲート：trust 2以上で GOOD a208、他は NORMAL a277
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || JSON.stringify(gate.branch) !== JSON.stringify({ flag: 'trust', min: 2, then: 'a208', else: 'a277' })) {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate && gate.branch)}`);
}
// 組合せ回収：a931 trust 2以上で a932、他は a937、二型とも a207 へ合流
const combo = g.scenes.find(x => x.id === 'a931');
if (!combo || JSON.stringify(combo.branch) !== JSON.stringify({ flag: 'trust', min: 2, then: 'a932', else: 'a937' })) {
  throw new Error(`a931 branch mismatch: ${JSON.stringify(combo && combo.branch)}`);
}
for (const tail of ['a936', 'a941']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'a207') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：a923・a930（ともに「ありがとう、悠太」、jump a931）、
// a931 の前任は a923・a930 のみ、a923 の前任は a922 のみ、
// a930 の前任は a929 のみ
for (const anchorId of ['a923', 'a930']) {
  const anchor = g.scenes.find(x => x.id === anchorId);
  if (!anchor || anchor.jump !== 'a931' || anchor.choice || anchor.branch || anchor.end ||
      anchor.name !== 'さくら' || anchor.text !== 'ありがとう、悠太') {
    throw new Error(`${anchorId} mismatch: ${JSON.stringify(anchor)}`);
  }
}
function predsOf(target) {
  const r = [];
  g.scenes.forEach((n, i) => {
    if (n.jump === target) r.push(n.id);
    if (n.choice) n.choice.forEach(c => { if (c.jump === target) r.push(n.id); });
    if (n.branch && (n.branch.then === target || n.branch.else === target)) r.push(n.id);
    if (!n.jump && !n.choice && !n.branch && !n.end &&
        g.scenes[i + 1] && g.scenes[i + 1].id === target) r.push(n.id);
  });
  return r;
}
if (predsOf('a931').sort().join(',') !== 'a923,a930') {
  throw new Error(`a931 predecessors mismatch: ${JSON.stringify(predsOf('a931'))}`);
}
if (predsOf('a923').join(',') !== 'a922') {
  throw new Error(`a923 predecessors mismatch: ${JSON.stringify(predsOf('a923'))}`);
}
if (predsOf('a930').join(',') !== 'a929') {
  throw new Error(`a930 predecessors mismatch: ${JSON.stringify(predsOf('a930'))}`);
}
// 前提：todo 回収 a916 と二型、決断の夜 a206、回収二型、
// GOOD a208・NORMAL a277/a279 の文面
const todo = g.scenes.find(x => x.id === 'a916');
if (!todo || JSON.stringify(todo.branch) !== JSON.stringify({ flag: 'todo', min: 1, then: 'a917', else: 'a924' })) {
  throw new Error(`a916 branch mismatch: ${JSON.stringify(todo && todo.branch)}`);
}
const checks = [
  ['a206', '開けるか、渡すか'], ['a206', '後戻りはできない'],
  ['a922', 'わたし、決められる'], ['a929', '自分で決められる'],
  ['a932', '一緒に開けようって'], ['a934', '怖くないよ、'],
  ['a936', 'じゃあ、開けよう'],
  ['a937', '約束は約束だって'], ['a940', '決めたんだよね。'],
  ['a941', 'じゃあ、渡そう'],
  ['a208', '二人、缶を開けた'], ['a277', '約束は守られた'],
  ['a279', '本当に'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：trust の設定箇所は a197 のみ（3／1 の代入仕様）
const c197 = g.scenes.find(x => x.id === 'a197');
if (!c197 || !c197.choice || c197.choice[0].set.trust !== 3 || c197.choice[1].set.trust !== 1) {
  throw new Error(`a197 set mismatch: ${JSON.stringify(c197 && c197.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'trust' in c.set && n.id !== 'a197') {
      throw new Error(`unexpected trust setter: ${n.id}`);
    }
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['私の決断を', '決めさせないで', '俺の言葉で', '決めたいだけ', '黙るのは楽', '決める重さ', '一人にできます', '決めるのは私', '願いは俺の', '言葉で言います', 'さくらのまま', '隣で受けます', '私の決断だね', '自分の言葉で', '缶を両手で', '持ち直した', '決断を受ける']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 a923・a930 への
// 全到達状態が判定ゲートの前（a208・a277 とも未通過）のみであり、
// trust が 1／3 の両型・todo が 0／1 の両型とも到達可能であること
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
let hits = 0;
const trustAtAnchor = new Set();
const todoAtAnchor = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'a208';
  const isNormal = normal || id === 'a277';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'a923' || id === 'a930') {
    hits++;
    if (isGood || isNormal) throw new Error(`${id} reached past gate: ${JSON.stringify(f)}`);
    trustAtAnchor.add(f.trust || 0);
    todoAtAnchor.add(f.todo || 0);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: a923/a930');
const tvals = [...trustAtAnchor].sort((a, b) => a - b);
if (tvals.join(',') !== '1,3') throw new Error(`trust at anchors mismatch: ${JSON.stringify(tvals)}`);
const dvals = [...todoAtAnchor].sort((a, b) => a - b);
if (dvals.join(',') !== '0,1') throw new Error(`todo at anchors mismatch: ${JSON.stringify(dvals)}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a923').jump = 'a1306';
g.scenes.find(x => x.id === 'a930').jump = 'a1306';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: a923/a930 -> a1306..a1336 -> a931 -> a207 (${SCENE.length} new nodes, anchor hits ${hits}, trust ${tvals.join('/')}, todo ${dvals.join('/')})`);
