// W2 質的改善：セレナ編 e1074 serious else 経路の内心
// 「アランの前で、演技ですよと笑って逃げた。あの逃げが、
// 今日まで続いた」への履行欠落解消。続いたことをずっと
// 逃げてきた人間という自分の名前・明日の逃げの言い訳に
// するのでも、今日気づいたことで逃げが終わったことに
// して笑った日を無かったことにするのでもなく、あの笑いは
// 逃げのまま・続いたことも続いたまま持っていく選び直し
// e3055 以降をこの経路だけに挿入し、共通場面 e1171 へ接続。
// 診断（2026-12-29 09:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン候補のセレナ編 e1074 serious else 経路
// e1082-e1087 は内心独白6ノードのみで共通場面 e1171 へ
// 直行していた。分岐直前の e1917-e1956 は言えた日・逃げた
// 日を呼ぶ資格の前払いや運命の言い訳にしない軸、元の選択
// 場面 e2279-e2294 は笑いを逃げの判定で閉じず彼女の言葉を
// 笑いの下に置き去りにしない軸、then 経路 e3036-e3054 は
// 言えなかったことがあの日の言葉を嘘だったことに書き換え
// ない軸であるのに対し、ここでは本物にならなかった逃げの
// 続き——続いたことが自分の名前や明日の言い訳になるのでも、
// 気づいたことが逃げの終わりや笑った日の消去になるのでも
// ない——という逃げと気づきの帰属の軸が別であることを
// 現行テキストで確認した（新規フレーズ「逃げのまま」
// 「終わったこと」「明日の逃げ」「ずっと逃げ」はセレナ編に
// 未使用）。
// 対応：e1087 の jump を e1171 から新規場面へ付け替え、この
// 経路だけに挿入した（e1074 の branch 自体は不変。then 経路
// は e3054 から従来どおり e1171 へ合流）。一人でベンチに
// いる場面のため内心独白のみで構成し、ずっと逃げてきた
// 人間だと決めれば明日も逃げる言い訳になる誘惑と、今日
// 気づいたから逃げは終わったことにして笑った日を無かった
// ことにできる誘惑の両方を退け、あの笑いは逃げのまま・
// 続いたことも続いたまま持っていくと選び直す。地の文で
// 逃げと気づきをそのままに e1171 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1087 へ到達する状態が
// serious=0 のみ・e1171 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e1171 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「アランの前で、演技ですよと笑って逃げた。あの逃げが、今日まで続いた」——そう思った直後、俺は続いた方だけを自分の名前にしようとした。ずっと逃げてきた人間なのだと決めてしまえば、明日も逃げる言い訳になる。逆に、今日気づいたのだから逃げは終わったことにすれば、笑った日まで無かったことにできる気がした。'],
  ['悠太', '（ずっと逃げて'],
  ['悠太', 'きた人間だと'],
  ['悠太', '決めれば、明日も'],
  ['悠太', '逃げる言い訳に'],
  ['悠太', 'なる）'],
  ['悠太', '（でも、今日'],
  ['悠太', '気づいたからって'],
  ['悠太', '逃げが終わった'],
  ['悠太', 'ことにはならない）'],
  ['悠太', '（笑った日を'],
  ['悠太', '無かったことにも'],
  ['悠太', 'できない）'],
  ['悠太', '（あの笑いは'],
  ['悠太', '逃げのまま'],
  ['悠太', '続いたことも'],
  ['悠太', '続いたまま'],
  ['悠太', '持っていく）'],
];
const START = 3055;

const br = g.scenes.find(x => x.id === 'e1074');
if (!br || !br.branch || br.branch.flag !== 'serious' || br.branch.min !== 1 ||
    br.branch.then !== 'e1075' || br.branch.else !== 'e1082') {
  throw new Error(`e1074 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e1087');
if (!tail || tail.name !== '悠太' || tail.text !== '続いた）' || tail.jump !== 'e1171') {
  throw new Error(`e1087 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('e1171').slice().sort();
if (predsBefore.join(',') !== 'e1087,e3054') {
  throw new Error(`e1171 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e1956', '呼ぶ資格を過去の言葉の前払いにしない'],
  ['e1171', '（あの日、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['逃げのまま', '終わったこと', '明日の逃げ', 'ずっと逃げ']) {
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
  const hits = { ['e' + START]: new Set(), e1087: new Set(), e1171: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`serious=${f.serious || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isThen = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.e1087.size === 0 || ![...before.hits.e1087].every(s => !isThen(s))) {
  throw new Error(`e1087 states before mismatch: ${[...before.hits.e1087]}`);
}
if (![...before.hits.e1171].some(isThen) || ![...before.hits.e1171].some(s => !isThen(s))) {
  throw new Error(`e1171 states before mismatch: ${[...before.hits.e1171]}`);
}

g.scenes.find(x => x.id === 'e1087').jump = 'e' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: 'アランの前で「演技ですよ」と笑って逃げたことも、あの逃げが今日まで続いたことも、続いたからとずっと逃げてきた人間だと自分の名前を決めて明日の逃げの言い訳にする手にも、今日気づいたからと逃げが終わったことにして笑った日を無かったことにする手にもせず、俺が自分の言葉で「あの逃げが、今日まで続いた」と言えるよう、あの笑いは逃げのまま、続いたことも続いたまま持っていくための手だった。俺はベンチで、ポケットに手を入れた。', jump: 'e1171' });
const after = explore();
const startHits = after.hits['e' + START];
if (startHits.size === 0 || ![...startHits].every(s => !isThen(s))) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e1171].some(isThen) || ![...after.hits.e1171].some(s => !isThen(s))) {
  throw new Error(`e1171 merge mismatch: ${[...after.hits.e1171]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e1171').slice().sort();
const expected = predsBefore.filter(id => id !== 'e1087').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e1171 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${LINES.length + 1} nodes), e1087->e${START}, merge e1171; e1087 states=${[...before.hits.e1087].join(' ')}; ends=${[...after.endsReached].join(',')}`);
