// W2 質的改善：セレナ編 e1145 confess then 経路の回収台詞
// 「あの日も、好きですと言ってくれた。あの言葉、ずっと胸に
// ありましたわ。改めて、ありがとう」への履行欠落解消。言葉を
// 胸に置いてくれたことを、言い直さなければならない義務にも、
// 改めてのありがとうへの返礼をしなければならない借りにも
// せず、胸に置いた言葉は彼女のもの・ありがとうは彼女の言葉
// のまま受け取る選び直し e3114 以降をこの経路だけに挿入し、
// 共通場面 e252 へ接続。
// 診断（2026-12-29 12:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。全5作品の分岐経路を合流点までの長さで再走査した
// 結果、構造上の多段判定・ED直行を除く最薄はセレナ編
// e1145 confess 両経路（then 8ノード／else 7ノード、回収
// 台詞のみで e252 へ合流）だった。分岐直前の e1471-e1499 は
// 改めて言うことを運命の証明・儀式にしない軸、元の選択場面
// e2333-e2352 は両想いを判定・最初からの証明で閉じない軸、
// e966 confess then の e2393 以降は言葉が連れて来たことを
// 来たことの成果にしない軸、合流直後の e1500 以降は最初の日
// の聞き方を今日の資格にしない軸であるのに対し、ここでは
// 言葉をずっと胸に置いてくれたこと——言い直しの義務にも、
// 改めてのありがとうへの返礼の借りにもならない——という
// 胸に置いた言葉の帰属の軸が別であることを現行テキストで
// 確認した（新規フレーズ「言い直し」「胸に置」「返礼」
// 「胸の中」はセレナ編に未使用）。
// 対応：e1153 の jump を e252 から新規場面へ付け替え、この
// 経路だけに挿入した（e1145 の branch 自体は不変。else 経路
// は e1160 から従来どおり e252 へ合流）。胸に置いてくれた
// なら言い直さなきゃと思っていた誘惑を退け、胸に置いた
// 言葉もありがとうも彼女のもののまま受け取り、今日の好きは
// 今日の言葉で言うと選び直す。地の文で言い直しにも返礼にも
// せず e252 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1153 へ到達する状態が
// confess>=1 のみ・e252 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e252 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「あの日も、好きですと言ってくれた。あの言葉、ずっと胸にありましたわ。改めて、ありがとう」——そう言われた直後、俺は言い直さなきゃと思った。胸の中に置いてくれたのだから、改めてのありがとうに、改めての言葉で返さなければならないのだと。'],
  ['悠太', '胸に置いて'],
  ['悠太', 'くれたなら、'],
  ['悠太', '言い直さなきゃ'],
  ['悠太', 'と思いました'],
  ['セレナ', '言い直しは、'],
  ['セレナ', '要りませんわ'],
  ['悠太', '改めて、と'],
  ['悠太', '言われると、'],
  ['悠太', '返礼みたいに'],
  ['悠太', 'なってました'],
  ['セレナ', 'ありがとうは、'],
  ['セレナ', '私の言葉ですわ'],
  ['悠太', '胸に置いた'],
  ['悠太', '言葉も、'],
  ['悠太', 'あなたのもの'],
  ['悠太', 'ですね'],
  ['セレナ', '置いたのは、'],
  ['セレナ', '私ですもの'],
  ['悠太', '今日の好きは、'],
  ['悠太', '今日の言葉で'],
  ['悠太', '言います'],
  ['セレナ', 'それで、'],
  ['セレナ', '結構ですわ'],
];
const START = 3114;

const br = g.scenes.find(x => x.id === 'e1145');
if (!br || !br.branch || br.branch.flag !== 'confess' || br.branch.min !== 1 ||
    br.branch.then !== 'e1146' || br.branch.else !== 'e1154') {
  throw new Error(`e1145 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e1153');
if (!tail || tail.name !== 'セレナ' || tail.text !== 'ありがとう。' || tail.jump !== 'e252') {
  throw new Error(`e1153 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('e252').slice().sort();
if (predsBefore.join(',') !== 'e1153,e1160') {
  throw new Error(`e252 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e1499', '運命の証明にも'],
  ['e252', 'わたしもですわ。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['言い直し', '胸に置', '返礼', '胸の中']) {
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
  const hits = { ['e' + START]: new Set(), e1153: new Set(), e252: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`confess=${f.confess || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isThen = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.e1153.size === 0 || ![...before.hits.e1153].every(isThen)) {
  throw new Error(`e1153 states before mismatch: ${[...before.hits.e1153]}`);
}
if (![...before.hits.e252].some(isThen) || ![...before.hits.e252].some(s => !isThen(s))) {
  throw new Error(`e252 states before mismatch: ${[...before.hits.e252]}`);
}

g.scenes.find(x => x.id === 'e1153').jump = 'e' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの日「好きです、セレナ」と告げたことも、今日「あの言葉、ずっと胸にありましたわ。改めて、ありがとう」と言われたことも、胸に置いてくれたからと言い直さなければならない義務にする手にも、改めてのありがとうへの返礼をしなければならない借りにもせず、彼女が自分の言葉で「言い直しは、要りませんわ」「ありがとうは、私の言葉ですわ」と言えるよう、胸に置いた言葉は彼女のもの・今日の好きは今日の言葉で言うための手だった。セレナは月明かりの中で、まっすぐ俺を見た。', jump: 'e252' });
const after = explore();
const startHits = after.hits['e' + START];
if (startHits.size === 0 || ![...startHits].every(isThen)) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e252].some(isThen) || ![...after.hits.e252].some(s => !isThen(s))) {
  throw new Error(`e252 merge mismatch: ${[...after.hits.e252]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e252').slice().sort();
const expected = predsBefore.filter(id => id !== 'e1153').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e252 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${LINES.length + 1} nodes), e1153->e${START}, merge e252; e1153 states=${[...before.hits.e1153].join(' ')}; ends=${[...after.endsReached].join(',')}`);
