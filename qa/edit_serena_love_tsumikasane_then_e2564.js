// W2 質的改善：セレナ編 e1006 love 回収 then 経路（love>=5、e1007-e1013）の
// 「先生の言葉は、一つ一つ、届いておりましたわ。その積み重ねが、今日の判定を
// 支えましたわ」への履行欠落解消。
// 「積み重ねが支えましたわ」を、届いた言葉の合計が今日の判定を決めた証明として
// 受け取ることも、届いた分を数えて安心する材料にすることもせず、
// 届いたまま数えないままの選び直し e2564 以降を then 経路だけに
// 挿入し、e1605 へ接続。
// 診断（2026-12-25 10:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。全作品の回収分岐を
// 再照合し、e1006 love は then／else とも回収台詞から合流点 e1605 へ直行し、
// 合流後の e1605 以降は約束を判定の支えとして請求しない軸、直前の e1916 は
// 同意の証拠にしない軸で、「積み重ね」自体への現在場面の受け取りが無かった。
// 既存の選び直しとの切り分け：e1605-e1640 が約束の請求にしない軸、
// e2541-e2563 が支えられたことを借りにしない軸であるのに対し、ここでは
// 判定を終えた現在——届いた言葉は一つ一つ届いたのであって、その合計が
// 判定を決めたのではなく、届かない日があっても彼女の判定は彼女のもの——
// という数・合計の軸が別であることを現行テキストで確認して対象にした
// （「届いたまま」「数えないまま」「判定の合計」「言葉の数」はセレナ編に未使用）。
// 対応：e1013 の jump を e1605 から新規場面へ付け替え、then 経路だけに
// 挿入した（e1006 の branch 自体は不変。else 経路は従来どおり e1605 へ合流）。
// 新規場面では悠太が「言葉の数が判定を決めたと言いたいです」と受け取り直し、
// セレナが「積み重ねと、合計は違いますわ」と小さく衝突する。悠太は
// 届いた分を数えて安心したかった逃げを認め、セレナの
// 「届いた日も、届かない日もわたくしですわ」へ
// 「積み重ねを判定の合計にしません。届いたを数にもしません」と選び直す。
// セレナは「じゃあ、届いたまま、数えないままですわね」と受ける。
// 地の文で積み重ねを判定の合計にも届いたことを数にもせず e1605 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1013 へ到達する状態が love>=5 のみ・
// e1605 へ到達する状態が love 両型であること、変更後に新規場面へ到達する
// 状態が love>=5 のみ・e1605 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「先生の言葉は、一つ一つ、届いておりましたわ。その積み重ねが、今日の判定を支えましたわ」——セレナはそう言った。でも「積み重ね」は、届いた言葉の合計が判定を決めたという意味ではなかった。'],
  ['悠太', 'でも、'],
  ['悠太', '言葉の数が'],
  ['悠太', '判定を決めたと'],
  ['悠太', '言いたいです'],
  ['セレナ', '積み重ねと、', 'serious'],
  ['セレナ', '合計は', 'serious'],
  ['セレナ', '違いますわ', 'serious'],
  ['悠太', '届いた分を'],
  ['悠太', '数えて、安心'],
  ['悠太', 'したかっただけ'],
  ['悠太', 'かもしれません'],
  ['セレナ', '届いた日も、', 'serious'],
  ['セレナ', '届かない日も', 'serious'],
  ['セレナ', 'わたくしですわ', 'serious'],
  ['悠太', '積み重ねを'],
  ['悠太', '判定の合計に'],
  ['悠太', 'しません'],
  ['悠太', '届いたを数にも'],
  ['悠太', 'しません'],
];
const TAIL = [
  ['セレナ', 'じゃあ、届いた', 'cry'],
  ['セレナ', 'まま、数えない', 'cry'],
  ['セレナ', 'ままですわね', 'cry'],
];
const START = 2564;

const branchNode = g.scenes.find(x => x.id === 'e1006');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'love', min: 5, then: 'e1007', else: 'e1014' })) {
  throw new Error(`e1006 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'e1013');
if (!tail || tail.name !== 'セレナ' || tail.text !== '支えましたわ。' || tail.jump !== 'e1605') {
  throw new Error(`e1013 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('e1605').slice().sort();
if (!predsBefore.includes('e1013') || !predsBefore.includes('e1019')) {
  throw new Error(`e1605 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e1008', '一つ一つ'],
  ['e1011', 'その積み重ねが'],
  ['e1012', '今日の判定を'],
  ['e1605', '支えましたわ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['届いたまま', '数えないまま', '判定の合計', '言葉の数']) {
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
  const hits = { ['e' + START]: new Set(), e1013: new Set(), e1605: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`love=${f.love || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.e1013.size === 0 || ![...before.hits.e1013].every(s => +s.split('=')[1] >= 5)) {
  throw new Error(`e1013 states before mismatch: ${[...before.hits.e1013]}`);
}
if (![...before.hits.e1605].some(s => +s.split('=')[1] >= 5) ||
    ![...before.hits.e1605].some(s => +s.split('=')[1] < 5)) {
  throw new Error(`e1605 states before mismatch: ${[...before.hits.e1605]}`);
}

g.scenes.find(x => x.id === 'e1013').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '先生の言葉が一つ一つ届いたことを、「その積み重ねが、今日の判定を支えましたわ」で届いた言葉の合計が判定を決めた証明にも、届いた分を数えて安心する材料にも、届かない日を判定への反証にもせず、彼女が自分の言葉で「じゃあ、届いたまま、数えないままですわね」と言えるよう、届いた日も届かない日も彼女のままにするための手だった。セレナは涙をこらえて、まっすぐ俺を見た。', jump: 'e1605' });
const after = explore();
const startHits = after.hits['e' + START];
if (![...startHits].every(s => +s.split('=')[1] >= 5) || startHits.size === 0) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e1605].some(s => +s.split('=')[1] >= 5) ||
    ![...after.hits.e1605].some(s => +s.split('=')[1] < 5)) {
  throw new Error(`e1605 merge mismatch: ${[...after.hits.e1605]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e1605').slice().sort();
const expected = predsBefore.filter(id => id !== 'e1013').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e1605 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e1013->e${START}, merge e1605; ends=${[...after.endsReached].join(',')}`);
