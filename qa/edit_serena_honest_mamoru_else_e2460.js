// W2 質的改善：セレナ編 e1088 honest 回収 else 経路（honest<1、e1097-e1104）の
// 「最初の日、何も見なかったことにしてくれた。あの優しい嘘に、
// 守られましたわ。でも今は、嘘のない言葉で言えますわ」への履行欠落解消。
// 「守られましたわ」を守られた日の彼女が弱かったこととして受け取ることも、
// 今言えることを守りの終わりとして受け取ることもせず、守られた私のまま
// 言える選び直し e2460 以降を else 経路だけに挿入し、e253 へ接続。
// 診断（2026-12-25 06:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。前ラン次回候補
// （セレナ e1088 honest else 経路）を再照合し、else 経路は回収台詞から
// ベルタの判定 e253 へ直行し、「守られましたわ」自体への現在場面の
// 受け取りが無かった（then 経路は前ラン e2436-e2459 で対応済み）。
// 既存の選び直しとの切り分け：分岐直前 e1500-e1533 が最初の日を今日の
// 言葉の資格・採点にしない軸（優しい嘘を借りにしない含む）、
// e1715-e1754 が最初の日を悠太の手柄・今夜の答えにしない軸（守った恩に
// しない含む）、then 経路 e2436-e2459 が「作りました」の所有の軸であるのに対し、
// ここでは「守られましたわ」の受け取り——守られた日は弱かった私の証拠では
// なく、言える今日は守りの終わりでもない——という軸が別であることを
// 現行テキストで確認して対象にした（「守られた私」「弱かった」「弱さの証拠」
// 「守りの終わり」「守れた俺」はセレナ編に未使用）。
// 対応：e1104 の jump を e253 から新規場面へ付け替え、else 経路だけに
// 挿入した（e1088 の branch 自体は不変。then 経路は e2459 から
// 従来どおり e253 へ合流）。
// 新規場面では悠太が「守れた俺だと言いたいです」と受け取り直し、
// セレナが「守られた私を、弱かったことにしないで」と小さく衝突する。
// 悠太は見なかった日を守れた俺の名前にしたい逃げを認め、セレナの
// 「あの日、守られたのは私ですわ。でも弱かったわけじゃありませんわ」へ
// 「守られた日を弱さの証拠にしません。言える今日を守りの終わりにも
// しません」と選び直す。セレナは「じゃあ、守られた私のまま言いますわ」と受ける。
// 地の文で守られた日を弱かった私の証拠にも言える今日を守りの終わりにもせず
// e253 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1104 へ到達する状態が honest<1 のみ・
// e253 へ到達する状態が honest 両型であること、変更後に新規場面へ到達する
// 状態が honest<1 のみ・e253 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「最初の日、何も見なかったことにしてくれた。あの優しい嘘に、守られましたわ。でも今は、嘘のない言葉で言えますわ」——セレナはそう言った。でも「守られましたわ」は、守られた日の彼女が弱かったという意味ではなかった。'],
  ['悠太', 'でも、'],
  ['悠太', '守れた俺だと'],
  ['悠太', '言いたいです'],
  ['セレナ', '守られた私を、', 'serious'],
  ['セレナ', '弱かったことに', 'serious'],
  ['セレナ', 'しないで', 'serious'],
  ['悠太', '見なかった日を'],
  ['悠太', '守れた俺の'],
  ['悠太', '名前にしたい'],
  ['悠太', 'だけかも'],
  ['悠太', 'しれません'],
  ['セレナ', 'あの日、', 'serious'],
  ['セレナ', '守られたのは', 'serious'],
  ['セレナ', '私ですわ', 'serious'],
  ['セレナ', 'でも弱かった', 'serious'],
  ['セレナ', 'わけじゃ', 'serious'],
  ['セレナ', 'ありませんわ', 'serious'],
  ['悠太', '守られた日を'],
  ['悠太', '弱さの証拠に'],
  ['悠太', 'しません'],
  ['悠太', '言える今日を'],
  ['悠太', '守りの終わりに'],
  ['悠太', 'もしません'],
];
const TAIL = [
  ['セレナ', 'じゃあ、守られた', 'smile'],
  ['セレナ', '私のまま', 'smile'],
  ['セレナ', '言いますわ', 'smile'],
];
const START = 2460;

const branchNode = g.scenes.find(x => x.id === 'e1088');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'honest', min: 1, then: 'e1089', else: 'e1097' })) {
  throw new Error(`e1088 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'e1104');
if (!tail || tail.name !== 'セレナ' || tail.text !== '言えますわ。' || tail.jump !== 'e253') {
  throw new Error(`e1104 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('e253').slice().sort().join(',') !== 'e1104,e2459') {
  throw new Error(`e253 predecessors mismatch: ${JSON.stringify(predsOf('e253'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e1098', '見なかったことに'],
  ['e1100', 'あの優しい嘘に'],
  ['e1101', '守られましたわ'],
  ['e1103', '嘘のない言葉で'],
  ['e253', '判定、館に春'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['守られた私', '弱かった', '弱さの証拠', '守りの終わり', '守れた俺']) {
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
  const hits = { ['e' + START]: new Set(), e1104: new Set(), e253: new Set() };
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
if (before.hits.e1104.size === 0 || ![...before.hits.e1104].every(s => +s.split('=')[1] < 1)) {
  throw new Error(`e1104 states before mismatch: ${[...before.hits.e1104]}`);
}
if (![...before.hits.e253].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.e253].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`e253 states before mismatch: ${[...before.hits.e253]}`);
}

g.scenes.find(x => x.id === 'e1104').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '最初の日に何も見なかったことにしたことを、「あの優しい嘘に、守られましたわ。でも今は、嘘のない言葉で言えますわ」で守られた日を弱かった私の証拠にも、言える今日を守りの終わりにも、見なかった日を守れた俺の名前にもせず、彼女が自分の言葉で「じゃあ、守られた私のまま言いますわ」と言えるよう、守られた日を彼女のままにするための手だった。ベルタの声が、判定の始まりを告げた。', jump: 'e253' });
const after = explore();
const startHits = after.hits['e' + START];
if (![...startHits].every(s => +s.split('=')[1] < 1) || startHits.size === 0) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e253].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.e253].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`e253 merge mismatch: ${[...after.hits.e253]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('e253').slice().sort().join(',') !== 'e2459,' + CLOSE) {
  throw new Error(`e253 predecessors after edit mismatch: ${JSON.stringify(predsOf('e253'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e1104->e${START}, merge e253; ends=${[...after.endsReached].join(',')}`);
