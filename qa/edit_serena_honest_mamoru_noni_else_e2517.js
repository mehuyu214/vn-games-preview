// W2 質的改善：セレナ編 e1035 honest 回収 else 経路（honest<1、e1044-e1052）の
// 「最初の日、何も見なかったことにしてくれた。あの優しい嘘に、守られたのに。
// 最後まで、本当の言葉は言えなかったの」への履行欠落解消。
// 「守られたのに」を、守られたことを言えるはずだった条件として受け取ることも、
// 言えなかったことを守りへの裏切りとして受け取ることもせず、
// 守られたまま言えなかったままの選び直し e2517 以降を else 経路だけに
// 挿入し、e277 へ接続。
// 診断（2026-12-25 08:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。前ラン次回候補
// （セレナ e1035 honest else 経路）を再照合し、else 経路は回収台詞から
// e277「セレナさん……」へ直行し、「守られたのに」自体への現在場面の
// 受け取りが無かった（then 経路は前ラン e2488-e2516 で対応済み）。
// 既存の選び直しとの切り分け：分岐直前 e1566-e1604 が最初の日を
// 言えなかったことの答え・結果にしない軸、e1088 else 経路 e2460-e2487 が
// 守られた私を弱かったことにせず言える今日を守りの終わりにしない軸、
// then 経路 e2488-e2516 がほどけたことを言えたはずの証拠にしない軸で
// あるのに対し、ここでは「守られたのに」の受け取り——守られたことは
// 言えるはずだった条件ではなく、言えなかったことは守りへの裏切りでも
// ない——という軸が別であることを現行テキストで確認して対象にした
// （「裏切り」「言えるはず」「守りが足り」「守られたまま」はセレナ編に未使用）。
// 対応：e1052 の jump を e277 から新規場面へ付け替え、else 経路だけに
// 挿入した（e1035 の branch 自体は不変。then 経路は e2516 から
// 従来どおり e277 へ合流）。
// 新規場面では悠太が「守られたのに言えなかったと言いたいです」と
// 受け取り直し、セレナが「守られたのに、って言わないで」と
// 小さく衝突する。悠太は守りが足りなかったのかと思った逃げを認め、
// セレナの「あの日、守られた私も、言えない私も、私ですわ」へ
// 「守られたことを言えるはずの条件にしません。言えなかったを
// 守りへの裏切りにもしません」と選び直す。
// セレナは「じゃあ、守られたまま、言えなかったままですわね」と受ける。
// 地の文で守られたことを言えるはずの条件にも言えなかったことを
// 守りへの裏切りにもせず e277 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1052 へ到達する状態が honest<1 のみ・
// e277 へ到達する状態が honest 両型であること、変更後に新規場面へ到達する
// 状態が honest<1 のみ・e277 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「最初の日、何も見なかったことにしてくれた。あの優しい嘘に、守られたのに。最後まで、本当の言葉は言えなかったの」——セレナはそう言った。でも「守られたのに」は、守られたことが言えるはずだった条件だという意味ではなかった。'],
  ['悠太', 'でも、'],
  ['悠太', '守られたのに'],
  ['悠太', '言えなかったと'],
  ['悠太', '言いたいです'],
  ['セレナ', '守られたのに、って', 'serious'],
  ['セレナ', '言わないで', 'serious'],
  ['悠太', '守りが足り'],
  ['悠太', 'なかったのかと'],
  ['悠太', '思っただけかも'],
  ['悠太', 'しれません'],
  ['セレナ', 'あの日、守られた', 'serious'],
  ['セレナ', '私も、言えない', 'serious'],
  ['セレナ', '私も、私ですわ', 'serious'],
  ['悠太', '守られたことを'],
  ['悠太', '言えるはずの'],
  ['悠太', '条件にしません'],
  ['悠太', '言えなかったを'],
  ['悠太', '守りへの裏切り'],
  ['悠太', 'にもしません'],
];
const TAIL = [
  ['セレナ', 'じゃあ、守られた', 'cry'],
  ['セレナ', 'まま、言えなかった', 'cry'],
  ['セレナ', 'ままですわね', 'cry'],
];
const START = 2517;

const branchNode = g.scenes.find(x => x.id === 'e1035');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'honest', min: 1, then: 'e1036', else: 'e1044' })) {
  throw new Error(`e1035 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'e1052');
if (!tail || tail.name !== 'セレナ' || tail.text !== '言えなかったの。' || tail.jump !== 'e277') {
  throw new Error(`e1052 mismatch: ${JSON.stringify(tail)}`);
}
function predsOf(target) {
  const r = [];
  g.scenes.forEach((n, i) => {
    if (n.jump === target) r.push(n.id);
    if (n.choice) n.choice.forEach(c => { if (c.jump === target) r.push(n.id); });
    if (n.branch && (n.branch.then === target || n.branch.else === target)) r.push(n.id);
    if (!n.jump && !n.choice && !n.branch && !n.end &&
        g.scenes[i + 1] && g.scenes[i + 1].id === target) r.push(n.id);
  });
  return r;
}
if (predsOf('e277').slice().sort().join(',') !== 'e1052,e2516') {
  throw new Error(`e277 predecessors mismatch: ${JSON.stringify(predsOf('e277'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e1046', '見なかったことに'],
  ['e1049', '守られたのに'],
  ['e1051', '本当の言葉は'],
  ['e277', 'セレナさん'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['裏切り', '言えるはず', '守りが足り', '守られたまま']) {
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
  const hits = { ['e' + START]: new Set(), e1052: new Set(), e277: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`honest=${f.honest || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.e1052.size === 0 || ![...before.hits.e1052].every(s => +s.split('=')[1] < 1)) {
  throw new Error(`e1052 states before mismatch: ${[...before.hits.e1052]}`);
}
if (![...before.hits.e277].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.e277].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`e277 states before mismatch: ${[...before.hits.e277]}`);
}

g.scenes.find(x => x.id === 'e1052').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '最初の日に何も見なかったことにして守られたことを、「あの優しい嘘に、守られたのに。最後まで、本当の言葉は言えなかったの」で言えるはずだった条件にも、言えなかったことを守りへの裏切りにも、守られたことを俺の優しさの証明にもせず、彼女が自分の言葉で「じゃあ、守られたまま、言えなかったままですわね」と言えるよう、守られた日を彼女のままにするための手だった。セレナは涙をこらえて、まっすぐ俺を見た。', jump: 'e277' });
const after = explore();
const startHits = after.hits['e' + START];
if (![...startHits].every(s => +s.split('=')[1] < 1) || startHits.size === 0) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e277].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.e277].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`e277 merge mismatch: ${[...after.hits.e277]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('e277').slice().sort().join(',') !== 'e2516,' + CLOSE) {
  throw new Error(`e277 predecessors after edit mismatch: ${JSON.stringify(predsOf('e277'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e1052->e${START}, merge e277; ends=${[...after.endsReached].join(',')}`);
