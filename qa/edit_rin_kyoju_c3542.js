// W2 質的改善：凛編 c63 区間（長地の文なし32ノード）の履行欠落解消。
// 出張帰りの高峰教授は凛の「発表資料は順調に進んでいますから、ご安心を」へ
// 「誤差ゼロで進んでいるのかい、凛くん、本当にゼロでね。データは人を
// 裏切らんよ。人がデータを裏切るだけだ、覚えておきなさい」と言い、凛は
// 「……肝に銘じます、教授。その通りですね、本当に、その通りです」と
// 受けたまま、教授は会議へ去って昼休み（c69）へ直行していた。そのままでは
// 教授の言葉は知っているのかを問い詰める材料か、笑い話として聞き流すものに
// しかならない。追いかけて問い詰めることにも、笑い話にして聞き流すことにも
// せず、肝に銘じる側に立つ選び直し c3542 以降を c1159 の直後に挿入し、
// c69 へ接続する。直後の昼休みで小野寺の直感へ向き合う前に、教授の言葉への
// 受け取り方を置く伏線になる。
// 診断（2027-01-02 09:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。前ラン（07:46）次回候補の
// 凛編 c63 区間（32ノード）を現行テキストで確認した。区間直前の c61・c62 は
// 教授来訪と沈黙への疑念の地の文、区間直後の c69 以降は昼休みの小野寺の
// 不安であるのに対し、ここでは教授の言葉の受け取り方——問い詰めるのか、
// 聞き流すのか——という軸が別であることを確認した（新規フレーズ「問い詰め」
// 「聞き流」「笑い話にしない」「知っているのか」は凛編に未使用であることを
// 機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1159 到達状態と c69 到達状態が
// 同集合であること、変更後に新規場面到達状態が c1159 と同集合で
// c69 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '教授は笑って会議へ向かった。残ったのは「データは人を裏切らんよ。人がデータを裏切るだけだ」という言葉と、凛さんの「肝に銘じます」という声だけだった。追いかけて、知っているのかと問い詰めれば答えが返るかもしれない。笑い話にして聞き流せば、この場は軽くなる。どちらも、言葉そのものから目を逸らすことだった。'],
  ['悠太', '教授、知って'],
  ['悠太', 'いるんでしょうか'],
  ['凛', '……さあね'],
  ['悠太', '追いかけて'],
  ['悠太', '問い詰めません'],
  ['凛', '聞き流すの？'],
  ['悠太', 'それも、違います'],
  ['悠太', '笑い話には'],
  ['悠太', 'しません'],
  ['凛', '……肝に銘じる'],
  ['悠太', 'はい。肝に'],
  ['悠太', '銘じます'],
  ['凛', 'じゃ、昼休みよ'],
];
const START = 3542;

const anchor = g.scenes.find(x => x.id === 'c1159');
if (!anchor || anchor.name !== '高峰' || anchor.text !== '忘れてたよ。' || anchor.jump !== 'c69') {
  throw new Error(`c1159 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['c66', 'データは人を'],
  ['c67', '肝に銘じ'],
  ['c69', '昼休み'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
for (const ph of ['問い詰め', '聞き流', '笑い話にしない', '知っているのか']) {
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
  const hits = { ['c' + START]: new Set(), c1159: new Set(), c69: new Set() };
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
if (before.hits.c1159.size === 0 || !sameSet(before.hits.c1159, before.hits.c69)) {
  throw new Error(`c1159/c69 states before mismatch: ${[...before.hits.c1159]} vs ${[...before.hits.c69]}`);
}

anchor.jump = 'c' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '教授を知っているのかと問い詰める材料にも、笑い話にして聞き流すものにもせず、言葉は肝に銘じる側に置く言い直しだった。凛さんは、昼休みの弁当へ手を伸ばした。', jump: 'c69' });
const after = explore();
if (!sameSet(after.hits['c' + START], before.hits.c1159)) {
  throw new Error(`c${START} states mismatch: ${[...after.hits['c' + START]]}`);
}
if (!sameSet(after.hits.c69, before.hits.c69)) {
  throw new Error(`c69 merge mismatch: ${[...after.hits.c69]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${LINES.length + 1} nodes), c1159->c${START}, merge c69; states=${before.hits.c1159.size}; ends=${ends.join(',')}`);
