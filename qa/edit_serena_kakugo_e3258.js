// W2 質的改善：セレナ編 e65 区間（長地の文なし32ノード）の履行欠落解消。
// グレゴリーの契約説明でセレナは「覚悟のうえです」と言い、悠太の
// 「秘密でもあるんですか」へ「秘密は淑女の嗜みですわ。ふふ」と笑って
// かわしたまま、e75 のグレゴリー退室の囁きへ直行していた。そのままでは
// 覚悟は契約の条文として流れ、笑ってかわしたことは知らないふりで
// 流すしかなくなる。契約を盾に掘り返すことにも、知らないふりで
// 好奇心を消すことにもせず、知りたい気持ちはそのまま置く選び直し
// e3258 以降を e547 の直後に挿入し、e75 へ接続する。
// 直後の e75 でグレゴリーに「鍵のかかった部屋には近づくな」と囁かれる
// 前に、秘密への受け取り方を置く伏線になる。
// 診断（2027-01-02 07:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、末尾が挿入済み選び直しの処理済み区間と
// 告白・手紙開封・ED直前・H等の山場区間、直後に既存の選び直しがある
// 区間（桜編 a45・a103、美咲編 b213 NORMAL 等）を除く最長32ノードの
// セレナ編 e65 区間を対象にした（凛編 c63 区間も32ノードで同長）。
// 区間直前の e64 はグレゴリー来訪の導入の地の文、区間直後の e75 以降は
// 鍵の部屋への警告であるのに対し、ここでは覚悟と秘密の受け取り方
// ——契約を盾に掘り返すのか、知らないふりで流すのか——という軸が別で
// あることを確認した（新規フレーズ「契約を盾」「知らないふり」「好奇心」
// 「掘り返す」はセレナ編に未使用であることを機械確認。
// e21 区間の間違いの軸、e09 区間のベルタの判定の軸とは対象が別）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e547 到達状態と e75 到達状態が
// 同集合であること、変更後に新規場面到達状態が e547 と同集合で
// e75 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「覚悟のうえです」——セレナさんはそう言って、「秘密は淑女の嗜みですわ」と笑った。グレゴリーが書類を鞄に戻す間、契約を盾に掘り返せば教師の顔が立つ。知らないふりをすれば、好奇心ごと流せる。どちらも、覚悟と言った彼女を置いていく。俺は小さく声をかけた。'],
  ['悠太', 'さっきの、覚悟'],
  ['セレナ', 'あら、まだ'],
  ['悠太', '気になってます'],
  ['セレナ', '契約を盾に？'],
  ['悠太', 'それは、しません'],
  ['悠太', '秘密を掘り返す'],
  ['悠太', '権利も、ないです'],
  ['セレナ', 'では、知らない'],
  ['セレナ', 'ふりですの？'],
  ['悠太', 'それも、違います'],
  ['悠太', '知りたい気持ちは'],
  ['悠太', 'そのまま、置きます'],
  ['セレナ', '……ふふ'],
  ['セレナ', '正直ですのね'],
  ['悠太', '嗜みに、免じて'],
  ['セレナ', 'ええ、免じて'],
];
const START = 3258;

const anchor = g.scenes.find(x => x.id === 'e547');
if (!anchor || anchor.name !== 'セレナ' || anchor.text !== 'ですわ。ふふ。' || anchor.jump !== 'e75') {
  throw new Error(`e547 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['e466', '覚悟のうえです'],
  ['e74', '秘密は淑女の嗜み'],
  ['e75', '鍵のかかった部屋'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
for (const ph of ['契約を盾', '知らないふり', '好奇心', '掘り返す']) {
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
  const hits = { ['e' + START]: new Set(), e547: new Set(), e75: new Set() };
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
if (before.hits.e547.size === 0 || !sameSet(before.hits.e547, before.hits.e75)) {
  throw new Error(`e547/e75 states before mismatch: ${[...before.hits.e547]} vs ${[...before.hits.e75]}`);
}

anchor.jump = 'e' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '契約を盾に秘密を掘り返すことにも、知らないふりで好奇心を消すことにもせず、知りたい気持ちはそのまま置く言い直しだった。鞄の留め金が、静かに鳴った。', jump: 'e75' });
const after = explore();
if (!sameSet(after.hits['e' + START], before.hits.e547)) {
  throw new Error(`e${START} states mismatch: ${[...after.hits['e' + START]]}`);
}
if (!sameSet(after.hits.e75, before.hits.e75)) {
  throw new Error(`e75 merge mismatch: ${[...after.hits.e75]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${LINES.length + 1} nodes), e547->e${START}, merge e75; states=${before.hits.e547.size}; ends=${ends.join(',')}`);
