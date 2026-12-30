// W2 質的改善：優奈編 d45 区間（長地の文なし73ノード）の履行欠落解消。
// 閉館後の書庫で優奈は「この本は、誰にも渡せません。わたしが、
// 守らなければいけない本なんです」と言い切るが、誰も受けないまま
// 悠太は「園田さんって人に宛てた手紙でしたよね」へ進む。渡さない
// ことが守ることの全部になれば手紙は宛先へ届かないままになり、
// 逆に守るためと言って渡すよう迫れば彼女の守りは俺の理屈になる。
// どちらにもせず、守るのは彼女のまま理由を聞く選び直し d3636 以降を
// d992 の直後に挿入し、d51 へ接続する。
// 診断（2026-12-31 07:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長の優奈編 d45 区間（73ノード）
// を現行テキストで確認した。区間直前の d3527 以降は規則を守る人間と
// いう名乗りの軸、区間末尾 d3542 以降は届けることを正解にしない軸で
// あるのに対し、ここでは「守らなければ」の扱い——渡さないことが
// 守ることの全部なのか——という軸が別であることを確認した
// （新規フレーズ「渡さないのが」「守ることですか」「守るのは」
// 「全部じゃ」「理由を、聞きます」は優奈編に未使用であることを
// 機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d992・d51 へ到達する状態集合が
// 一致すること、変更後に新規場面・d51 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「誰にも渡せません。わたしが、守らなければいけない本なんです」——優奈さんは、そう言い切った。渡さないことが守ることの全部なら、手紙は宛先へ届かないままになる。だが守るためと言って渡すよう迫れば、彼女の守りは俺の理屈になる。俺は、本から目を上げた。'],
  ['優奈', '渡しませんよ'],
  ['悠太', '迫りません'],
  ['優奈', '……守るんです'],
  ['悠太', '守るのは'],
  ['悠太', '優奈さんです'],
  ['優奈', '渡さないのが'],
  ['優奈', '守ることですか'],
  ['悠太', '全部じゃ'],
  ['悠太', 'ありません'],
  ['優奈', '……聞くんですか'],
  ['悠太', '理由を、聞きます'],
];
const START = 3636;

const anchor = g.scenes.find(x => x.id === 'd992');
if (!anchor || anchor.name !== '優奈' || anchor.text !== 'いけない本なんです' || anchor.jump !== 'd51') {
  throw new Error(`d992 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d1001', '誰にも渡せません'],
  ['d51', '園田さんって'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['渡さないのが', '守ることですか', '守るのは', '全部じゃ', '理由を、聞きます']) {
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
  const hits = { ['d' + START]: new Set(), d992: new Set(), d51: new Set() };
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
if (!sameSet(before.hits.d992, before.hits.d51) || before.hits.d992.size === 0) {
  throw new Error(`d992/d51 states before mismatch: ${[...before.hits.d992]} vs ${[...before.hits.d51]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '渡さないことを守ることの全部にすることにも、守るためと言って渡すよう迫ることにもせず、守るのは彼女のまま、理由を聞くための頷きだった。優奈さんは、本を抱えたまま静かに息を吐いた。', jump: 'd51' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d992)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d51, before.hits.d51)) {
  throw new Error(`d51 merge mismatch: ${[...after.hits.d51]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d992->d${START}, merge d51; states=${before.hits.d992.size} ${[...before.hits.d992].join(' ')}; ends=${ends.join(',')}`);
