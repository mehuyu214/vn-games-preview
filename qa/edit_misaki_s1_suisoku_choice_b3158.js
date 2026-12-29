// W2 質的改善：美咲編 b35 選択肢「レジを守って、客の相手を
// する」（s1=0）経路の履行欠落解消。相沢さんの「雨の日だけ、
// です」「事情が、あって」と美咲さんの五年の雨の日出勤を
// 頭の中で繋げた推測を、二人が話す前に俺の中で答えにも、
// 相沢さんへ聞き出す理由にもせず、繋げるのは二人が話して
// からだと選び直す場面 b3158 以降をこの経路だけに挿入し、
// 共通場面 b48 へ接続。
// 診断（2026-12-29 15:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。全5作品の分岐経路を合流点までの長さで再走査した
// 結果、合流する分岐経路はすべて既に選び直し場面（長地の文
// を含む）を持っていたため、選択肢直後の経路まで走査範囲を
// 広げた。長地の文を持たない選択肢経路の最薄は美咲編 b35
// choice1（s1=0）36ノードで、回収にあたる現在場面の受け取り
// が無く、悠太の内心「出来すぎてる）」から共通場面 b48 へ
// 直行していた（choice0 経路は b2431-b2462 で対応済み）。
// choice0 経路 b2431 以降は見たことを聞き出さず見なかった
// ことにもしない軸、合流直後の b48 以降は傘の来歴とお礼の
// 場面であるのに対し、ここでは聞いた断片——雨の日だけ、
// 五年、事情——を繋げた推測を答えにしないという軸が別で
// あることを現行テキストで確認した（新規フレーズ「推測」
// 「繋げ」「聞きかけて」「先回り」「決めつけ」「物語にし」
// 「やめます」は美咲編に未使用であることを機械確認）。
// 対応：b856 の jump を b48 から新規場面へ付け替え、この
// 経路だけに挿入した（b35 の選択肢自体は不変。choice0 経路
// は b2462 から従来どおり b48 へ合流）。相沢さんへ「美咲さん
// とは」と聞きかけてやめ、藤井さんの「聞きかけて、やめるの
// かい」へ「推測を、答えにしたくないんです」と認め、相沢
// さんの「繋げたく、なりますね」へ「繋げるのは、二人が話し
// てからです」と選び直す。地の文で推測を答えにも聞き出す
// 理由にもせず b48 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b856 へ到達する状態が
// s1=0 のみ・b48 へ到達する状態が両経路であること、変更後
// に新規場面へ到達する状態が同条件のみ・b48 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「雨の日だけ来る客。雨の日だけ出勤する先輩。……偶然か？　いや、出来すぎてる」——俺はそう思った。相沢さんはカウンターの向こうで、雨の音を聞いていた。聞けば、答えは近づく気がした。'],
  ['悠太', '相沢さん、'],
  ['悠太', '美咲さんとは'],
  ['相沢', '……はい'],
  ['悠太', 'いえ、やめます'],
  ['藤井', '聞きかけて、'],
  ['藤井', 'やめるのかい'],
  ['悠太', '推測を、答えに'],
  ['悠太', 'したくないんです'],
  ['相沢', '推測、ですか'],
  ['悠太', '雨の日だけ、とか'],
  ['悠太', '五年、とか'],
  ['相沢', '繋げたく、'],
  ['相沢', 'なりますね'],
  ['悠太', '繋げるのは、'],
  ['悠太', '二人が話して'],
  ['悠太', 'からです'],
  ['相沢', '……ありがとう'],
  ['相沢', 'ございます'],
  ['藤井', '先回りしない、'],
  ['藤井', 'か'],
  ['悠太', '決めつけた物語に'],
  ['悠太', 'しません'],
];
const START = 3158;

const ch = g.scenes.find(x => x.id === 'b35');
if (!ch || !ch.choice || ch.choice.length !== 2 ||
    ch.choice[0].jump !== 'b36' || ch.choice[0].set.s1 !== 1 ||
    ch.choice[1].jump !== 'b42' || ch.choice[1].set.s1 !== 0) {
  throw new Error(`b35 choice mismatch: ${JSON.stringify(ch)}`);
}
const tail = g.scenes.find(x => x.id === 'b856');
if (!tail || tail.name !== '悠太' || tail.text !== '出来すぎてる）' || tail.jump !== 'b48') {
  throw new Error(`b856 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('b48').slice().sort();
if (predsBefore.join(',') !== 'b2462,b856') {
  throw new Error(`b48 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b974', '雨の日だけ、です'],
  ['b48', 'お待たせ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['推測', '繋げ', '聞きかけて', '先回り', '決めつけ', '物語にし', 'やめます']) {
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
  const hits = { ['b' + START]: new Set(), b856: new Set(), b48: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`s1=${f.s1 || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if ([...before.hits.b856].join(',') !== 's1=0') {
  throw new Error(`b856 states before mismatch: ${[...before.hits.b856]}`);
}
if (!before.hits.b48.has('s1=0') || !before.hits.b48.has('s1=1')) {
  throw new Error(`b48 states before mismatch: ${[...before.hits.b48]}`);
}

g.scenes.find(x => x.id === 'b856').jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '相沢さんの「雨の日だけ、です」「事情が、あって」と、美咲さんが雨の日に必ず出勤する五年を頭の中で繋げた推測を、二人が話す前に俺の中で答えにも、相沢さんへ聞き出す理由にも、決めつけた物語にもせず、彼女たちが自分の言葉で話せるよう、繋げるのは二人が話してからであるための手だった。バックヤードのドアが開く音がして、傘を抱えた美咲さんが出てきた。', jump: 'b48' });
const after = explore();
if ([...after.hits['b' + START]].join(',') !== 's1=0') {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!after.hits.b48.has('s1=0') || !after.hits.b48.has('s1=1')) {
  throw new Error(`b48 merge mismatch: ${[...after.hits.b48]}`);
}
const ends = [...after.endsReached].sort();
if (ends.length !== 2) {
  throw new Error(`ends mismatch: ${ends}`);
}
const predsAfter = predsOf('b48').slice().sort();
const expected = predsBefore.filter(id => id !== 'b856').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b48 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b856->b${START}, merge b48; b856 states=${[...before.hits.b856].join(' ')}; ends=${ends.join(',')}`);
