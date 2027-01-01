// W2 質的改善：美咲編 b148 区間（長地の文なし47ノード）の履行欠落解消。
// 店長は「まあ、なんとかなるっしょ」が前の店主の口癖で、自分の
// ものではないと明かし、美咲の礼を「傘を返せてからにしな」と
// 受け流して b1801 の地の文へ直行していた。そのままでは口癖は
// 先代から引き継いだ務めになり、真似で言い続けてきた店長の五年は
// 店長の言葉ではないことになってしまう。どちらにもせず、口癖は
// 口癖のまま、言い続けてきた店長の言葉として受け取る選び直し
// b3537 以降を b1170 の直後に挿入し、b1801 へ接続する。
// 直後の b1801 で答えを知って急ぎかける前に、今日まだ言われて
// いなかった口癖が店長の口から出る伏線になる。
// 診断（2027-01-01 19:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、末尾が挿入済み選び直しの処理済み
// 区間（桜編 a66・a85・a148・a14、美咲編 b213・b218・b79・b173、
// 凛編 c33・c175・c185・c105、優奈編 d71・d182・d143・d87・d03、
// セレナ編 e77 等）を除いて現行テキストで確認した47ノードの美咲編
// b148 区間を対象にした。区間直前の b3262 は店長の五年の沈黙を
// 結論づけず怒る機会を奪わない軸、区間直後の b1801 以降は答えを
// 知って急ぐことの軸であるのに対し、ここでは「前の店主の口癖だよ。
// おれのじゃないんだ、本当は」の受け取り方——先代の務めにするのか、
// 真似だから店長の言葉ではないと退けるのか——という軸が別である
// ことを確認した（新規フレーズ「口癖は口癖」「真似のまま」
// 「言い続けて」は美咲編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1170 到達状態と b1801 到達状態が
// 同集合であること、変更後に新規場面到達状態が b1170 と同集合で
// b1801 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「おれのじゃないんだ、本当は」——店長はそう言って笑った。だが五年、この店でその言葉を言い続けてきたのは店長だった。先代の務めとして聞けば、店長は預かり物を守る人になり、真似だと言えば、美咲さんが聞いてきた五年は誰の言葉でもなくなる。どちらでもない聞き方が要る。俺は言った。'],
  ['悠太', '言い続けてきたのは'],
  ['悠太', '店長です'],
  ['店長', '真似のまま、'],
  ['店長', '五年だぞ'],
  ['美咲', '五年、聞きました'],
  ['悠太', '口癖は口癖のまま'],
  ['悠太', '受け取ります'],
  ['店長', '……まあ、'],
  ['店長', 'なんとかなる'],
  ['店長', 'っしょ'],
];
const START = 3537;

const anchor = g.scenes.find(x => x.id === 'b1170');
if (!anchor || anchor.name !== '店長' || anchor.text !== 'ないんだから' || anchor.jump !== 'b1801') {
  throw new Error(`b1170 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b304', 'おれのじゃない'],
  ['b344', '五年、'],
  ['b1801', '店長の言葉が、店内に落ちた'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['口癖は口癖', '真似のまま', '言い続けて']) {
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
  const hits = { ['b' + START]: new Set(), b1170: new Set(), b1801: new Set() };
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
if (before.hits.b1170.size === 0 || !sameSet(before.hits.b1170, before.hits.b1801)) {
  throw new Error(`b1170/b1801 states before mismatch: ${[...before.hits.b1170]} vs ${[...before.hits.b1801]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '口癖を先代の務めにも、真似だから店長の言葉ではないと退けることにもせず、言い続けてきた店長の言葉のまま受け取る言い直しだった。店長は、少し照れたように笑った。', jump: 'b1801' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b1170)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b1801, before.hits.b1801)) {
  throw new Error(`b1801 merge mismatch: ${[...after.hits.b1801]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b1170->b${START}, merge b1801; states=${before.hits.b1170.size}; ends=${ends.join(',')}`);
