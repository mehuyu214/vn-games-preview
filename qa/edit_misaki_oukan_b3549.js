// W2 質的改善：美咲編 b08 区間（長地の文なし38ノード）の履行欠落解消。
// ずぶ濡れで帰った店長は頭のレシートを「王冠、似合ってたろ」と笑い、
// 悠太の内心のツッコミの後に b15 の相沢来店の地の文へ直行していた。
// そのままでは店長は笑いの材料のまま置かれ、濡れた肩も折れた傘も
// 見なかったことになってしまう。どちらにもせず、タオルを渡して
// 王冠を預かる選び直し b3549 以降を b474 の直後に挿入し、b15 へ接続する。
// 直後の b15 で相沢が入ってくる前に、店長への受け取り方を置く伏線になる。
// 診断（2027-01-02 03:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、末尾が挿入済み選び直しの処理済み区間と
// 告白・手紙開封・ED直前の山場区間（優奈編 d243・d213、美咲編 b270 等）を
// 除く最長38ノードの美咲編 b08 区間を対象にした。区間直前の b3351 は
// 供養の顔への選び直しの締め、区間直後の b15 以降は相沢来店であるのに対し、
// ここではずぶ濡れの店長の受け取り方——笑いの材料にするのか、
// 見なかったことにするのか——という軸が別であることを確認した
// （新規フレーズ「笑いの材料」「タオル」「似合ってました」は美咲編に
// 未使用であることを機械確認。後段 b2031 以降の「なんとかなる」を
// 保証にしない軸とは対象が別）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b474 到達状態と b15 到達状態が
// 同集合であること、変更後に新規場面到達状態が b474 と同集合で
// b15 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「王冠、似合ってたろ」——店長は笑った。ずぶ濡れの人を笑いの材料にすれば、店長の軽口は俺たちの笑いのためのものになる。見なかったことにすれば、濡れた肩も折れた傘もそのままになる。どちらでもない受け取り方が要る。俺はレジ下からタオルを出した。'],
  ['悠太', '店長、タオル'],
  ['店長', 'お、悪いね'],
  ['悠太', '肩、拭いて'],
  ['悠太', 'ください'],
  ['店長', '王冠は'],
  ['店長', '外すかね'],
  ['美咲', 'レシート、店長'],
  ['美咲', '預かります'],
  ['店長', '似合ってた？'],
  ['美咲', '……少しだけ'],
  ['悠太', '笑ってないです'],
  ['悠太', '似合ってました'],
  ['店長', 'そりゃどうも'],
];
const START = 3549;

const anchor = g.scenes.find(x => x.id === 'b474');
if (!anchor || anchor.name !== '悠太' || anchor.text !== '王冠の件も含めて）' || anchor.jump !== 'b15') {
  throw new Error(`b474 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b442', '王冠、似合ってたろ'],
  ['b701', '骨が一本、逝ったよ'],
  ['b15', '自動ドアのチャイム'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['笑いの材料', 'タオル', '似合ってました']) {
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
  const hits = { ['b' + START]: new Set(), b474: new Set(), b15: new Set() };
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
if (before.hits.b474.size === 0 || !sameSet(before.hits.b474, before.hits.b15)) {
  throw new Error(`b474/b15 states before mismatch: ${[...before.hits.b474]} vs ${[...before.hits.b15]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: 'ずぶ濡れの店長を、笑いの材料にも、見なかったことにもせず、タオルを渡して王冠を預かる言い直しだった。店長はタオルで肩を拭い、少しだけ照れたように笑った。', jump: 'b15' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b474)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b15, before.hits.b15)) {
  throw new Error(`b15 merge mismatch: ${[...after.hits.b15]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b474->b${START}, merge b15; states=${before.hits.b474.size}; ends=${ends.join(',')}`);
