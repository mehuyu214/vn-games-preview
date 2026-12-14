// W2 質的改善：桜編 中盤（個展中止の場面、a392→a115 の選択肢直前）に
// 「また次がある」という慰めの言葉への小さなすれ違いと、慰めではなく
// 具体的な行動を選ぶことへの接続 a1153-a1176 を挿入する
// 診断（2026-12-15 04:46 ラン、現行テキスト照合）：前ラン候補
// 「各作品のレビュー残項目を現行テキストと照合し、中盤の場面と
// 接続できる小さな対立・軸の回収を1つ選ぶこと」に対応。桜編
// レビュー E1（告白後に物語的な対立・障害が皆無、唯一の事件は
// 額縁のヒビ級の小事）と B4（賛辞・定型の応答の反復）が指す中盤の
// 山場候補が、個展中止の場面（a102-a115）である。現行では、
// さくらが「……仕方ないよ」（a108）と平らな声で受け、悠太が内心で
// 「（逃げないのは写真で、お前は逃げてる）」（a114/a703/a392）と
// 見抜いた直後に、いきなり選択肢 a115「中止の理由を追及する／
// 代わりに店で小展示を提案」へ直行する。悠太が内心の洞察と裏腹に
// 安易な慰めを口にしてさくらに受け止められなかったことも、
// 選択肢の二つが「慰めではなく具体的な手」である理由も描かれず、
// 選択の重みが薄い（「次って」「慰め」「楽になりたくて」
// 「この写真たちを」は現行テキストに 0 件）。
// 対応：a392「お前は逃げてる）」の直後・選択肢 a115 の直前に、
// 同じ写真館の夕方の続きとして挿入する。悠太は慰めのつもりで
// 「また、次があるよ。きっと」と言うが、さくらには三日後の個展を
// なかったことにする言葉に聞こえ「次って、いつ？ 三日後の、
// この個展は？ なかったことにするの？」と小さく衝突する。悠太は
// 「ごめん。楽になりたくて言った」と自分の逃げを認める。さくらは
// 「次、じゃなくて。この写真たちを見てほしいの」と本音を口にし、
// 悠太は「慰めじゃなく、ちゃんと見る」と支え方を変える。さくらは
// 「……うん。ありがとう」と受けて選択肢 a115 へ接続する。
// これで二つの選択肢（理由を追及する／店で小展示を提案する）が、
// 慰めの言葉を引っ込めた後の具体的な手として読めるようになる。
// 判定条件（a207 trust>=2）・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_sakura_mid_exhibition_a1153.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

const SCENE = [
  ['a1153', '', '悠太は言葉を探した。慰めの言葉は、すぐに出てきた。内心で見抜いたはずの逃げを、自分の口がなぞろうとしていた。', 'a1154'],
  ['a1154', '悠太', 'また、次が', 'a1155'],
  ['a1155', '悠太', 'あるよ', 'a1156'],
  ['a1156', '悠太', 'きっと', 'a1157'],
  ['a1157', 'さくら', '次って、', 'a1158', { face: 'serious', char: true }],
  ['a1158', 'さくら', 'いつ？', 'a1159', { face: 'serious', char: true }],
  ['a1159', '悠太', 'え？', 'a1160'],
  ['a1160', 'さくら', '三日後の、', 'a1161', { face: 'sad', char: true }],
  ['a1161', 'さくら', 'この個展は？', 'a1162', { face: 'sad', char: true }],
  ['a1162', 'さくら', 'なかったことに', 'a1163', { face: 'sad', char: true }],
  ['a1163', 'さくら', 'するの？', 'a1164', { face: 'sad', char: true }],
  ['a1164', '悠太', 'ごめん', 'a1165'],
  ['a1165', '悠太', '楽になりたくて', 'a1166'],
  ['a1166', '悠太', '言った', 'a1167'],
  ['a1167', 'さくら', '……ううん', 'a1168', { face: 'sad', char: true }],
  ['a1168', 'さくら', '次、じゃなくて', 'a1169', { face: 'serious', char: true }],
  ['a1169', 'さくら', 'この写真たちを', 'a1170', { face: 'serious', char: true }],
  ['a1170', 'さくら', '見てほしいの', 'a1171', { face: 'serious', char: true }],
  ['a1171', '悠太', 'ああ', 'a1172'],
  ['a1172', '悠太', '慰めじゃなく', 'a1173'],
  ['a1173', '悠太', 'ちゃんと、見る', 'a1174'],
  ['a1174', 'さくら', '……うん', 'a1175', { face: 'smile', char: true }],
  ['a1175', 'さくら', 'ありがとう', 'a1176', { face: 'smile', char: true }],
  ['a1176', '', '慰めの言葉を、引っ込めた。残るのは、理由を聞くか、場所を作るか。具体的な手は、二つだけだった。', 'a115'],
];

// 判定ゲート：a207（trust>=2 で a208=GOOD、他は a277=NORMAL）
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2 ||
    gate.branch.then !== 'a208' || gate.branch.else !== 'a277') {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：a392（現行 jump は a115）と選択肢 a115
const p1 = g.scenes.find(x => x.id === 'a392');
if (!p1 || p1.jump !== 'a115' || !(p1.text || '').includes('お前は逃げてる')) {
  throw new Error(`a392 mismatch: ${JSON.stringify(p1)}`);
}
const preds = g.scenes.filter(n => n.jump === 'a115').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['a392'])) {
  throw new Error(`a115 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'a115');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'a116' || m1.choice[1].jump !== 'a123') {
  throw new Error(`a115 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：平らな声 a109、内心 a114、個展中止 a104
const a109 = g.scenes.find(x => x.id === 'a109');
if (!a109 || !(a109.text || '').includes('声が平らだ')) {
  throw new Error(`a109 mismatch: ${JSON.stringify(a109)}`);
}
const a104 = g.scenes.find(x => x.id === 'a104');
if (!a104 || !(a104.text || '').includes('個展、中止')) {
  throw new Error(`a104 mismatch: ${JSON.stringify(a104)}`);
}
// 前提：現行テキストに「次って」「慰め」「楽になりたくて」「この写真たちを」は 0 件
if (g.scenes.some(n => (n.text || '').includes('次って'))) throw new Error('unexpected existing text: 次って');
if (g.scenes.some(n => (n.text || '').includes('慰め'))) throw new Error('unexpected existing text: 慰め');
if (g.scenes.some(n => (n.text || '').includes('楽になりたくて'))) throw new Error('unexpected existing text: 楽になりたくて');
if (g.scenes.some(n => (n.text || '').includes('この写真たちを'))) throw new Error('unexpected existing text: この写真たちを');
// フラグ付き状態探索（end ノードで停止）：挿入点 a392 への全到達状態が
// 判定ゲート a207 の前（a208・a277 とも未通過）であること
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
  const isGood = good || id === 'a208';
  const isNormal = normal || id === 'a277';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'a392') {
    anchorHits++;
    if (isGood || isNormal) throw new Error(`${id} reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: a392=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a392').jump = 'a1153';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: a392 -> a1153..a1176 -> a115 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
