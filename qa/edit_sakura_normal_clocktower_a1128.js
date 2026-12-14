// W2 質的改善：桜編 NORMAL ルートに「時計台の下の小さなすれ違いと
// 待つことの選び直し」a1128-a1152 を挿入する
// 診断（2026-12-14 23:46 ラン、現行テキスト照合）：全5作品 GOOD の妊娠後の
// 小さな対立・和解が揃ったため、次は NORMAL 側の小さな対立・軸の回収を選ぶ。
// 桜 NORMAL は、個展の場面で藤堂「分からないままが、穏当なのです」
// （a288/a472）を聞いた後、a289 の地の文「さくらが時々見せる横顔は、
// 開けられなかったフィルムの話を、まだ続けているように見えた」から
// todo/doubt の回収を経て、a290「ねえ、悠太。来年も桜、撮ろうね」の
// 約束へ直行する。藤堂の言葉を悠太がどう受け止めたか、さくらとの間に
// すれ違いが起きたかは一度も描かれず、締めの横断歩道 a846「待つ時間も
// 写真の一部、だよ」と a855「待つ時間も写真の一部なら、この時間もいつか、
// 現像される日が来るはずだった」も、待つことを二人が選び直した場面を
// 経ないため軽い。現行テキストに「楽になりたかった」は 0 件。
// 対応：回収の両合流点 a950／a958 の直後・a290 の直前に、個展の帰り道
// 駅前・時計台の夕方の場面を挿入する（bg station・loc「駅前・時計台」・
// loctime「夕方」）。悠太は慰めのつもりで「分からないまま、でいいんだよ」と
// 藤堂の言葉をなぞるが、さくらには開ける未来を閉じる言葉に聞こえ
// 「……いいって、決めたの？ 穏当なのは、藤堂さんの言葉だよ。悠太も、
// そう思うの？」と小さく衝突する。悠太は「ごめん、さくら。俺が楽に
// なりたかった」と自分の逃げを認め、さくらは「開ける日は、分からないの。
// でも待つのは、やめないで」と本音を口にする。悠太は「待つよ。現像
// みたいに」と支え方を変え、さくらは「待つ時間も、写真の一部だよ」と
// 受けてカメラを構え、a290 の約束へ接続する。横断歩道 a846 の同じ言葉と
// a855 の地の文が、選び直した待つことの反響として読めるようになる。
// NORMAL の距離（「いい友達」a294、信号はまだ赤 a297）は変えない。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_sakura_normal_clocktower_a1128.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

const SCENE = [
  ['a1128', '', '個展の帰り道、駅前の時計台の下で、さくらはカメラを下げたまま立ち止まった。夕方の光が、横顔を長く伸ばしていた。藤堂の「分からないままが穏当」という言葉が、まだ耳に残っていた。', 'a1129', { bg: 'station', loc: '駅前・時計台', loctime: '夕方' }],
  ['a1129', '悠太', '分からないまま、', 'a1130'],
  ['a1130', '悠太', 'でいいんだよ', 'a1131'],
  ['a1131', 'さくら', '……いいって、', 'a1132'],
  ['a1132', 'さくら', '決めたの？', 'a1133'],
  ['a1133', '悠太', 'え？', 'a1134'],
  ['a1134', 'さくら', '穏当なのは、', 'a1135'],
  ['a1135', 'さくら', '藤堂さんの', 'a1136'],
  ['a1136', 'さくら', '言葉だよ', 'a1137'],
  ['a1137', 'さくら', '悠太も、', 'a1138'],
  ['a1138', 'さくら', 'そう思うの？', 'a1139'],
  ['a1139', '悠太', 'ごめん、さくら', 'a1140'],
  ['a1140', '悠太', '俺が楽に', 'a1141'],
  ['a1141', '悠太', 'なりたかった', 'a1142'],
  ['a1142', 'さくら', '……ううん', 'a1143'],
  ['a1143', 'さくら', '開ける日は、', 'a1144'],
  ['a1144', 'さくら', '分からないの', 'a1145'],
  ['a1145', 'さくら', 'でも待つのは、', 'a1146'],
  ['a1146', 'さくら', 'やめないで', 'a1147'],
  ['a1147', '悠太', '待つよ', 'a1148'],
  ['a1148', '悠太', '現像みたいに', 'a1149'],
  ['a1149', 'さくら', '待つ時間も、', 'a1150'],
  ['a1150', 'さくら', '写真の一部だよ', 'a1151'],
  ['a1151', '悠太', 'うん、覚えてる', 'a1152'],
  ['a1152', '', 'さくらは小さく笑って、カメラを構えた。時計台と夕焼けと、隣に立つ俺の影。シャッターの音は、約束を守った夜よりも、少しだけ軽かった。', 'a290'],
];

// 判定ゲート：a207（trust>=2）→ a208（GOOD）、else は a277（NORMAL）
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2 ||
    gate.branch.then !== 'a208' || gate.branch.else !== 'a277') {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：回収の両合流点 a950／a958（現行 jump はともに a290）と合流点 a290
const p1 = g.scenes.find(x => x.id === 'a950');
if (!p1 || p1.jump !== 'a290' || !(p1.text || '').includes('ありがとう')) {
  throw new Error(`a950 mismatch: ${JSON.stringify(p1)}`);
}
const p2 = g.scenes.find(x => x.id === 'a958');
if (!p2 || p2.jump !== 'a290' || !(p2.text || '').includes('悠太')) {
  throw new Error(`a958 mismatch: ${JSON.stringify(p2)}`);
}
const preds = g.scenes.filter(n => n.jump === 'a290').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['a950', 'a958'])) {
  throw new Error(`a290 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'a290');
if (!m1 || m1.name !== 'さくら' || !(m1.text || '').includes('ねえ、悠太')) {
  throw new Error(`a290 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：藤堂の言葉 a288/a472、横断歩道の反響先 a846、締めの地の文 a855
const a288 = g.scenes.find(x => x.id === 'a288');
if (!a288 || !(a288.text || '').includes('分からないままが、')) {
  throw new Error(`a288 mismatch: ${JSON.stringify(a288)}`);
}
const a472 = g.scenes.find(x => x.id === 'a472');
if (!a472 || !(a472.text || '').includes('穏当なのです')) {
  throw new Error(`a472 mismatch: ${JSON.stringify(a472)}`);
}
const a846 = g.scenes.find(x => x.id === 'a846');
if (!a846 || !(a846.text || '').includes('写真の一部')) {
  throw new Error(`a846 mismatch: ${JSON.stringify(a846)}`);
}
const a855 = g.scenes.find(x => x.id === 'a855');
if (!a855 || !(a855.text || '').includes('待つ時間も写真の一部なら')) {
  throw new Error(`a855 mismatch: ${JSON.stringify(a855)}`);
}
// 前提：現行テキストに「なりたかった」は 0 件（悠太の逃げの未対応確認）
if (g.scenes.some(n => (n.text || '').includes('なりたかった'))) throw new Error('unexpected existing text: なりたかった');
// フラグ付き状態探索（end ノードで停止）：挿入点 a950／a958 への全到達状態が
// NORMAL（a277 通過済み・a208 未通過、trust=1）のみであること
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
  if (id === 'a950' || id === 'a958') {
    anchorHits++;
    if (!isNormal || isGood) throw new Error(`${id} reached off NORMAL route: ${JSON.stringify(f)}`);
    if ((f.trust || 0) !== 1) throw new Error(`${id} reached with trust!=1: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: a950/a958=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a950').jump = 'a1128';
g.scenes.find(x => x.id === 'a958').jump = 'a1128';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: a950/a958 -> a1128..a1152 -> a290 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
