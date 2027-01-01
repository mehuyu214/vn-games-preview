// W2 質的改善：桜編 a162 区間（長地の文なし41ノード）の履行欠落解消。
// 藤堂はさくらの「出さない。でも、渡しもしない」を「頑固ですね。
// 先代に、似ている」と受け、「一週間、待ちます。それが限度です」と
// 期限を置いて a173 の地の文へ直行していた。そのままでは約束は
// 先代譲りの意地になり、一週間は答えを急がせる期限になってしまう。
// どちらにもせず、約束は約束のまま、一週間はさくらが決めるための
// 時間として受け取る選び直し a2891 以降を a478 の直後に挿入し、
// a173 へ接続する。直後の a1228 で藤堂を追うか残るかを選ぶ前に、
// 期限の受け取り方を彼女の側に戻しておく伏線になる。
// 診断（2027-01-01 20:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、末尾が挿入済み選び直しの処理済み
// 区間（桜編 a66・a85・a148・a14、美咲編 b218・b173・b148・b79、
// 凛編 c33・c175・c185・c105、優奈編 d71・d182・d143・d87・d03、
// セレナ編 e77 等）を除いて現行テキストで確認した41ノードの桜編
// a162 区間を対象にした。区間直前の a161 は藤堂と支配人の来訪、
// 区間直後の a1228 は藤堂を追うか側に残るかの軸であるのに対し、
// ここでは「頑固ですね。先代に、似ている」「一週間、待ちます。
// それが限度です」の受け取り方——先代の意地にするのか、答えを
// 急がせる期限にするのか——という軸が別であることを確認した
// （新規フレーズ「頑固のまま」「先代譲り」「決めるための時間」は
// 桜編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a478 到達状態と a173 到達状態が
// 同集合であること、変更後に新規場面到達状態が a478 と同集合で
// a173 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「一週間、待ちます。それが限度です」——藤堂さんは期限を置いた。さくらが「出さない。でも、渡しもしない」と言った約束は、「頑固ですね。先代に、似ている」と返された。頑固さを受け入れれば約束は先代譲りの意地になり、反論すれば一週間は答えを出すための猶予になってしまう。どちらでもない受け取り方が要る。俺は言った。'],
  ['悠太', '頑固のままじゃ'],
  ['悠太', 'ありません'],
  ['悠太', '約束を守って'],
  ['悠太', 'いるんです'],
  ['さくら', '悠太……'],
  ['藤堂', '一週間ですよ'],
  ['悠太', '一週間は'],
  ['悠太', '一週間です'],
  ['悠太', '答えを急ぐ'],
  ['悠太', '期限じゃ'],
  ['悠太', 'ありません'],
  ['さくら', 'うん。決めるのは'],
  ['さくら', 'わたし'],
];
const START = 2891;

const anchor = g.scenes.find(x => x.id === 'a478');
if (!anchor || anchor.name !== '藤堂' || anchor.text !== 'それが限度です' || anchor.jump !== 'a173') {
  throw new Error(`a478 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['a172', '頑固ですね'],
  ['a430', '先代に、似ている'],
  ['a319', '一週間、待ちます'],
  ['a173', '藤堂は深く頭を下げて出ていった'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
for (const ph of ['頑固のまま', '先代譲り', '決めるための時間']) {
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
  const hits = { ['a' + START]: new Set(), a478: new Set(), a173: new Set() };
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
if (before.hits.a478.size === 0 || !sameSet(before.hits.a478, before.hits.a173)) {
  throw new Error(`a478/a173 states before mismatch: ${[...before.hits.a478]} vs ${[...before.hits.a173]}`);
}

anchor.jump = 'a' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '頑固さを先代の意地にも、一週間を答えを急がせる期限にもせず、約束は約束のまま、一週間はさくらが決めるための時間として受け取る言い直しだった。藤堂さんは、深く頭を下げた。', jump: 'a173' });
const after = explore();
if (!sameSet(after.hits['a' + START], before.hits.a478)) {
  throw new Error(`a${START} states mismatch: ${[...after.hits['a' + START]]}`);
}
if (!sameSet(after.hits.a173, before.hits.a173)) {
  throw new Error(`a173 merge mismatch: ${[...after.hits.a173]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${LINES.length + 1} nodes), a478->a${START}, merge a173; states=${before.hits.a478.size}; ends=${ends.join(',')}`);
