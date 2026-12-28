// W2 質的改善：セレナ編 e951 truth else 経路の回収台詞
// 「あの日、授業を続けましょうと教師の顔をなさいました。
// でも今夜の先生は、もう違いますわ」への履行欠落解消。
// もう違うと言われたことを、明日も違っていなければなら
// ない証明の型にも、教師の顔に戻る日を「もう違う」の
// 否定・後戻りにもせず、違う日も顔に戻る日も彼女の言葉の
// まま受け取る選び直し e2896 以降をこの経路だけに挿入し、
// 共通場面 e1998 へ接続。
// 診断（2026-12-29 01:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン候補のセレナ編 e951 truth else 経路
// e959-e965 は回収台詞7ノードのみで共通場面 e1998 へ直行
// していた。分岐直前の e1641-e1675 は支えるを本音の手柄・
// 根拠にせず所有しない軸、共通場面 e1998 以降は支えますを
// 明日の合格の予告として先取りしない軸、元の選択場面
// e2314-e2332 は教師の顔の後ろに隠れず謝罪を隣で聞く軸、
// then 経路 e2862-e2895 は支えますを明日も支え続ける務めに
// しない軸であるのに対し、ここでは「今夜の先生は、もう
// 違いますわ」の扱い——もう違うと言われたことが明日も
// 違っていなければならない証明になるのでも、教師の顔に
// 戻る日が後戻りになるのでもない——という軸が別である
// ことを現行テキストで確認した（新規フレーズ「違って
// なきゃ」「違っていなきゃ」「後戻り」「顔に戻る」はセレナ編
// に未使用）。
// 対応：e965 の jump を e1998 から新規場面へ付け替え、この
// 経路だけに挿入した（e951 の branch 自体は不変。then 経路
// は e2895 から従来どおり e1998 へ合流）。新規場面では悠太が
// 「今夜はもう違うと言ってくれて」と受け取り、セレナが
// 「明日も、違ってなきゃいけないの？」と小さく衝突する。
// 悠太は違うと言われたなら明日も違っていなきゃと思い、
// 教師の顔に戻る日は後戻りなのだと受けていたと認め、
// セレナの「違うのは、私の言葉ですわ」「顔に戻る日も、
// 私の言葉ですわ」へ「違う日も、顔に戻る日も、証明に
// しません」「明日は、明日の言葉で受けます」と選び直し、
// セレナは「じゃあ、今夜の先生を見てください」「今夜の
// 先生は、もう違いますわ」と受ける（e1998 の「今夜の
// 先生は、もう違いますわ」とも接続）。地の文でもう違う
// ことを証明の型にも顔に戻る日を後戻りにもせず e1998 へ
// 接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e965 へ到達する状態が
// truth<1 のみ・e1998 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e1998 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「あの日、授業を続けましょうと教師の顔をなさいました。でも今夜の先生は、もう違いますわ」——セレナはそう言った。もう違うと言われたことが、今夜の前に立っていた。'],
  ['悠太', '今夜はもう'], ['悠太', '違うと'],
  ['悠太', '言ってくれて'],
  ['セレナ', '明日も、違って', 'sad'], ['セレナ', 'なきゃいけないの？', 'sad'],
  ['悠太', '違うと言われた'], ['悠太', 'なら、明日も'],
  ['悠太', '違っていなきゃと'], ['悠太', '思っていました'],
  ['悠太', '教師の顔に'], ['悠太', '戻る日は、'],
  ['悠太', '後戻りなのだと'],
  ['セレナ', '違うのは、', 'sad'], ['セレナ', '私の言葉ですわ', 'sad'],
  ['セレナ', '顔に戻る日も、', 'sad'], ['セレナ', '私の', 'sad'],
  ['セレナ', '言葉ですわ', 'sad'],
  ['悠太', '違う日も、'], ['悠太', '顔に戻る'],
  ['悠太', '日も、証明に'], ['悠太', 'しません'],
  ['悠太', '明日は、明日の'], ['悠太', '言葉で受けます'],
];
const TAIL = [
  ['セレナ', 'じゃあ、今夜の', 'smile'], ['セレナ', '先生を見て', 'smile'],
  ['セレナ', 'ください', 'smile'],
  ['悠太', 'はい。今夜の'], ['悠太', '言葉で'],
  ['悠太', '向き合います'],
  ['セレナ', '今夜の先生は、', 'smile'], ['セレナ', 'もう', 'smile'],
  ['セレナ', '違いますわ。', 'smile'],
];
const START = 2896;

const br = g.scenes.find(x => x.id === 'e951');
if (!br || !br.branch || br.branch.flag !== 'truth' || br.branch.min !== 1 ||
    br.branch.then !== 'e952' || br.branch.else !== 'e959') {
  throw new Error(`e951 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e965');
if (!tail || tail.name !== 'セレナ' || tail.text !== '違いますわ。' || tail.jump !== 'e1998') {
  throw new Error(`e965 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('e1998').slice().sort();
if (predsBefore.join(',') !== 'e2895,e965') {
  throw new Error(`e1998 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e965', '違いますわ'],
  ['e1675', '所有しない'],
  ['e1998', '予告として先取り'],
  ['e2332', '教師の顔の後ろ'],
  ['e2895', '支えます'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['違ってなきゃ', '違っていなきゃ', '後戻り', '顔に戻る']) {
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
  const hits = { ['e' + START]: new Set(), e965: new Set(), e1998: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`truth=${f.truth || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isThen = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.e965.size === 0 || ![...before.hits.e965].every(s => !isThen(s))) {
  throw new Error(`e965 states before mismatch: ${[...before.hits.e965]}`);
}
if (![...before.hits.e1998].some(isThen) || ![...before.hits.e1998].some(s => !isThen(s))) {
  throw new Error(`e1998 states before mismatch: ${[...before.hits.e1998]}`);
}

g.scenes.find(x => x.id === 'e965').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの日、授業を続けましょうと教師の顔をしたことも、彼女が自分の言葉で「今夜の先生は、もう違いますわ」と言えることも、「今夜はもう違うと言ってくれて」と明日も違っていなければならない証明にせず、教師の顔に戻る日を後戻りや「もう違う」の否定として受けもせず、彼女が自分の言葉で「違うのは、私の言葉ですわ」「顔に戻る日も、私の言葉ですわ」と言えるよう、違う日も顔に戻る日も証明にせず、明日は明日の言葉で受けるための手だった。セレナは小さく息を吐き、まっすぐ俺を見た。', jump: 'e1998' });
const after = explore();
const startHits = after.hits['e' + START];
if (startHits.size === 0 || ![...startHits].every(s => !isThen(s))) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e1998].some(isThen) || ![...after.hits.e1998].some(s => !isThen(s))) {
  throw new Error(`e1998 merge mismatch: ${[...after.hits.e1998]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e1998').slice().sort();
const expected = predsBefore.filter(id => id !== 'e965').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e1998 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e965->e${START}, merge e1998; e965 states=${[...before.hits.e965].join(' ')}; ends=${[...after.endsReached].join(',')}`);
