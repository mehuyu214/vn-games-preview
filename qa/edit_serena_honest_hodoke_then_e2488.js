// W2 質的改善：セレナ編 e1035 honest 回収 then 経路（honest>=1、e1036-e1043）の
// 「最初の日、なぜ隠すのかと聞いてくれた。あの正直さに、嘘はほどけたのに。
// 最後の言葉は、正直に言えなかったの」への履行欠落解消。
// 「ほどけたのに」を、ほどけたことを言えたはずの証拠として受け取ることも、
// 言えなかったことをほどけた嘘の取り消しとして受け取ることもせず、
// ほどけたまま言えなかったままの選び直し e2488 以降を then 経路だけに
// 挿入し、e277 へ接続。
// 診断（2026-12-25 07:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。前ラン次回候補
// （セレナ e1035 honest）を再照合し、then 経路は回収台詞から
// e277「セレナさん……」へ直行し、「ほどけたのに」自体への現在場面の
// 受け取りが無かった。
// 既存の選び直しとの切り分け：分岐直前 e1566-e1604 が最初の日を
// 言えなかったことの答え・結果にしない軸（解くなら言える理由にしない含む）
// であるのに対し、ここでは「ほどけたのに」の受け取り——ほどけたことは
// 言えたはずの証拠ではなく、言えなかったことはほどけた嘘の取り消しでも
// ない——という軸が別であることを現行テキストで確認して対象にした
// （「言えたはず」「ほどけたまま」「言えなかったまま」「取り消し」
// 「戻さない」はセレナ編に未使用）。
// 対応：e1043 の jump を e277 から新規場面へ付け替え、then 経路だけに
// 挿入した（e1035 の branch 自体は不変。else 経路は e1052 から
// 従来どおり e277 へ合流）。
// 新規場面では悠太が「ほどけたなら言えたはずだと言いたいです」と
// 受け取り直し、セレナが「ほどけた嘘を、言えなかったで戻さないで」と
// 小さく衝突する。悠太はほどけたことを言えたはずの証拠にしたい逃げを
// 認め、セレナの「あの日、嘘はほどけましたわ。でも最後の言葉は
// 言えなかったの」へ「ほどけたことを言えたはずの証拠にしません。
// 言えなかったをほどけた嘘の取り消しにもしません」と選び直す。
// セレナは「じゃあ、ほどけたまま、言えなかったままですわね」と受ける。
// 地の文でほどけたことを言えたはずの証拠にも言えなかったことを
// ほどけた嘘の取り消しにもせず e277 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1043 へ到達する状態が honest>=1 のみ・
// e277 へ到達する状態が honest 両型であること、変更後に新規場面へ到達する
// 状態が honest>=1 のみ・e277 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「最初の日、なぜ隠すのかと聞いてくれた。あの正直さに、嘘はほどけたのに。最後の言葉は、正直に言えなかったの」——セレナはそう言った。でも「ほどけたのに」は、ほどけた嘘が言えなかった言葉で取り消されるという意味ではなかった。'],
  ['悠太', 'でも、'],
  ['悠太', 'ほどけたなら'],
  ['悠太', '言えたはずだと'],
  ['悠太', '言いたいです'],
  ['セレナ', 'ほどけた嘘を、', 'serious'],
  ['セレナ', '言えなかったで', 'serious'],
  ['セレナ', '戻さないで', 'serious'],
  ['悠太', 'ほどけたことを'],
  ['悠太', '言えたはずの'],
  ['悠太', '証拠にしたい'],
  ['悠太', 'だけかも'],
  ['悠太', 'しれません'],
  ['セレナ', 'あの日、嘘は', 'serious'],
  ['セレナ', 'ほどけましたわ', 'serious'],
  ['セレナ', 'でも最後の', 'serious'],
  ['セレナ', '言葉は', 'serious'],
  ['セレナ', '言えなかったの', 'serious'],
  ['悠太', 'ほどけたことを'],
  ['悠太', '言えたはずの'],
  ['悠太', '証拠にしません'],
  ['悠太', '言えなかったを'],
  ['悠太', 'ほどけた嘘の'],
  ['悠太', '取り消しにも'],
  ['悠太', 'しません'],
];
const TAIL = [
  ['セレナ', 'じゃあ、ほどけた', 'cry'],
  ['セレナ', 'まま、言えなかった', 'cry'],
  ['セレナ', 'ままですわね', 'cry'],
];
const START = 2488;

const branchNode = g.scenes.find(x => x.id === 'e1035');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'honest', min: 1, then: 'e1036', else: 'e1044' })) {
  throw new Error(`e1035 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'e1043');
if (!tail || tail.name !== 'セレナ' || tail.text !== '言えなかったの。' || tail.jump !== 'e277') {
  throw new Error(`e1043 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('e277').slice().sort().join(',') !== 'e1043,e1052') {
  throw new Error(`e277 predecessors mismatch: ${JSON.stringify(predsOf('e277'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e1037', 'なぜ隠すのかと'],
  ['e1040', '嘘はほどけたのに'],
  ['e1041', '最後の言葉は'],
  ['e277', 'セレナさん'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['言えたはず', 'ほどけたまま', '言えなかったまま', '取り消し', '戻さない']) {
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
  const hits = { ['e' + START]: new Set(), e1043: new Set(), e277: new Set() };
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
if (before.hits.e1043.size === 0 || ![...before.hits.e1043].every(s => +s.split('=')[1] >= 1)) {
  throw new Error(`e1043 states before mismatch: ${[...before.hits.e1043]}`);
}
if (![...before.hits.e277].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.e277].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`e277 states before mismatch: ${[...before.hits.e277]}`);
}

g.scenes.find(x => x.id === 'e1043').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '最初の日に正直に聞いて嘘がほどけたことを、「あの正直さに、嘘はほどけたのに。最後の言葉は、正直に言えなかったの」で言えたはずの証拠にも、言えなかったことをほどけた嘘の取り消しにも、ほどけたことを俺の正直さの証明にもせず、彼女が自分の言葉で「じゃあ、ほどけたまま、言えなかったままですわね」と言えるよう、ほどけた嘘を彼女のままにするための手だった。セレナは涙をこらえて、まっすぐ俺を見た。', jump: 'e277' });
const after = explore();
const startHits = after.hits['e' + START];
if (![...startHits].every(s => +s.split('=')[1] >= 1) || startHits.size === 0) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e277].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.e277].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`e277 merge mismatch: ${[...after.hits.e277]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('e277').slice().sort().join(',') !== 'e1052,' + CLOSE) {
  throw new Error(`e277 predecessors after edit mismatch: ${JSON.stringify(predsOf('e277'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e1043->e${START}, merge e277; ends=${[...after.endsReached].join(',')}`);
