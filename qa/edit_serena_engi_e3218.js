// W2 質的改善：セレナ編 e158 区間（長地の文なし37ノード）の履行欠落解消。
// 遺言の条件を明かす場面でセレナは「全部、わざとですわ」「猫の足も、
// 喉から足も、全部演技ですわ」と言い、グレゴリーの「法律用語で
// お願いしたいところです」の後に e171 の地の文へ直行していた。
// そのままでは全部演技だったことは全部が嘘だったことになり、
// 本当の顔を探すことは彼女に証明させることになってしまう。
// どちらにもせず、演技は演技のまま、笑った顔は笑った顔のまま
// 受け取る選び直し e3218 以降を e657 の直後に挿入し、e171 へ接続する。
// 直後の e171 で過去の授業が色を変える前に、演技の受け取り方を
// 彼女の側に戻しておく伏線になる。
// 診断（2027-01-01 22:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、末尾・直前が挿入済み選び直しの
// 処理済み区間（桜編 a66・a85・a148・a14・a162、美咲編 b218・b173・
// b148・b79・b08、凛編 c33・c175・c185・c105、優奈編 d71・d182・d143・
// d87・d03、セレナ編 e77・e09、桜編 a32 等）を除いた最長37ノードの
// セレナ編 e158 区間を対象にした。区間直前の e157 はグレゴリー再訪の
// 地の文、区間直後の e171 以降は過去の授業が色を変える地の文と
// 「怒っておりますの」への選び直しであるのに対し、ここでは
// 「全部演技ですわ」の受け取り方——全部が嘘だったことにするのか、
// 本当の顔を証明させるのか——という軸が別であることを確認した
// （新規フレーズ「全部が嘘」「笑った顔」「どれが本当」「嫌いじゃ」は
// セレナ編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e657 到達状態と e171 到達状態が
// 同集合であること、変更後に新規場面到達状態が e657 と同集合で
// e171 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「全部演技ですわ」——セレナさんは言った。全部が嘘だったと決めれば、授業の日々は消えてしまう。どれが本当かと探せば、彼女に本当の顔を証明させることになる。どちらでもない受け取り方が要る。俺は言った。'],
  ['悠太', '全部、演技'],
  ['悠太', 'でしたか'],
  ['セレナ', 'ええ、全部'],
  ['セレナ', 'ですわ'],
  ['悠太', 'どれが本当か'],
  ['悠太', '聞きたいです'],
  ['セレナ', '聞きますの？'],
  ['悠太', '……聞きません'],
  ['悠太', '演技は演技で'],
  ['悠太', '受けます。でも'],
  ['悠太', '笑った顔まで'],
  ['悠太', '嘘にはしません'],
  ['セレナ', '……あら'],
  ['セレナ', '先生は、ずるい'],
  ['セレナ', 'ですわね'],
  ['悠太', 'ずるいですか'],
  ['セレナ', 'ええ。でも、'],
  ['セレナ', '嫌いじゃ'],
  ['セレナ', 'ありませんわ'],
];
const START = 3218;

const anchor = g.scenes.find(x => x.id === 'e657');
if (!anchor || anchor.name !== 'グレゴリー' || anchor.text !== 'ところです。' || anchor.jump !== 'e171') {
  throw new Error(`e657 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['e163', '全部、わざと'],
  ['e164', '猫の足も、'],
  ['e171', '笑いが起きた'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
for (const ph of ['全部が嘘', '笑った顔', 'どれが本当', '嫌いじゃ']) {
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
  const hits = { ['e' + START]: new Set(), e657: new Set(), e171: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(JSON.stringify(f));
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
const sameSet = (a, b) => a.size === b.size && [...a].every(x => b.has(x));
if (before.hits.e657.size === 0 || !sameSet(before.hits.e657, before.hits.e171)) {
  throw new Error(`e657/e171 states before mismatch: ${[...before.hits.e657]} vs ${[...before.hits.e171]}`);
}

anchor.jump = 'e' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '全部演技だったことを、全部が嘘だったことにも、本当の顔を証明しなければならないことにもせず、演技は演技のまま、笑った顔は笑った顔のまま受け取る言い直しだった。セレナさんは、口元を緩めた。', jump: 'e171' });
const after = explore();
if (!sameSet(after.hits['e' + START], before.hits.e657)) {
  throw new Error(`e${START} states mismatch: ${[...after.hits['e' + START]]}`);
}
if (!sameSet(after.hits.e171, before.hits.e171)) {
  throw new Error(`e171 merge mismatch: ${[...after.hits.e171]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${LINES.length + 1} nodes), e657->e${START}, merge e171; states=${before.hits.e657.size}; ends=${ends.join(',')}`);
