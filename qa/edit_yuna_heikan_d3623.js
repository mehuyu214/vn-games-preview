// W2 質的改善：優奈編 d40 区間（長地の文なし73ノード級）の履行欠落解消。
// 閉館後の書庫で優奈は「閉館ですよ」を二回言う。悠太は内心で
// 「出て行けと言いながら、どこか寂しそうだ。この人の『閉館』は、
// いつも少しだけ嘘くさい」と思うが、誰も受けないまま優奈は
// 「朝のことは、本当に忘れてください」へ進む。寂しそうだからと
// 閉館の言葉を居座る口実に読み替えることにも、文字通りに帰って
// 言いかけの話を終わらせる理由にすることにもせず、閉館は閉館の
// まま、話すかどうかは彼女が自分で言い直すまで待つ選び直し
// d3623 以降を d1220 の直後に挿入し、d42 へ接続する。
// 診断（2026-12-31 06:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長級の優奈編 d45 区間（73ノード）
// を現行テキストで確認した。区間末尾 d3542-d3553 は届けることを正解に
// しない軸、区間直後の d3527 以降は規則を守る人間という名乗りの軸で
// あるのに対し、ここでは閉館の言葉の扱い——寂しさを読んで居座る
// 口実にするのか、文字通り帰って話を終わらせるのか——という軸が
// 別であることを確認した（新規フレーズ「読み替え」「居座」
// 「帰るんですか」「閉館は」は優奈編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1220・d42 へ到達する状態集合が
// 一致すること、変更後に新規場面・d42 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「閉館ですよ」——優奈さんは、二回言った。寂しそうだからと居座れば、彼女の言葉は俺が読み替えるものになる。文字通りに帰れば、朝のことは言いかけのまま終わる。俺は、修理道具に手を伸ばした。'],
  ['優奈', '帰るんですか'],
  ['悠太', '閉館ですから'],
  ['優奈', '……そう、ですね'],
  ['悠太', '閉館は、閉館です'],
  ['悠太', '読み替えません'],
  ['優奈', '読み替え、ですか'],
  ['悠太', '寂しそうだからと'],
  ['悠太', '居座りません'],
  ['優奈', '……話しても'],
  ['優奈', 'いいですか'],
  ['悠太', '聞きます'],
];
const START = 3623;

const anchor = g.scenes.find(x => x.id === 'd1220');
if (!anchor || anchor.name !== '悠太' || anchor.text !== 'だけ嘘くさい）' || anchor.jump !== 'd42') {
  throw new Error(`d1220 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d698', '寂しそう'],
  ['d42', '朝のことは、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['読み替え', '居座', '帰るんですか', '閉館は']) {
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
  const hits = { ['d' + START]: new Set(), d1220: new Set(), d42: new Set() };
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
if (!sameSet(before.hits.d1220, before.hits.d42) || before.hits.d1220.size === 0) {
  throw new Error(`d1220/d42 states before mismatch: ${[...before.hits.d1220]} vs ${[...before.hits.d42]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '閉館の言葉を寂しさで読み替えて居座る口実にすることにも、文字通りに帰って言いかけの話を終わらせる理由にすることにもせず、閉館は閉館のまま、彼女が自分で言い直した話を聞くための頷きだった。優奈さんは、静かに息を吐いた。', jump: 'd42' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d1220)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d42, before.hits.d42)) {
  throw new Error(`d42 merge mismatch: ${[...after.hits.d42]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d1220->d${START}, merge d42; states=${before.hits.d1220.size} ${[...before.hits.d1220].join(' ')}; ends=${ends.join(',')}`);
