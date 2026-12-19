// W2 質的改善：セレナ編判定ゲート直前（truth回収の両尾 e958／e965
// 「明日の判定を支えます」「今夜の先生は、もう違いますわ」の直後・
// 判定ゲート e235 の直前）に、支えますと言ってもらえたら明日の
// 合格はもう決まっていると読みたい気持ちと「明日、頑張りましょう」
// と言って今夜の言葉を明日の努力の話に流す逃げへのすれ違いと、
// 明日の判定結果を今夜の言葉の予告として先取りしない選び直し
// e1998-e2036 の挿入
// 診断（2026-12-19 21:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランで優奈編判定ゲート d235 が対応済みとなり、次回候補
// として挙がっていた残る判定ゲート直前の薄い場面（セレナ編 e235、
// 美咲編 b213-b217）を照合した。セレナ編 e235（love 判定）は、
// 直前の選び直し e1675 が本音を支える言葉として所有しない軸であり、
// GOOD 側 e1436 が判定を勝ち負けにも賞品にもせず正面で受ける軸で
// あり、NORMAL 側 e1470 が保留を自分の話にせず隣で受ける軸であり、
// e1799 の選び直しが今夜の来訪を明日の答えにしない（大丈夫だと
// 言ってほしい安心）軸であるのに対し、ここでは彼女自身の今夜の
// 言葉「支えます」「違いますわ」を明日の判定結果の予告として
// 先取りするかどうかという結果の帰属の軸が別であることを現行
// テキストで確認して対象にした（「先取り」「予告」「明日の結果」は
// セレナ編に未使用）。現在場面では truth 回収の両尾 e958／e965
// 「明日の判定を支えます」「今夜の先生は、もう違いますわ」から
// 判定ゲート e235 へ直行し、GOOD は e236「満了日、正午。応接間に
// は全員が揃った」、NORMAL は e270「満了日、正午。応接間には全員が
// 揃った」へ跳んでいた。だが現在場面で「支えます」は彼女が自分の
// 言葉で言った今夜の言葉であり、支えますと言ってもらえたなら明日
// の合格はもう決まっていると読んで彼女の「支えます」を明日の結果
// の予告にせず、「明日、頑張りましょう」と言って今夜の言葉を明日
// の努力の話に流して明日の判定を自分の言葉で言う場面を避けもせず、
// 彼女が自分の言葉で明日の判定を言えるよう明日の判定結果を今夜の
// 言葉の予告として先取りしないための手だったと選び直した場面を
// 経ていないため、「支えます」「違いますわ」という彼女自身の今夜の
// 言葉の帰属が薄く、満了日の応接間で彼女が判定を言い出す接続も
// 弱かった。対応：truth 回収の両尾 e958／e965 の直後・判定ゲート
// e235 の直前に同じ夜の続きとして挿入した。悠太は「支えますと
// 言ってもらえたら、明日の合格はもう決まっていると読みたいです。
// でも、それは今夜の言葉を明日の結果の予告として先取りしたいだけ
// かもしれません」と先取りしたい気持ちを口にするが、セレナは
// 「私の支えますを、明日の結果の予告にしないで」と小さく衝突する。
// 悠太は「明日、頑張りましょうと言えば今夜は楽です」と逃げの
// 正体を認め、セレナは「支える日も、違う日も今夜の言葉。でも予告
// にされたら、今夜が明日の結果になるの」と本音を口にする。悠太は
// 「聞くなら、予告にせず今夜の言葉で聞きます。明日は、明日の言葉
// で受けます」と向き合い方を選び直し、セレナは「予告か、今夜の
// 言葉か。どちらも、私の言葉ですわね」と受けて、悠太「はい。今夜
// の言葉で聞きます」と返し、地の文「あの日、認められたいと本音を
// 言ったことも、授業を続けましょうと教師の顔をしたことも、彼女が
// 自分の言葉で『明日の判定を支えます』『今夜の先生は、もう違い
// ますわ』と言える明日の結果の予告にせず、『明日、頑張りましょう』
// と言って今夜の言葉を明日の努力の話に流しもせず、彼女が自分の
// 言葉で明日の判定を言えるよう、明日の判定結果を今夜の言葉の予告
// として先取りしないための手だった。セレナはまっすぐ俺を見た」で
// 判定ゲート e235 へ接続した。二つの回収型が先取りしたい気持ちと
// 明日の努力の話に流す逃げを引っ込めた後の彼女自身の今夜の言葉
// として読めるようになり、GOOD の応接間で彼女が判定を言う場面も
// NORMAL の応接間で言葉が出ない場面も、結果を先取りしない者同士
// の続きとして地続きになった。判定条件・既存セーブ互換は不変、
// 台詞は9字以内、ノードID不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で挿入点の両尾への到達状態で
// truth の両型とも到達可能であることを検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const SCENE = [
  ['e1998', '', '「明日の判定を支えます」「今夜の先生は、もう違いますわ」——セレナはそう言った。支えますと言ってもらえたなら、明日の合格はもう決まっていると読みたくなった。それは、今夜の言葉を明日の結果の予告として先取りすることだ。逆に「明日、頑張りましょう」と言えば、今夜の言葉を明日の努力の話に流してしまう。どちらも、彼女が自分の言葉で明日の判定を言えるためのものではない。', 'e1999'],
  ['e1999', '悠太', '支えますと', 'e2000'],
  ['e2000', '悠太', '言ってもらえたら', 'e2001'],
  ['e2001', '悠太', '明日の合格は', 'e2002'],
  ['e2002', '悠太', 'もう決まっていると', 'e2003'],
  ['e2003', '悠太', '読みたいです', 'e2004'],
  ['e2004', '悠太', 'でも、それは', 'e2005'],
  ['e2005', '悠太', '今夜の言葉を', 'e2006'],
  ['e2006', '悠太', '明日の結果の', 'e2007'],
  ['e2007', '悠太', '予告として', 'e2008'],
  ['e2008', '悠太', '先取りしたいだけ', 'e2009'],
  ['e2009', '悠太', 'かもしれません', 'e2010'],
  ['e2010', 'セレナ', '私の支えますを、', 'e2011'],
  ['e2011', 'セレナ', '明日の結果の', 'e2012'],
  ['e2012', 'セレナ', '予告にしないで', 'e2013'],
  ['e2013', '悠太', '明日、頑張り', 'e2014'],
  ['e2014', '悠太', 'ましょうと言えば', 'e2015'],
  ['e2015', '悠太', '今夜は楽です', 'e2016'],
  ['e2016', 'セレナ', '支える日も、', 'e2017'],
  ['e2017', 'セレナ', '違う日も', 'e2018'],
  ['e2018', 'セレナ', '今夜の言葉', 'e2019'],
  ['e2019', 'セレナ', 'でも予告に', 'e2020'],
  ['e2020', 'セレナ', 'されたら、', 'e2021'],
  ['e2021', 'セレナ', '今夜の言葉が', 'e2022'],
  ['e2022', 'セレナ', '結果になるの', 'e2023'],
  ['e2023', '悠太', '聞くなら、', 'e2024'],
  ['e2024', '悠太', '予告にせず', 'e2025'],
  ['e2025', '悠太', '今夜の言葉で', 'e2026'],
  ['e2026', '悠太', '聞きます', 'e2027'],
  ['e2027', '悠太', '明日は、', 'e2028'],
  ['e2028', '悠太', '明日の言葉で', 'e2029'],
  ['e2029', '悠太', '受けます', 'e2030'],
  ['e2030', 'セレナ', '予告か、', 'e2031'],
  ['e2031', 'セレナ', '今夜の言葉か', 'e2032'],
  ['e2032', 'セレナ', 'どちらも、', 'e2033'],
  ['e2033', 'セレナ', '私の言葉ですわね', 'e2034'],
  ['e2034', '悠太', 'はい。今夜の', 'e2035'],
  ['e2035', '悠太', '言葉で聞きます', 'e2036'],
];

// 判定ゲート：e235 love 4以上で e236、他は e270
const gg = g.scenes.find(x => x.id === 'e235');
if (!gg || JSON.stringify(gg.branch) !== JSON.stringify({ flag: 'love', min: 4, then: 'e236', else: 'e270' })) {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gg && gg.branch)}`);
}
// truth 回収ゲート：e951 truth 1以上で e952、他は e959
const rg = g.scenes.find(x => x.id === 'e951');
if (!rg || JSON.stringify(rg.branch) !== JSON.stringify({ flag: 'truth', min: 1, then: 'e952', else: 'e959' })) {
  throw new Error(`e951 branch mismatch: ${JSON.stringify(rg && rg.branch)}`);
}
const truthSide = g.scenes.find(x => x.id === 'e952');
if (!truthSide || truthSide.name !== 'セレナ' || truthSide.text !== 'あの日、') {
  throw new Error(`e952 mismatch: ${JSON.stringify(truthSide)}`);
}
const truthTail = g.scenes.find(x => x.id === 'e958');
if (!truthTail || truthTail.name !== 'セレナ' || truthTail.text !== '支えます。' || truthTail.jump !== 'e235') {
  throw new Error(`e958 mismatch: ${JSON.stringify(truthTail)}`);
}
const teacherSide = g.scenes.find(x => x.id === 'e959');
if (!teacherSide || teacherSide.name !== 'セレナ' || teacherSide.text !== 'あの日、') {
  throw new Error(`e959 mismatch: ${JSON.stringify(teacherSide)}`);
}
const teacherTail = g.scenes.find(x => x.id === 'e965');
if (!teacherTail || teacherTail.name !== 'セレナ' || teacherTail.text !== '違いますわ。' || teacherTail.jump !== 'e235') {
  throw new Error(`e965 mismatch: ${JSON.stringify(teacherTail)}`);
}
const a0 = g.scenes.find(x => x.id === 'e1675');
if (!a0 || a0.jump !== 'e951' || !(a0.text || '').includes('本音を支える言葉として所有しないための手だった')) {
  throw new Error(`e1675 mismatch: ${JSON.stringify(a0)}`);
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
if (predsOf('e235').sort().join(',') !== 'e958,e965') {
  throw new Error(`e235 predecessors mismatch: ${JSON.stringify(predsOf('e235'))}`);
}
// 新規ID帯：e1997 がセレナ編末尾、e1998 以降は未使用
const last = g.scenes.find(x => x.id === 'e1997');
if (!last) throw new Error('e1997 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= 1998) throw new Error(`unexpected id >= e1998: ${n.id}`);
}
// 前提：回収二型、既存の選び直し軸
const checks = [
  ['e957', '明日の判定を'],
  ['e964', '先生は、もう'],
  ['e1675', '本音を支える言葉として所有しないための手だった'],
  ['e1436', '判定を勝ち負けにも賞品にもせず'],
  ['e1470', '彼女の保留を自分の話にせず言い訳にもせず'],
  ['e1831', '今夜を明日の答えにすれば'],
  ['e236', '審査の結果を言います'],
  ['e270', '本音を何度も飲み込んだ一年だった'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (id === 'e1831') {
    if (!n || !(n.text || '').includes('明日の')) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
  } else if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：love の設定箇所は選択肢 e50／e115／e146／e173／e204／e226 のみ
let loveSetters = 0;
const setterNodes = new Set();
for (const n of g.scenes) {
  if (n.set && ('love' in n.set)) throw new Error(`unexpected node setter: ${n.id}`);
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'love' in c.set) {
      loveSetters++;
      setterNodes.add(n.id);
    }
  }
}
if (loveSetters !== 6 || [...setterNodes].sort().join(',') !== 'e115,e146,e173,e204,e226,e50') {
  throw new Error(`love setters mismatch: count=${loveSetters} nodes=${[...setterNodes]}`);
}
// 前提：現行テキストに新規フレーズは 0 件（「言ってもらえたら」
// 「でも、それは」「かもしれません」「されたら、」「聞くなら、」
// 「どちらも、」「聞きます」「受けます」「ましょうと言えば」は既存
// 選び直し・回収にある汎用断片のため対象外）
for (const ph of ['先取り', '予告', '明日の結果', '支えますと', '明日の合格は', 'もう決まっていると', '読みたいです', '今夜の言葉を', '明日の結果の', '予告として', '先取りしたいだけ', '私の支えますを、', '予告にしないで', '明日、頑張り', '今夜は楽です', '支える日も、', '違う日も', '今夜の言葉', 'でも予告に', '今夜の言葉が', '結果になるの', '予告にせず', '今夜の言葉で', '明日の言葉で', '予告か、', '今夜の言葉か', '私の言葉ですわね', 'はい。今夜の', '言葉で聞きます', '明日の結果の予告として先取り', '明日の努力の話に流し', '明日の判定結果を今夜の言葉の予告として先取りしないための手だった', '明日の結果の予告にせず']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点の両尾への到達
// 状態で truth の両型とも到達可能であること
const byId = {};
g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
function nxts(n, flags) {
  if (n.end) return [];
  if (n.choice) return n.choice.map(c => [c.jump, { ...flags, ...(c.set || {}) }]);
  if (n.branch) return [[(flags[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, flags]];
  if (n.jump) return [[n.jump, flags]];
  const i = byId[n.id].i;
  return g.scenes[i + 1] ? [[g.scenes[i + 1].id, flags]] : [];
}
const seen = new Set();
const q = [[g.scenes[0].id, {}]];
let hits = 0;
const combos = new Set();
const endsReached = new Set();
while (q.length) {
  const [id, f] = q.shift();
  const key = id + '|' + JSON.stringify(f);
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'e958' || id === 'e965') {
    hits++;
    combos.add(`${id}:truth${f.truth || 0}:love${f.love || 0}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  if (entry.n.end) endsReached.add(id);
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
}
if (!hits) throw new Error('anchors e958/e965 unreachable');
const hasTruth = [...combos].some(c => c.startsWith('e958:'));
const hasTeacher = [...combos].some(c => c.startsWith('e965:'));
if (!hasTruth || !hasTeacher) throw new Error(`truth combos mismatch: ${[...combos]}`);
if ([...endsReached].sort().join(',') !== 'e455,e560') throw new Error(`ends mismatch: ${[...endsReached]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e958').jump = 'e1998';
g.scenes.find(x => x.id === 'e965').jump = 'e1998';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'e2036', name: '', text: 'あの日、認められたいと本音を言ったことも、授業を続けましょうと教師の顔をしたことも、彼女が自分の言葉で「明日の判定を支えます」「今夜の先生は、もう違いますわ」と言える明日の結果の予告にせず、「明日、頑張りましょう」と言って今夜の言葉を明日の努力の話に流しもせず、彼女が自分の言葉で明日の判定を言えるよう、明日の判定結果を今夜の言葉の予告として先取りしないための手だった。セレナはまっすぐ俺を見た。', jump: 'e235' });

fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n');
console.log(`inserted e1998-e2036 (${SCENE.length + 1} nodes), anchor hits=${hits}, combos=${[...combos].sort().join(' ')}`);
