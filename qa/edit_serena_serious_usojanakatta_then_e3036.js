// W2 質的改善：セレナ編 e1074 serious then 経路の内心
// 「アランの前で、本気ですと言えた。あの言葉は、嘘じゃ
// なかった。なのに最後は、言えなかった」への履行欠落
// 解消。言えなかったことがあの言葉を嘘だったことに
// 書き換えるのでも、嘘じゃなかったことが最後に言った
// ことにするのでもなく、あの日の言葉はあの日のまま・
// 最後の沈黙は最後のまま持っていく選び直し e3036 以降を
// この経路だけに挿入し、共通場面 e1171 へ接続。
// 診断（2026-12-29 08:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン候補のセレナ編 e1074 serious then 経路
// e1075-e1081 は内心独白7ノードのみで共通場面 e1171 へ
// 直行していた。分岐直前の e1920-e1956 は言えた日・逃げた
// 日を呼ぶ資格の前払いや運命の言い訳にしない軸、元の選択
// 場面 e2263-e2278 は宣言を拍手の判定やアランへの勝ちに
// しない軸、GOOD側 e936 serious then の e2795 以降はあの日
// の本気を今夜の代わりにせず聞かせてを催促にもしない軸、
// e1119 serious then の e2610 以降はあの日の顔を型にしない
// 軸であるのに対し、ここでは本物にならなかった最後の場面
// ——言えなかったことがあの日の言葉を嘘だったことに
// 書き換えるのでも、嘘じゃなかったことが最後に言った
// ことにするのでもない——という言葉と沈黙の帰属の軸が
// 別であることを現行テキストで確認した（新規フレーズ
// 「嘘だったこと」「あの日のまま」「最後の沈黙」
// 「言ったことにも」はセレナ編に未使用）。
// 対応：e1081 の jump を e1171 から新規場面へ付け替え、この
// 経路だけに挿入した（e1074 の branch 自体は不変。else 経路
// は e1087 から従来どおり e1171 へ合流）。一人でベンチに
// いる場面のため内心独白のみで構成し、言えなかったなら
// あの言葉も嘘だったことにすれば今日は閉じられるという
// 誘惑から、あの日言えた言葉まで嘘にはできず、嘘じゃ
// なかったからって最後に言ったことにもならないと認め、
// あの日の言葉はあの日のまま・最後の沈黙は最後のまま
// 持っていくと選び直す。地の文で言葉と沈黙をそのままに
// e1171 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1081 へ到達する状態が
// serious>=1 のみ・e1171 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e1171 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「アランの前で、本気ですと言えた。あの言葉は、嘘じゃなかった。なのに最後は、言えなかった」——そう思った直後、俺は言えなかった方だけを数えようとした。言えなかったなら、あの日も嘘だったことにすれば、今日は閉じられる気がした。'],
  ['悠太', '（言えなかったなら'],
  ['悠太', 'あの言葉も'],
  ['悠太', '嘘だったことに'],
  ['悠太', 'すれば、今日は'],
  ['悠太', '閉じられる）'],
  ['悠太', '（でも、あの日'],
  ['悠太', '言えた言葉まで'],
  ['悠太', '嘘にはできない）'],
  ['悠太', '（嘘じゃなかった'],
  ['悠太', 'からって、最後に'],
  ['悠太', '言ったことにも'],
  ['悠太', 'ならない）'],
  ['悠太', '（あの日の言葉は'],
  ['悠太', 'あの日のまま'],
  ['悠太', '最後の沈黙は'],
  ['悠太', '最後のまま'],
  ['悠太', '持っていく）'],
];
const START = 3036;

const br = g.scenes.find(x => x.id === 'e1074');
if (!br || !br.branch || br.branch.flag !== 'serious' || br.branch.min !== 1 ||
    br.branch.then !== 'e1075' || br.branch.else !== 'e1082') {
  throw new Error(`e1074 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e1081');
if (!tail || tail.name !== '悠太' || tail.text !== '言えなかった）' || tail.jump !== 'e1171') {
  throw new Error(`e1081 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'e1081,e1087') {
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
for (const ph of ['嘘だったこと', 'あの日のまま', '最後の沈黙', '言ったことにも']) {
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
  const hits = { ['e' + START]: new Set(), e1081: new Set(), e1171: new Set() };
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
if (before.hits.e1081.size === 0 || ![...before.hits.e1081].every(isThen)) {
  throw new Error(`e1081 states before mismatch: ${[...before.hits.e1081]}`);
}
if (![...before.hits.e1171].some(isThen) || ![...before.hits.e1171].some(s => !isThen(s))) {
  throw new Error(`e1171 states before mismatch: ${[...before.hits.e1171]}`);
}

g.scenes.find(x => x.id === 'e1081').jump = 'e' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: 'アランの前で「本気です」と言えたことも、あの言葉が嘘じゃなかったことも、最後は言えなかったことも、言えなかったからとあの日の言葉を嘘だったことに書き換えて今日を閉じる手にも、嘘じゃなかったからと最後に言ったことにする手にもせず、俺が自分の言葉で「あの言葉は、嘘じゃなかった。なのに最後は、言えなかった」と言えるよう、あの日の言葉はあの日のまま、最後の沈黙は最後のまま持っていくための手だった。俺はベンチで、ポケットに手を入れた。', jump: 'e1171' });
const after = explore();
const startHits = after.hits['e' + START];
if (startHits.size === 0 || ![...startHits].every(isThen)) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e1171].some(isThen) || ![...after.hits.e1171].some(s => !isThen(s))) {
  throw new Error(`e1171 merge mismatch: ${[...after.hits.e1171]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e1171').slice().sort();
const expected = predsBefore.filter(id => id !== 'e1081').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e1171 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${LINES.length + 1} nodes), e1081->e${START}, merge e1171; e1081 states=${[...before.hits.e1081].join(' ')}; ends=${[...after.endsReached].join(',')}`);
