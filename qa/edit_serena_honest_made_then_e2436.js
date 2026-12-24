// W2 質的改善：セレナ編 e1088 honest 回収 then 経路（honest>=1、e1089-e1096）の
// 「最初の日、なぜ隠すのかと聞いてくれた。あの正直さが、今日のわたくしを
// 作りましたわ。嘘のない言葉で、言えますわ」への履行欠落解消。
// 「作りました」を悠太が彼女の作者であることとして受け取ることも、
// 「嘘のない言葉」を証明書として受け取ることもせず、あの日は材料で
// 作ってきたのは私である選び直し e2436 以降を then 経路だけに挿入し、
// e253 へ接続。
// 診断（2026-12-25 05:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。前ラン次回候補
// （セレナ e1035／e1088 honest）を再照合し、e1088 then 経路は回収台詞から
// ベルタの判定 e253 へ直行し、「作りました」「嘘のない言葉」自体への
// 現在場面の受け取りが無かった。
// 既存の選び直しとの切り分け：分岐直前 e1500-e1533 が最初の日を今日の
// 言葉の資格・採点にしない軸、e1715-e1754 が最初の日を悠太の手柄・
// 今夜の答えにしない軸であるのに対し、ここでは「作りました」の所有——
// あの日は材料であって作ってきたのは彼女自身であり、嘘のない言葉は
// 証明書でも言える今日は完成でもない——という軸が別であることを
// 現行テキストで確認して対象にした（「作ったのは」「作ってきた」「作者」
// 「作り手」「証明書」「材料」「作り物」「私のまま」はセレナ編に未使用）。
// 対応：e1096 の jump を e253 から新規場面へ付け替え、then 経路だけに
// 挿入した（e1088 の branch 自体は不変。else 経路は e1104 から
// 従来どおり e253 へ合流）。
// 新規場面では悠太が「作ったのは俺だと言いたいです」と受け取り直し、
// セレナが「私を、あなたの作り物にしないで」と小さく衝突する。
// 悠太は正直だった日を作者の名前にしたい逃げを認め、セレナの
// 「あの日は、材料ですわ。作ってきたのは私ですわ」へ「嘘のない言葉を
// 証明書にしません。言える今日を完成にもしません」と選び直す。
// セレナは「じゃあ、作ってきた私のまま言いますわ」と受ける。
// 地の文で作りましたを作者の証明にも嘘のない言葉を証明書にもせず
// e253 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1096 へ到達する状態が honest>=1 のみ・
// e253 へ到達する状態が honest 両型であること、変更後に新規場面へ到達する
// 状態が honest>=1 のみ・e253 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「最初の日、なぜ隠すのかと聞いてくれた。あの正直さが、今日のわたくしを作りましたわ。嘘のない言葉で、言えますわ」——セレナはそう言った。でも「作りました」は、俺が彼女を作ったという意味ではなかった。'],
  ['悠太', '作ったのは'],
  ['悠太', '俺だと'],
  ['悠太', '言いたいです'],
  ['セレナ', '私を、あなたの', 'serious'],
  ['セレナ', '作り物に', 'serious'],
  ['セレナ', 'しないで', 'serious'],
  ['悠太', '正直だった日を'],
  ['悠太', '作者の名前に'],
  ['悠太', 'したいだけかも'],
  ['悠太', 'しれません'],
  ['セレナ', 'あの日は、', 'serious'],
  ['セレナ', '材料ですわ', 'serious'],
  ['セレナ', '作ってきたのは', 'serious'],
  ['セレナ', '私ですわ', 'serious'],
  ['悠太', '嘘のない言葉を'],
  ['悠太', '証明書にしません'],
  ['悠太', '言える今日を'],
  ['悠太', '完成にも'],
  ['悠太', 'しません'],
];
const TAIL = [
  ['セレナ', 'じゃあ、作って', 'smile'],
  ['セレナ', 'きた私のまま', 'smile'],
  ['セレナ', '言いますわ', 'smile'],
];
const START = 2436;

const branchNode = g.scenes.find(x => x.id === 'e1088');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'honest', min: 1, then: 'e1089', else: 'e1097' })) {
  throw new Error(`e1088 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'e1096');
if (!tail || tail.name !== 'セレナ' || tail.text !== '言えますわ。' || tail.jump !== 'e253') {
  throw new Error(`e1096 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('e253').slice().sort().join(',') !== 'e1096,e1104') {
  throw new Error(`e253 predecessors mismatch: ${JSON.stringify(predsOf('e253'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e1090', 'なぜ隠すのかと'],
  ['e1092', 'あの正直さが'],
  ['e1094', '作りましたわ'],
  ['e1095', '嘘のない言葉で'],
  ['e253', '判定、館に春'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['作ったのは', '作ってきた', '作者', '作り物', '証明書', '材料', '私のまま']) {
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
  const hits = { ['e' + START]: new Set(), e1096: new Set(), e253: new Set() };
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
if (before.hits.e1096.size === 0 || ![...before.hits.e1096].every(s => +s.split('=')[1] >= 1)) {
  throw new Error(`e1096 states before mismatch: ${[...before.hits.e1096]}`);
}
if (![...before.hits.e253].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.e253].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`e253 states before mismatch: ${[...before.hits.e253]}`);
}

g.scenes.find(x => x.id === 'e1096').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '最初の日に正直に聞いたことを、「あの正直さが、今日のわたくしを作りましたわ。嘘のない言葉で、言えますわ」で俺が彼女の作者である証明にも、嘘のない言葉を証明書にも、言える今日を完成にもせず、彼女が自分の言葉で「じゃあ、作ってきた私のまま言いますわ」と言えるよう、あの日を材料のままにし、作ってきた私を彼女のものにするための手だった。ベルタの声が、判定の始まりを告げた。', jump: 'e253' });
const after = explore();
const startHits = after.hits['e' + START];
if (![...startHits].every(s => +s.split('=')[1] >= 1) || startHits.size === 0) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e253].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.e253].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`e253 merge mismatch: ${[...after.hits.e253]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('e253').slice().sort().join(',') !== 'e1104,' + CLOSE) {
  throw new Error(`e253 predecessors after edit mismatch: ${JSON.stringify(predsOf('e253'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e1096->e${START}, merge e253; ends=${[...after.endsReached].join(',')}`);
