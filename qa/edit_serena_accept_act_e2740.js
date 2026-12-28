// W2 質的改善：セレナ編 e1105 accept then 経路の回収台詞
// 「あの日、やりましょうと言ってくれた。演技の婚約が、
// 本物になった。夫になる人よ。」への履行欠落解消。
// 「演技の婚約が、本物になった」ことを、演技が上手かった
// 成功の証明にも、演技だった日を嘘だけとして消すことにも
// せず、演技の日も連れて並ぶ選び直し e2740 以降をこの
// 経路だけに挿入し、e820 へ接続。
// 診断（2026-12-28 15:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン候補のセレナ編 e1105 accept then 経路
// e1106-e1111 は回収台詞6ノードのみで共通場面 e820 へ直行
// していた。分岐直前の e1832-e1872 は横に並ぶことを命令への
// 返事・呼び方の根拠・癖の謝罪にしない軸、合流直後の e820
// 以降は横に並ぶ練習と式の相談、else 経路 e1112-e1118 は
// 「一回だけ」の回収台詞のみであるのに対し、ここでは
// 「演技の婚約が本物になった」という演技と本物の扱い——
// 本物になったのが演技の上手さの証明なのではなく、演技
// だった日が嘘だけとして消えるのでもない——という軸が別で
// あることを現行テキストで確認した（新規フレーズはセレナ編
// に未使用）。
// 対応：e1111 の jump を e820 から新規場面へ付け替え、この
// 経路だけに挿入した（e1105 の branch 自体は不変。else 経路
// は e1118 から従来どおり e820 へ合流）。新規場面では悠太が
// 「演技が上手かったから、ですか」と受け取り、セレナが
// 「上手ければ、本物ですの？　演技だった日は、嘘だけですの？」
// と小さく衝突する。悠太は本物になったと言えば演技の日を
// 消せると思っていたと認め、セレナの「消さないで。あの日も、
// 私たちですわ」へ「演技の成功にも嘘だけにもしません」と
// 選び直し、セレナは「じゃあ、演技の日も連れて並んでね」と
// 受ける。地の文で演技の婚約が本物になったことを演技の
// 成功証明にも演技の日を消すことにもせず e820 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1111 へ到達する状態が
// accept>=1 のみ・e820 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e820 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「あの日、やりましょうと言ってくれた。演技の婚約が、本物になった。夫になる人よ。」——セレナはそう言った。演技と、本物が、同じ息の中にあった。'],
  ['悠太', '演技が'], ['悠太', '上手かった'],
  ['悠太', 'から、ですか'],
  ['セレナ', '上手ければ、', 'sad'], ['セレナ', '本物ですの？', 'sad'],
  ['セレナ', '演技だった日は、', 'sad'], ['セレナ', '嘘だけですの？', 'sad'],
  ['悠太', '本物になったと'], ['悠太', '言えば、演技の'],
  ['悠太', '日を消せると'], ['悠太', '思ってました'],
  ['セレナ', '消さないで。', 'sad'], ['セレナ', 'あの日も、', 'sad'],
  ['セレナ', '私たちですわ', 'sad'],
  ['悠太', '演技の成功にも'], ['悠太', '嘘だけにも'],
  ['悠太', 'しません'],
  ['悠太', 'あの日も、'], ['悠太', '今日も、並びます'],
];
const TAIL = [
  ['セレナ', 'じゃあ、演技の', 'smile'], ['セレナ', '日も連れて', 'smile'],
  ['セレナ', '並んでね', 'smile'],
  ['悠太', 'はい。連れて'], ['悠太', '並びます'],
  ['セレナ', 'ええ、並んでね', 'smile'],
];
const START = 2740;

const br = g.scenes.find(x => x.id === 'e1105');
if (!br || !br.branch || br.branch.flag !== 'accept' || br.branch.min !== 1 ||
    br.branch.then !== 'e1106' || br.branch.else !== 'e1112') {
  throw new Error(`e1105 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e1111');
if (!tail || tail.name !== 'セレナ' || tail.text !== '夫になる人よ。' || tail.jump !== 'e820') {
  throw new Error(`e1111 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'e1111,e1118') {
  throw new Error(`e820 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e1107', 'やりましょうと'], ['e1109', '演技の婚約が、'],
  ['e1872', '命令への返事や呼び方の根拠にせず'],
  ['e820', '横に並ぶ練習を始めた'],
  ['e1114', '一回だけと、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['演技が上手', '上手かった', '上手ければ', '演技だった日', '嘘だけですの', '日を消せる', '演技の成功', '日も連れて', '連れて並びます', 'あの日も、私たち']) {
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
  const hits = { ['e' + START]: new Set(), e1111: new Set(), e820: new Set() };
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
const isTarget = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.e1111.size === 0 || ![...before.hits.e1111].every(isTarget)) {
  throw new Error(`e1111 states before mismatch: ${[...before.hits.e1111]}`);
}
if (![...before.hits.e820].some(isTarget) || ![...before.hits.e820].some(s => !isTarget(s))) {
  throw new Error(`e820 states before mismatch: ${[...before.hits.e820]}`);
}

g.scenes.find(x => x.id === 'e1111').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの日、やりましょうと言ったことも、「演技の婚約が、本物になった。夫になる人よ」と彼女が言えることも、「演技が上手かったから、ですか」と演技の上手さの証明にも、演技だった日を嘘だけとして消す上書きにもせず、彼女が自分の言葉で「演技の日も連れて並んでね」と言えるよう、演技の婚約が本物になったことを演技の成功にも、演技の日をなかったことにもせず、あの日も今日も連れて並ぶための手だった。セレナは小さく息を吐き、まっすぐ俺を見た。', jump: 'e820' });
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
const expected = predsBefore.filter(id => id !== 'e1111').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e820 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e1111->e${START}, merge e820; e1111 states=${[...before.hits.e1111].join(' ')}; ends=${[...after.endsReached].join(',')}`);
