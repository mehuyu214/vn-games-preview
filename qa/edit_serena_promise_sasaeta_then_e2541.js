// W2 質的改善：セレナ編 e982 promise 回収 then 経路（promise>=1、e983-e990）の
// 「昨夜、嘘なしで向き合うと約束してくださいました。その約束が、今日の判定を
// 支えましたわ」への履行欠落解消。
// 「約束が支えましたわ」を、約束が今日の判定を決めた証明として受け取ることも、
// 支えられたことを返すべき借りとして受け取ることもせず、
// 支えられたまま返せないままの選び直し e2541 以降を then 経路だけに
// 挿入し、e240 へ接続。
// 診断（2026-12-25 09:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。全作品の回収分岐を
// 再照合し、e982 promise は else 経路に e2376 以降の受け取り場面があるのに
// then 経路だけ回収台詞 e990 から合流点 e240「この鍵は、先生の」へ直行し、
// 「約束が支えましたわ」自体への現在場面の受け取りが無かった。
// 既存の選び直しとの切り分け：e1998-e2036 が「明日の判定を支えます」を
// 明日の結果の予告にしない軸、else 経路 e2376 以降が目に嘘が無いことを
// 証拠にしない軸であるのに対し、ここでは判定を終えた現在——支えたのは
// 約束であって判定を決めたのは約束ではなく、支えられたことは
// 返すべき借りでもない——という軸が別であることを現行テキストで
// 確認して対象にした（「支えられたまま」「約束の証明」「返さなきゃ」は
// セレナ編に未使用）。
// 対応：e990 の jump を e240 から新規場面へ付け替え、then 経路だけに
// 挿入した（e982 の branch 自体は不変。else 経路は従来どおり e240 へ合流）。
// 新規場面では悠太が「約束が判定を決めたと言いたいです」と受け取り直し、
// セレナが「支えたと、決めたは違いますわ」と小さく衝突する。悠太は
// 支えられた分を返さなきゃと思った逃げを認め、セレナの
// 「支えられた先生も、返せない先生も、先生ですわ」へ
// 「約束を判定の証明にしません。支えられたを借りにもしません」と選び直す。
// セレナは「じゃあ、支えられたまま、返せないままですわね」と受ける。
// 地の文で約束を判定の証明にも支えられたことを借りにもせず e240 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e990 へ到達する状態が promise>=1 のみ・
// e240 へ到達する状態が promise 両型であること、変更後に新規場面へ到達する
// 状態が promise>=1 のみ・e240 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「昨夜、嘘なしで向き合うと約束してくださいました。その約束が、今日の判定を支えましたわ」——セレナはそう言った。でも「支えましたわ」は、約束が今日の判定を決めたという意味ではなかった。'],
  ['悠太', 'でも、'],
  ['悠太', '約束が判定を'],
  ['悠太', '決めたと'],
  ['悠太', '言いたいです'],
  ['セレナ', '支えたと、', 'serious'],
  ['セレナ', '決めたは', 'serious'],
  ['セレナ', '違いますわ', 'serious'],
  ['悠太', '支えられた分を'],
  ['悠太', '返さなきゃと'],
  ['悠太', '思っただけかも'],
  ['悠太', 'しれません'],
  ['セレナ', '支えられた', 'serious'],
  ['セレナ', '先生も、返せない', 'serious'],
  ['セレナ', '先生も、先生ですわ', 'serious'],
  ['悠太', '約束を判定の'],
  ['悠太', '証明にしません'],
  ['悠太', '支えられたを'],
  ['悠太', '借りにもしません'],
];
const TAIL = [
  ['セレナ', 'じゃあ、支えられた', 'cry'],
  ['セレナ', 'まま、返せない', 'cry'],
  ['セレナ', 'ままですわね', 'cry'],
];
const START = 2541;

const branchNode = g.scenes.find(x => x.id === 'e982');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'promise', min: 1, then: 'e983', else: 'e991' })) {
  throw new Error(`e982 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'e990');
if (!tail || tail.name !== 'セレナ' || tail.text !== '支えましたわ。' || tail.jump !== 'e240') {
  throw new Error(`e990 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('e240').slice().sort();
if (!predsBefore.includes('e990')) {
  throw new Error(`e240 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e985', '向き合うと'],
  ['e988', 'その約束が'],
  ['e989', '今日の判定を'],
  ['e240', 'この鍵は'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['支えられたまま', '約束の証明', '返さなきゃ', '判定の証明']) {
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
  const hits = { ['e' + START]: new Set(), e990: new Set(), e240: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`promise=${f.promise || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.e990.size === 0 || ![...before.hits.e990].every(s => +s.split('=')[1] >= 1)) {
  throw new Error(`e990 states before mismatch: ${[...before.hits.e990]}`);
}
if (![...before.hits.e240].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.e240].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`e240 states before mismatch: ${[...before.hits.e240]}`);
}

g.scenes.find(x => x.id === 'e990').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '昨夜、嘘なしで向き合うと約束したことを、「その約束が、今日の判定を支えましたわ」で約束が判定を決めた証明にも、支えられたことを返すべき借りにも、約束を俺の誠実さの証明にもせず、彼女が自分の言葉で「じゃあ、支えられたまま、返せないままですわね」と言えるよう、支えられた日を彼女のままにするための手だった。セレナは涙をこらえて、まっすぐ俺を見た。', jump: 'e240' });
const after = explore();
const startHits = after.hits['e' + START];
if (![...startHits].every(s => +s.split('=')[1] >= 1) || startHits.size === 0) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e240].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.e240].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`e240 merge mismatch: ${[...after.hits.e240]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e240').slice().sort();
const expected = predsBefore.filter(id => id !== 'e990').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e240 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e990->e${START}, merge e240; ends=${[...after.endsReached].join(',')}`);
