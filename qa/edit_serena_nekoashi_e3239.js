// W2 質的改善：セレナ編 e21 区間（長地の文なし33ノード）の履行欠落解消。
// 初授業でセレナは「猫の足も借りたい」と言い、悠太が「手、です」と
// 訂正した瞬間に笑った。ベルタの「判定」の話へ移ったまま e31 の
// ノートの場面へ直行していた。そのままでは間違いは笑いの材料として
// 流れ、訂正できたことは教師の手柄になり、笑った理由も問われない
// ままになる。どちらにもせず、笑った理由は彼女のまま置く選び直し
// e3239 以降を e398 の直後に挿入し、e31 へ接続する。
// 直後の e31 でノートの正確な用例を見る前に、間違いの受け取り方を
// 置く伏線になる（間違えたはずの生徒、という気づきの前提）。
// 診断（2027-01-02 06:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、末尾が挿入済み選び直しの処理済み区間と
// 告白・手紙開封・ED直前・H等の山場区間、直後に既存の選び直しがある
// 区間（桜編 a103 等）を除く最長33ノードのセレナ編 e21 区間を対象にした。
// 区間直前の e20 は初授業の導入の地の文、区間直後の e31 以降は
// ノートの用例への気づきであるのに対し、ここでは間違いの受け取り方
// ——笑いの材料にするのか、訂正を手柄にするのか——という軸が別である
// ことを確認した（新規フレーズ「笑いの材料」「間違いを」「教えた気」
// 「笑った理由」はセレナ編に未使用であることを機械確認。
// e09 区間のベルタの判定の軸、e33 区間の聞いてしまったことの軸とは
// 対象が別）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e398 到達状態と e31 到達状態が
// 同集合であること、変更後に新規場面到達状態が e398 と同集合で
// e31 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「猫の足も借りたい」——セレナさんはそう言って、俺が「手、です」と訂正した瞬間に笑った。間違いを笑いの材料にすれば、初授業は和やかに流れる。訂正できたことを手柄にすれば、教師の顔が立つ。どちらでも、笑った理由は置いていかれる。俺は紅茶のカップを置いた。'],
  ['悠太', 'さっきの、猫の足'],
  ['セレナ', 'あら、まだ'],
  ['悠太', '笑ってましたよね'],
  ['セレナ', '間違えたのに？'],
  ['悠太', '訂正したら'],
  ['悠太', '笑ったんです'],
  ['セレナ', '教えた気分、'],
  ['セレナ', 'ですの？'],
  ['悠太', 'それは、違います'],
  ['悠太', '間違いを'],
  ['悠太', '笑いの材料に'],
  ['悠太', 'しません'],
  ['セレナ', '理由は'],
  ['セレナ', '聞きませんの？'],
  ['悠太', '今は、聞きません'],
  ['セレナ', '……ふふ'],
  ['セレナ', '先生は、変ですわ'],
];
const START = 3239;

const anchor = g.scenes.find(x => x.id === 'e398');
if (!anchor || anchor.name !== 'セレナ' || anchor.text !== '直りませんの。' || anchor.jump !== 'e31') {
  throw new Error(`e398 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['e23', '猫の足も借りたい'],
  ['e24', '手、です。'],
  ['e319', '確かに笑った'],
  ['e31', 'セレナのノート'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
for (const ph of ['笑いの材料', '間違いを', '教えた気', '笑った理由']) {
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
  const hits = { ['e' + START]: new Set(), e398: new Set(), e31: new Set() };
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
if (before.hits.e398.size === 0 || !sameSet(before.hits.e398, before.hits.e31)) {
  throw new Error(`e398/e31 states before mismatch: ${[...before.hits.e398]} vs ${[...before.hits.e31]}`);
}

anchor.jump = 'e' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '間違いを笑いの材料にも、訂正を手柄にもせず、笑った理由は彼女のまま置く言い直しだった。セレナさんは笑ったまま、ノートに目を落とした。', jump: 'e31' });
const after = explore();
if (!sameSet(after.hits['e' + START], before.hits.e398)) {
  throw new Error(`e${START} states mismatch: ${[...after.hits['e' + START]]}`);
}
if (!sameSet(after.hits.e31, before.hits.e31)) {
  throw new Error(`e31 merge mismatch: ${[...after.hits.e31]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${LINES.length + 1} nodes), e398->e${START}, merge e31; states=${before.hits.e398.size}; ends=${ends.join(',')}`);
