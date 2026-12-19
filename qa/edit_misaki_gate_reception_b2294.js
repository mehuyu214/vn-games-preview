// W2 質的改善：美咲編判定ゲート直前（s3回収の両尾 b1628／b1635
// 「五年分の言葉、ちゃんと届けられるよ」「飾らない言葉で、ちゃんと
// 伝えられるよ」の直後・判定ゲート b213-b217 の直前）に、
// 届けられると言ってもらえたらきっと伝わると決めたい気持ちと
// 「言い方を直せば伝わる」と思って受け取りの保証のために彼女の
// 言葉を直す逃げへのすれ違いと、相沢さんの受け取りを先取りしない
// 選び直し b2294-b2332 の挿入
// 診断（2026-12-19 22:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランでセレナ編判定ゲート e235 が対応済みとなり、
// 次回候補として挙がっていた残る判定ゲート直前の薄い場面
// （美咲編 b213-b217）を照合した。美咲編 b213-b217（s1／s2／s3
// 判定、2つ以上で GOOD b218、他は NORMAL b245）は、直前の選び直し
// b2181 が届けられることを提案の成果にしない軸であり、GOOD 側
// b2221 が答えを請求しない軸であり、b2293 が相沢のありがとうを
// 五年の答えにしない軸であり、NORMAL 側 b2030 が代わりに言って
// 言えなかった言葉を俺の言葉で埋めない軸であるのに対し、ここでは
// 受け取る側である相沢さんがどう受け取るかを、相沢さんが言葉を
// 口にする前に先に決めてしまうかどうかという受け取りの帰属の軸が
// 別であることを現行テキストで確認して対象にした（「先取り」
// 「受け取りを」「相沢さんの受け取りを先取り」は美咲編に未使用）。
// 現在場面では s3 回収の両尾 b1628／b1635「届けられるよ。」
// 「伝えられるよ。」から判定ゲート b213 へ直行し、GOOD は
// b218「相沢さん。」、NORMAL は b245「相沢さん。あの、」へ跳んで
// いた。だが現在場面で「届けられるよ」は相沢さんへ向き直った彼女
// 自身の言葉であり、届けられると言ってもらえたならきっと伝わると
// 決めて相沢さんの受け取りを先取りせず、「言い方を直せば伝わり
// ます」と言って受け取りの保証のために彼女の言葉を直しもせず、
// 相沢さんが自分の言葉で受け取れるよう相沢さんの受け取りを
// 先取りしないための手だったと選び直した場面を経ていないため、
// 「届けられるよ」「伝えられるよ」という彼女自身の言葉の帰属が
// 薄く、相沢さんへ言葉を渡し出す接続も弱かった。対応：s3 回収の
// 両尾 b1628／b1635 の直後・判定ゲート b213 の直前に、相沢さんへ
// 向き直った続きとして挿入した。悠太は「届けられると言ってもらえ
// たら、きっと伝わると決めたいです。でも、それは相沢さんの
// 受け取りを先取りしたいだけかもしれません」と先取りしたい気持ち
// を口にするが、美咲は「相沢さんの受け取りを、先に決めないで」と
// 小さく衝突する。悠太は「言い方を直せば伝わると思えば楽です」と
// 逃げの正体を認め、美咲は「届ける日も、伝える日も私の言葉。
// でも決められたら、相沢さんの受け取りが私の保証になるの」と
// 本音を口にする。悠太は「渡すなら、受け取りを決めず渡します。
// 聞くなら、相沢さんの言葉で聞きます」と向き合い方を選び直し、
// 美咲は「先取りか、彼女の言葉か。どちらも、相沢さんの言葉だね」
// と受けて、悠太「はい。相沢さんの言葉で聞きます」と返し、美咲
// 「うん、渡すね」と頷き、地の文「傘を磨いて手紙を添えようと
// 言ったことも、そのまま返そうと言ったことも、彼女が自分の言葉で
// 『五年分の言葉、ちゃんと届けられるよ』『飾らない言葉で、ちゃんと
// 伝えられるよ』と言える相沢さんの受け取りの先取りにせず、
// 『言い方を直せば伝わります』と言って受け取りの保証のために彼女
// の言葉を直しもせず、相沢さんが自分の言葉で受け取れるよう、
// 相沢さんの受け取りを先取りしないための手だった。美咲は相沢さん
// を見た」で判定ゲート b213 へ接続した。二つの回収型が先取り
// したい気持ちと言い方を直す逃げを引っ込めた後の彼女自身の言葉
// として読めるようになり、GOOD で彼女が手紙を渡し出す場面も
// NORMAL で言葉が喉で止まる場面も、受け取りを先取りしない者同士
// の続きとして地続きになった。判定条件・既存セーブ互換は不変、
// 台詞は9字以内、ノードID不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で挿入点の両尾への到達状態で
// s1／s2／s3 の全組合せが到達可能であることを検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const SCENE = [
  ['b2294', '', '「五年分の言葉、ちゃんと届けられるよ」「飾らない言葉で、ちゃんと伝えられるよ」——美咲は相沢さんへ向き直った。だが「きっと伝わります」と言えば、相沢さんがどう受け取るかを先に決めてしまう。「言い方を直せば伝わります」と言えば、受け取りを保証するために彼女の言葉を直すことになる。どちらも、相沢さんの言葉を相沢さんの言葉で聞くためのものではない。', 'b2295'],
  ['b2295', '悠太', '届けられると', 'b2296'],
  ['b2296', '悠太', '言ってもらえたら', 'b2297'],
  ['b2297', '悠太', 'きっと伝わると', 'b2298'],
  ['b2298', '悠太', '決めたいです', 'b2299'],
  ['b2299', '悠太', 'でも、それは', 'b2300'],
  ['b2300', '悠太', '相沢さんの', 'b2301'],
  ['b2301', '悠太', '受け取りを', 'b2302'],
  ['b2302', '悠太', '先取りしたいだけ', 'b2303'],
  ['b2303', '悠太', 'かもしれません', 'b2304'],
  ['b2304', '美咲', '相沢さんの', 'b2305'],
  ['b2305', '美咲', '受け取りを、', 'b2306'],
  ['b2306', '美咲', '先に決めないで', 'b2307'],
  ['b2307', '悠太', '言い方を', 'b2308'],
  ['b2308', '悠太', '直せば伝わると', 'b2309'],
  ['b2309', '悠太', '思えば楽です', 'b2310'],
  ['b2310', '美咲', '届ける日も、', 'b2311'],
  ['b2311', '美咲', '伝える日も', 'b2312'],
  ['b2312', '美咲', '私の言葉', 'b2313'],
  ['b2313', '美咲', 'でも決められたら、', 'b2314'],
  ['b2314', '美咲', '相沢さんの', 'b2315'],
  ['b2315', '美咲', '受け取りが', 'b2316'],
  ['b2316', '美咲', '私の保証に', 'b2317'],
  ['b2317', '美咲', 'なるの', 'b2318'],
  ['b2318', '悠太', '渡すなら、', 'b2319'],
  ['b2319', '悠太', '受け取りを', 'b2320'],
  ['b2320', '悠太', '決めず渡します', 'b2321'],
  ['b2321', '悠太', '聞くなら、', 'b2322'],
  ['b2322', '悠太', '相沢さんの', 'b2323'],
  ['b2323', '悠太', '言葉で聞きます', 'b2324'],
  ['b2324', '美咲', '先取りか、', 'b2325'],
  ['b2325', '美咲', '彼女の言葉か', 'b2326'],
  ['b2326', '美咲', 'どちらも、', 'b2327'],
  ['b2327', '美咲', '相沢さんの', 'b2328'],
  ['b2328', '美咲', '言葉だね', 'b2329'],
  ['b2329', '悠太', 'はい。相沢さんの', 'b2330'],
  ['b2330', '悠太', '言葉で聞きます', 'b2331'],
  ['b2331', '美咲', 'うん、渡すね', 'b2332'],
];

// 判定ゲート：b213-b217（s1／s2／s3 の2つ以上で b218、他は b245）
const gates = {
  b213: { flag: 's1', min: 1, then: 'b214', else: 'b216' },
  b214: { flag: 's2', min: 1, then: 'b218', else: 'b215' },
  b215: { flag: 's3', min: 1, then: 'b218', else: 'b245' },
  b216: { flag: 's2', min: 1, then: 'b217', else: 'b245' },
  b217: { flag: 's3', min: 1, then: 'b218', else: 'b245' },
};
for (const [id, br] of Object.entries(gates)) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || JSON.stringify(n.branch) !== JSON.stringify(br)) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n && n.branch)}`);
  }
}
// s3 回収ゲート：b1621 s3 1以上で b1622、他は b1629
const rg = g.scenes.find(x => x.id === 'b1621');
if (!rg || JSON.stringify(rg.branch) !== JSON.stringify({ flag: 's3', min: 1, then: 'b1622', else: 'b1629' })) {
  throw new Error(`b1621 branch mismatch: ${JSON.stringify(rg && rg.branch)}`);
}
const letterTail = g.scenes.find(x => x.id === 'b1628');
if (!letterTail || letterTail.name !== '美咲' || letterTail.text !== '届けられるよ。' || letterTail.jump !== 'b213') {
  throw new Error(`b1628 mismatch: ${JSON.stringify(letterTail)}`);
}
const plainTail = g.scenes.find(x => x.id === 'b1635');
if (!plainTail || plainTail.name !== '美咲' || plainTail.text !== '伝えられるよ。' || plainTail.jump !== 'b213') {
  throw new Error(`b1635 mismatch: ${JSON.stringify(plainTail)}`);
}
const a0 = g.scenes.find(x => x.id === 'b2181');
if (!a0 || a0.jump !== 'b1621' || !(a0.text || '').includes('届けられることを提案の成果にしないための手だった')) {
  throw new Error(`b2181 mismatch: ${JSON.stringify(a0)}`);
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
if (predsOf('b213').sort().join(',') !== 'b1628,b1635') {
  throw new Error(`b213 predecessors mismatch: ${JSON.stringify(predsOf('b213'))}`);
}
// 新規ID帯：b2293 が美咲編末尾、b2294 以降は未使用
const last = g.scenes.find(x => x.id === 'b2293');
if (!last) throw new Error('b2293 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= 2294) throw new Error(`unexpected id >= b2294: ${n.id}`);
}
// 前提：回収二型、既存の選び直し軸、判定後の入口
const checks = [
  ['b1626', '五年分の言葉、'],
  ['b1632', '飾らない'],
  ['b2181', '相沢さんの礼に先に答えて今日を閉じもせず'],
  ['b2221', '答えを請求しないための手だった'],
  ['b2293', '相沢のありがとうを五年の答えにしないための手だった'],
  ['b2030', '彼女の言えなかった言葉を俺の言葉で埋めず'],
  ['b218', '相沢さん。'],
  ['b245', '相沢さん。あの、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：s1／s2／s3 の設定箇所は選択肢 b35／b108／b191 のみ（各2件）
for (const [flag, nodeId] of [['s1', 'b35'], ['s2', 'b108'], ['s3', 'b191']]) {
  let cnt = 0;
  const nodes = new Set();
  for (const n of g.scenes) {
    if (n.set && (flag in n.set)) throw new Error(`unexpected node setter: ${n.id}`);
    if (!n.choice) continue;
    for (const c of n.choice) {
      if (c.set && flag in c.set) { cnt++; nodes.add(n.id); }
    }
  }
  if (cnt !== 2 || [...nodes].join(',') !== nodeId) {
    throw new Error(`${flag} setters mismatch: count=${cnt} nodes=${[...nodes]}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件（「言ってもらえたら」
// 「でも、それは」「かもしれません」「相沢さんの」「私の言葉」
// 「なるの」「聞くなら、」「どちらも、」「言葉だね」「言い方を」は
// 既存選び直し・回収にある汎用断片のため対象外）
for (const ph of ['先取り', '届けられると', 'きっと伝わると', '決めたいです', '受け取りを', '先取りしたいだけ', '先に決めないで', '直せば伝わると', '思えば楽です', '届ける日も、', '伝える日も', 'でも決められたら、', '受け取りが', '私の保証に', '渡すなら、', '決めず渡します', '言葉で聞きます', '先取りか、', '彼女の言葉か', 'はい。相沢さんの', 'うん、渡すね', 'どう受け取るか', '相沢さんの言葉を相沢さんの言葉で聞く', '受け取りを保証するために', '相沢さんの受け取りの先取りにせず', '受け取りの保証のために彼女の言葉を直し', '相沢さんの受け取りを先取りしないための手だった', '相沢さんが自分の言葉で受け取れるよう']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点の両尾への到達
// 状態で s1／s2／s3 の全組合せが到達可能であること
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
const q = [[g.scenes[0].id, {}]];
let hits = 0;
const combos = new Set();
const endsReached = new Set();
while (q.length) {
  const [id, f] = q.shift();
  const key = id + '|' + JSON.stringify(f);
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'b1628' || id === 'b1635') {
    hits++;
    combos.add(`${id}:s1=${f.s1 || 0},s2=${f.s2 || 0},s3=${f.s3 || 0}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  if (entry.n.end) endsReached.add(id);
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
}
if (!hits) throw new Error('anchors b1628/b1635 unreachable');
const hasLetter = [...combos].some(c => c.startsWith('b1628:'));
const hasPlain = [...combos].some(c => c.startsWith('b1635:'));
if (!hasLetter || !hasPlain) throw new Error(`s3 combos mismatch: ${[...combos]}`);
const flagCombos = new Set([...combos].map(c => c.split(':')[1]));
if (flagCombos.size !== 8) throw new Error(`s combos mismatch: ${[...flagCombos]}`);
if ([...endsReached].sort().join(',') !== 'b260,b293') throw new Error(`ends mismatch: ${[...endsReached]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'b1628').jump = 'b2294';
g.scenes.find(x => x.id === 'b1635').jump = 'b2294';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'b2332', name: '', text: '傘を磨いて手紙を添えようと言ったことも、そのまま返そうと言ったことも、彼女が自分の言葉で「五年分の言葉、ちゃんと届けられるよ」「飾らない言葉で、ちゃんと伝えられるよ」と言える相沢さんの受け取りの先取りにせず、「言い方を直せば伝わります」と言って受け取りの保証のために彼女の言葉を直しもせず、相沢さんが自分の言葉で受け取れるよう、相沢さんの受け取りを先取りしないための手だった。美咲は相沢さんを見た。', jump: 'b213' });

fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n');
console.log(`inserted b2294-b2332 (${SCENE.length + 1} nodes), anchor hits=${hits}, combos=${[...combos].sort().join(' ')}`);
