// W2 質的改善：美咲編 b53 区間（長地の文なし31ノード）の履行欠落解消。
// 美咲が「あの人は今、どこにいるんですか。元気なんですか、教えて
// ください」と聞いたのに、相沢は「今日は、これを見られただけで
// 十分です」と居場所に答えず、「また雨の日に。預かっていただけ
// ますか」とだけ言って去り、美咲は「預かります。今度こそ、ちゃんと
// 返します。約束しますから」と受けたまま、雨の中へ出ていく地の文
// （b59）へ直行していた。そのままでは答えなかったことが拒絶として、
// 聞き直さなかったことが諦めとして閉じてしまう。答えなかったことを
// 拒絶にも、聞き直さないことを諦めにもせず、答えは相沢さんのものの
// まま今日はここまでとして見送る選び直し b3564 以降を b447 の直後に
// 挿入し、b59 へ接続する。
// 診断（2027-01-02 15:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。長地の文（地の文
// 40字以上）なし区間を経路ベースで再走査し、末尾・直後に挿入済み選び
// 直しがある処理済み区間と告白・ED直前・H等の山場区間を除いた31ノードの
// 美咲編 b53 区間を現行テキストで確認した。区間直前の b3456 以降は
// 「友人／知人」の言い直しを裁かない軸、区間直後の b3202 以降は
// 「預かります」の約束を俺の約束にしない軸であるのに対し、ここでは
// 相沢が答えなかったことと美咲が聞き直さなかったことの受け取り方
// ——拒絶にするのか、諦めにするのか——という軸が別であることを
// 確認した（新規フレーズ「今日はここまで」「聞き直」「居場所」
// 「答えなかった」は美咲編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b447 到達状態と b59 到達状態が
// 同集合であること、変更後に新規場面到達状態が b447 と同集合で
// b59 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「あの人は今、どこにいるんですか」——美咲さんの問いに、相沢さんは答えなかった。「今日は、これを見られただけで十分です」。俺は一歩、ドアへ進みかけた。呼び止めて、居場所だけでも聞き出せば、五年の空白が少しは埋まる気がした。'],
  ['美咲', '悠太くん、'],
  ['美咲', '呼び止めないで'],
  ['悠太', 'でも、あの人の'],
  ['悠太', '居場所を'],
  ['美咲', '聞き直さないの'],
  ['美咲', '今日はここまで'],
  ['悠太', '答えなかったのは'],
  ['悠太', '拒絶じゃ…'],
  ['美咲', '拒絶じゃないよ'],
  ['美咲', '答えは相沢さんの'],
  ['美咲', 'ものなの'],
  ['悠太', '聞かないのは'],
  ['悠太', '諦めじゃなくて'],
  ['美咲', 'うん。預かるの'],
  ['悠太', 'はい。ここで'],
  ['悠太', '見送ります'],
  ['美咲', 'ありがとう'],
];
const START = 3564;

const anchor = g.scenes.find(x => x.id === 'b447');
if (!anchor || anchor.name !== '美咲' || anchor.text !== '約束しますから' || anchor.jump !== 'b59') {
  throw new Error(`b447 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b334', '元気なんですか、'],
  ['b55', '今日は、'],
  ['b57', '相沢、と申します。'],
  ['b59', '相沢は深く頭を下げ、雨の中へ出ていった'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['今日はここまで', '聞き直', '居場所', '答えなかった']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
function explore() {
  const byId = {};
  g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
  function nxts(n, flags) {
    if (n.end) return [];
    const f2 = n.set ? { ...flags, ...n.set } : flags;
    if (n.choice) return n.choice.map(c => [c.jump, { ...f2, ...(c.set || {}) }]);
    if (n.branch) return [[(f2[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, f2]];
    if (n.jump) return [[n.jump, f2]];
    const i = byId[n.id].i;
    return g.scenes[i + 1] ? [[g.scenes[i + 1].id, f2]] : [];
  }
  const seen = new Set();
  const q = [[g.scenes[0].id, {}]];
  const hits = { ['b' + START]: new Set(), b447: new Set(), b59: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(JSON.stringify(f));
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
const sameSet = (a, b) => a.size === b.size && [...a].every(x => b.has(x));
if (before.hits.b447.size === 0 || !sameSet(before.hits.b447, before.hits.b59)) {
  throw new Error(`b447/b59 states before mismatch: ${[...before.hits.b447]} vs ${[...before.hits.b59]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '答えなかったことを拒絶にも、聞き直さないことを諦めにもせず、答えは相沢さんのもののまま、今日はここまでとして見送る言い直しだった。俺はドアへ進みかけた足を戻し、美咲さんの隣に立った。', jump: 'b59' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b447)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b59, before.hits.b59)) {
  throw new Error(`b59 merge mismatch: ${[...after.hits.b59]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b447->b${START}, merge b59; states=${before.hits.b447.size}; ends=${ends.join(',')}`);
