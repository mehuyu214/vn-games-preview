// W2 質的改善：美咲編 中盤（店長の告白の直後、b1170→選択肢 b155 の直前）に
// 「連絡先を聞けば早いのに」という悠太の焦りへの小さなすれ違いと、
// 待つことを美咲自身の選択として選び直す場面 b1801-b1825 を挿入する
// 診断（2026-12-15 05:46 ラン、現行テキスト照合）：前ラン候補
// 「美咲編レビュー E1 の昼シフト・収入の火種」は現行テキストでは
// 店長・閉店の筋に置き換わり、時給・収入の場面は消えていた。
// 代わりに中盤の山場候補として、店長が「言うと、待てなくなるだろ。
// 人はさ、答えを知ると急ぐから」（b147/b1061/b558/b1019）と五年の
// 沈黙の理由を明かし、美咲が「五年、守ってくれて。シフトも、傘も、
// 全部」（b344-b747）と礼を言い、店長が「礼は、傘を返せてからにしな。
// ……まだ終わってないんだから」（b154-b1170）と受ける場面を再照合した。
// 現行ではこの直後に選択肢 b155「店長に、相沢の連絡先を聞く／店長を
// 信じて、雨を待つ」へ直行する。店長の「答えを知ると急ぐ」への反応は
// 誰も示さず、悠太が焦って聞こうとしたことも、美咲が待つことを自分の
// 選択として守ったことも描かれないため、選択の重みが薄い（「急ぐな」
// 「苦しくて」「私が選んだ」「言われたばかり」「私が決める」は現行
// テキストに 0 件）。wait 側 b158「待ちます。五年間、そうしてきたんです。
// 今さら、変えられません」も、選び直しの場面を経ないため惰性のように
// 軽い。
// 対応：b1170「ないんだから」の直後・選択肢 b155 の直前に同じ店内の
// 続きとして挿入する。悠太は「連絡先、聞けば早いのに」と焦りを口に
// するが、美咲は「悠太くん、急ぐなって言われたばかりだよ」と小さく
// 衝突する。悠太は「五年も待って、何も言えずに終わるなんて」と
// 押し返すが、美咲は「終わるかは、私が決める」と自分の言葉で守る。
// 悠太は「ごめんなさい。待つ姿を、見てるのが苦しくて」と自分の焦りの
// 正体を認め、美咲は「待つのは、私が選んだの。五年も、ずっと」と
// 本音を口にする。悠太は「分かりました。急がないで、考えます」と
// 支え方を変え、地の文「聞くことと急ぐことは、同じではないはず
// だった」で選択肢 b155 へ接続する。二つの選択肢（聞く／待つ）が、
// 焦りを引っ込めた後の具体的な手として読めるようになり、
// b158 の「五年間、そうしてきた」が選び直した待つことの反響になる。
// 判定条件（b213-b216 の s1/s2/s3 ゲート）・既存セーブ互換は不変、
// 台詞は9字以内、ノードID不変、全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_misaki_mid_hurry_b1801.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'misaki');

const SCENE = [
  ['b1801', '', '店長の言葉が、店内に落ちた。答えを知ると、人は急ぐ。俺の口は、もう開きかけていた。', 'b1802'],
  ['b1802', '悠太', '連絡先、', 'b1803'],
  ['b1803', '悠太', '聞けば', 'b1804'],
  ['b1804', '悠太', '早いのに', 'b1805'],
  ['b1805', '美咲', '悠太くん、', 'b1806', { face: 'serious', char: true }],
  ['b1806', '美咲', '急ぐなって', 'b1807', { face: 'serious', char: true }],
  ['b1807', '美咲', '言われたばかり', 'b1808', { face: 'serious', char: true }],
  ['b1808', '美咲', 'だよ', 'b1809', { face: 'serious', char: true }],
  ['b1809', '悠太', '五年も待って、', 'b1810'],
  ['b1810', '悠太', '何も言えずに', 'b1811'],
  ['b1811', '悠太', '終わるなんて', 'b1812'],
  ['b1812', '美咲', '終わるかは、', 'b1813', { face: 'sad', char: true }],
  ['b1813', '美咲', '私が決める', 'b1814', { face: 'sad', char: true }],
  ['b1814', '悠太', 'ごめんなさい', 'b1815'],
  ['b1815', '悠太', '待つ姿を、', 'b1816'],
  ['b1816', '悠太', '見てるのが', 'b1817'],
  ['b1817', '悠太', '苦しくて', 'b1818'],
  ['b1818', '美咲', '……うん', 'b1819', { face: 'sad', char: true }],
  ['b1819', '美咲', '待つのは、', 'b1820', { face: 'sad', char: true }],
  ['b1820', '美咲', '私が選んだの', 'b1821', { face: 'serious', char: true }],
  ['b1821', '美咲', '五年も、ずっと', 'b1822', { face: 'serious', char: true }],
  ['b1822', '悠太', '分かりました', 'b1823'],
  ['b1823', '悠太', '急がないで、', 'b1824'],
  ['b1824', '悠太', '考えます', 'b1825'],
  ['b1825', '', '急ぐな、と言われた。けれど、聞くことと急ぐことは、同じではないはずだった。答えは、二つある気がした。', 'b155'],
];

// 判定ゲート：b213(s1)→b214(s2)→b218=GOOD / b215(s3)→b218|b245 / b216(s2)→b217|b245
const gate = g.scenes.find(x => x.id === 'b213');
if (!gate || !gate.branch || gate.branch.flag !== 's1' || gate.branch.min !== 1 ||
    gate.branch.then !== 'b214' || gate.branch.else !== 'b216') {
  throw new Error(`b213 branch mismatch: ${JSON.stringify(gate)}`);
}
const gate2 = g.scenes.find(x => x.id === 'b214');
if (!gate2 || !gate2.branch || gate2.branch.flag !== 's2' || gate2.branch.min !== 1 ||
    gate2.branch.then !== 'b218' || gate2.branch.else !== 'b215') {
  throw new Error(`b214 branch mismatch: ${JSON.stringify(gate2)}`);
}
// 挿入点：b1170（店長「ないんだから」、現行 jump は b155）と選択肢 b155
const p1 = g.scenes.find(x => x.id === 'b1170');
if (!p1 || p1.jump !== 'b155' || p1.name !== '店長' || !(p1.text || '').includes('ないんだから')) {
  throw new Error(`b1170 mismatch: ${JSON.stringify(p1)}`);
}
const preds = g.scenes.filter(n => n.jump === 'b155').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['b1170'])) {
  throw new Error(`b155 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'b155');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'b156' || m1.choice[1].jump !== 'b158') {
  throw new Error(`b155 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：店長の沈黙の理由 b147/b1061、美咲の礼 b747、店長の受け b373
const b147 = g.scenes.find(x => x.id === 'b147');
if (!b147 || !(b147.text || '').includes('言うと、待て')) {
  throw new Error(`b147 mismatch: ${JSON.stringify(b147)}`);
}
const b747 = g.scenes.find(x => x.id === 'b747');
if (!b747 || !(b747.text || '').includes('シフトも、')) {
  throw new Error(`b747 mismatch: ${JSON.stringify(b747)}`);
}
const b373 = g.scenes.find(x => x.id === 'b373');
if (!b373 || !(b373.text || '').includes('まだ終わって')) {
  throw new Error(`b373 mismatch: ${JSON.stringify(b373)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const p of ['急ぐな', '苦しくて', '私が選んだ', '言われたばかり', '五年も待って', '私が決める', '見てるのが', '考えます', '答えを知ると']) {
  if (g.scenes.some(n => (n.text || '').includes(p))) throw new Error(`unexpected existing text: ${p}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 b1170 への全到達状態が
// 判定ゲートの前（b218・b245 とも未通過）であること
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
  const isGood = good || id === 'b218';
  const isNormal = normal || id === 'b245';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'b1170') {
    anchorHits++;
    if (isGood || isNormal) throw new Error(`${id} reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: b1170=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'b1170').jump = 'b1801';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: b1170 -> b1801..b1825 -> b155 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
