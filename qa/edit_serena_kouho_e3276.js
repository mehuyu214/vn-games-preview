// W2 質的改善：セレナ編 e100 区間（長地の文なし26ノード）の履行欠落解消。
// アランは「セレナは僕の婚約者になる人だ」と言い、セレナは「まだ候補、
// ですわ。アラン。決めつけないで。」と退け、アランは「候補筆頭、と
// 言ってほしいな」と笑ったまま、セレナの「庭まで来てくださいな」から
// 庭の地の文（e108）へ直行していた。そのままでは「候補筆頭」は決まった
// 未来として、「決めつけないで」は悠太への合図（選ばれた証拠）として
// 閉じてしまう。候補筆頭を決まった未来にも、決めつけないでを合図にも
// せず、決めるのは彼女のまま置く選び直し e3276 以降を e705 の直後に
// 挿入し、e108 へ接続する。
// 診断（2027-01-02 13:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。長地の文（地の文
// 40字以上）なし区間を経路ベースで再走査し、末尾・直後に挿入済み選び直し
// がある処理済み区間と告白・ED直前・H等の山場区間を除いた26ノードの
// セレナ編 e100 区間を現行テキストで確認した。区間直後の e108 以降は庭での
// 婚約者のふりの頼み、その後の e1289 以降は「先生しかいません」の重さと
// 義務で受けることの軸であるのに対し、ここでは「候補筆頭」と
// 「決めつけないで」の受け取り方——決まった未来にするのか、俺への合図に
// するのか——という軸が別であることを確認した（新規フレーズ「合図」
// 「決めるのは」「決まった未来」はセレナ編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e705 到達状態と e108 到達状態が
// 同集合であること、変更後に新規場面到達状態が e705 と同集合で
// e108 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「候補筆頭、と言ってほしいな」——アランは笑って言った。セレナさんは「決めつけないで」と返した。その言葉を、俺への合図みたいに受け取るのは違うはずだった。決めつけを退けたのは、彼女自身のためだ。'],
  ['悠太', 'セレナさん、'],
  ['悠太', '候補筆頭、ですか'],
  ['セレナ', '決めつけないで、'],
  ['セレナ', 'と言いましたわ'],
  ['悠太', 'はい。でも、'],
  ['悠太', '合図みたいに'],
  ['悠太', '受け取りました'],
  ['セレナ', '合図では'],
  ['セレナ', 'ありませんわ'],
  ['悠太', '候補筆頭を'],
  ['悠太', '決まった未来に'],
  ['悠太', 'しません'],
  ['セレナ', '決めるのは'],
  ['セレナ', 'わたくしですわ'],
  ['悠太', 'はい。そのまま'],
  ['悠太', '聞きます'],
  ['セレナ', '……ええ'],
  ['セレナ', 'それでいいですわ'],
];
const START = 3276;

const anchor = g.scenes.find(x => x.id === 'e705');
if (!anchor || anchor.name !== 'セレナ' || anchor.text !== 'くださいな。' || anchor.jump !== 'e108') {
  throw new Error(`e705 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['e104', '候補筆頭、と言って'],
  ['e652', '決めつけないで。'],
  ['e108', '庭へ出た'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
for (const ph of ['合図', '決めるのは', '決まった未来']) {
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
  const hits = { ['e' + START]: new Set(), e705: new Set(), e108: new Set() };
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
if (before.hits.e705.size === 0 || !sameSet(before.hits.e705, before.hits.e108)) {
  throw new Error(`e705/e108 states before mismatch: ${[...before.hits.e705]} vs ${[...before.hits.e108]}`);
}

anchor.jump = 'e' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '候補筆頭を決まった未来にも、「決めつけないで」を俺への合図にもせず、決めるのは彼女のまま置く言い直しだった。セレナさんは庭への扉を開け、バラの香りが静かに流れ込んだ。', jump: 'e108' });
const after = explore();
if (!sameSet(after.hits['e' + START], before.hits.e705)) {
  throw new Error(`e${START} states mismatch: ${[...after.hits['e' + START]]}`);
}
if (!sameSet(after.hits.e108, before.hits.e108)) {
  throw new Error(`e108 merge mismatch: ${[...after.hits.e108]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${LINES.length + 1} nodes), e705->e${START}, merge e108; states=${before.hits.e705.size}; ends=${ends.join(',')}`);
