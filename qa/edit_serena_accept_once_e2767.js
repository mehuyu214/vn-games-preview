// W2 質的改善：セレナ編 e1105 accept else 経路の回収台詞
// 「あの日、最初は断られたの。一回だけと、手を差し伸べて
// くれた。その一回が本物になった。夫になる人よ。」への
// 履行欠落解消。
// 「その一回が、本物になった」ことを、一回だけと言った
// 約束を守れなかった約束破りにも、最初から本物にする
// つもりだった嘘にもせず、一回も今もそのまま並ぶ
// 選び直し e2767 以降をこの経路だけに挿入し、e820 へ接続。
// 診断（2026-12-28 18:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン候補のセレナ編 e1105 accept else 経路
// e1112-e1118 は回収台詞7ノードのみで共通場面 e820 へ直行
// していた。分岐直前の e1832-e1872 は横に並ぶことを命令への
// 返事・呼び方の根拠・癖の謝罪にしない軸、合流直後の e820
// 以降は横に並ぶ練習と式の相談、then 経路 e2740-e2766 は
// 演技が本物になったことを演技の成功証明・演技の日の消去に
// しない軸、e918 else の e2716-e2739 は「一回だけ」を回数の
// 上限・貸しにしない軸、元の選択場面 e2191-e2216 は
// 「一回だけ」を立場の言い訳・盾にしない軸であるのに対し、
// ここでは「その一回が本物になった」という一回の扱い——
// 一回で終わらなかったことが約束破りになるのでも、最初から
// 本物にするつもりだった嘘になるのでもない——という軸が別で
// あることを現行テキストで確認した（新規フレーズはセレナ編
// に未使用）。
// 対応：e1118 の jump を e820 から新規場面へ付け替え、この
// 経路だけに挿入した（e1105 の branch 自体は不変。then 経路
// は e2766 から従来どおり e820 へ合流）。これで e1105 の
// 両経路の薄さは解消済み。新規場面では悠太が「一回だけ、
// 守れませんでした」と受け取り、セレナが「守れなかったら、
// 嘘でしたの？」と小さく衝突する。悠太は一回で終わらせる
// つもりだったこと、本物になった今は最初からそのつもり
// だったことにしたかったと認め、セレナの「最初は、一回
// でしたわ。今は、今ですわ」へ「約束破りにも最初からの嘘
// にもしません」と選び直し、セレナは「じゃあ、今のまま
// 並んでね」と受ける。地の文でその一回が本物になったことを
// 約束破りにも最初からの嘘にもせず e820 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1118 へ到達する状態が
// accept=0 のみ・e820 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e820 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「あの日、最初は断られたの。一回だけと、手を差し伸べてくれた。その一回が本物になった。夫になる人よ。」——セレナはそう言った。一回と、本物が、同じ息の中にあった。'],
  ['悠太', '一回だけ、'], ['悠太', '守れません'],
  ['悠太', 'でした'],
  ['セレナ', '守れなかったら、', 'sad'], ['セレナ', '嘘でしたの？', 'sad'],
  ['悠太', '一回で'], ['悠太', '終わらせる'],
  ['悠太', 'つもりでした'],
  ['悠太', '本物になった今、'], ['悠太', '最初から本物に'],
  ['悠太', 'するつもり'], ['悠太', 'だったことに'],
  ['悠太', 'したくて'],
  ['セレナ', '最初は、一回', 'sad'], ['セレナ', 'でしたわ', 'sad'],
  ['セレナ', '今は、今ですわ', 'sad'],
  ['悠太', '約束破りにも'], ['悠太', '最初からの'],
  ['悠太', '嘘にもしません'],
  ['悠太', '一回も、今も、'], ['悠太', 'そのまま並びます'],
];
const TAIL = [
  ['セレナ', 'じゃあ、今のまま', 'smile'], ['セレナ', '並んでね', 'smile'],
  ['悠太', 'はい。今のまま'], ['悠太', '並びます'],
  ['セレナ', 'ええ、並んでね', 'smile'],
];
const START = 2767;

const br = g.scenes.find(x => x.id === 'e1105');
if (!br || !br.branch || br.branch.flag !== 'accept' || br.branch.min !== 1 ||
    br.branch.then !== 'e1106' || br.branch.else !== 'e1112') {
  throw new Error(`e1105 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e1118');
if (!tail || tail.name !== 'セレナ' || tail.text !== '夫になる人よ。' || tail.jump !== 'e820') {
  throw new Error(`e1118 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('e820').slice().sort();
if (predsBefore.join(',') !== 'e1118,e2766') {
  throw new Error(`e820 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e1113', '断られたの。'], ['e1116', 'その一回が'],
  ['e1872', '命令への返事や呼び方の根拠にせず'],
  ['e820', '横に並ぶ練習を始めた'],
  ['e2766', '演技の成功にも'],
  ['e2739', '回数の上限にも'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['守れません', '守れなかった', '約束破り', '今は、今', '一回で終わらせる', '終わらせるつもり', '嘘でしたの', '最初は断られた', 'そのまま並びます', '今のまま並んで']) {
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
  const hits = { ['e' + START]: new Set(), e1118: new Set(), e820: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`accept=${f.accept || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) === 0;
const before = explore();
if (before.hits.e1118.size === 0 || ![...before.hits.e1118].every(isTarget)) {
  throw new Error(`e1118 states before mismatch: ${[...before.hits.e1118]}`);
}
if (![...before.hits.e820].some(isTarget) || ![...before.hits.e820].some(s => !isTarget(s))) {
  throw new Error(`e820 states before mismatch: ${[...before.hits.e820]}`);
}

g.scenes.find(x => x.id === 'e1118').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの日、最初は断って「一回だけ」と手を差し伸べたことも、「その一回が本物になった。夫になる人よ」と彼女が言えることも、「一回だけ、守れませんでした」と一回で終わらなかったことを約束破りにして謝る手にも、最初から本物にするつもりだった嘘に書き換える上書きにもせず、彼女が自分の言葉で「今のまま並んでね」と言えるよう、その一回が本物になったことを約束破りにも、最初からの嘘にもせず、一回も今もそのまま並ぶための手だった。セレナは小さく息を吐き、まっすぐ俺を見た。', jump: 'e820' });
const after = explore();
const startHits = after.hits['e' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e820].some(isTarget) || ![...after.hits.e820].some(s => !isTarget(s))) {
  throw new Error(`e820 merge mismatch: ${[...after.hits.e820]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e820').slice().sort();
const expected = predsBefore.filter(id => id !== 'e1118').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e820 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e1118->e${START}, merge e820; e1118 states=${[...before.hits.e1118].join(' ')}; ends=${[...after.endsReached].join(',')}`);
