// W2 質的改善：桜編 doubt回収直前（a589「きてくれたから」→
// doubt回収 a856 の直前）に、駅の嘘を聞いたこと／聞かずに
// 待ったことを「だから今、話せてるの」ことの手柄にしたい
// 気持ちと、「背負ってたんだな」の労いで今夜を閉じる逃げへの
// すれ違いと、聞く／待つの選び直し a1586-a1620 を挿入する
// 診断（2026-12-18 02:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち）と W2（質的改善の継続）のみ。U 項目は
// すべて完了済みのため W2 を選んだ。全作品の回収分岐を再照合
// した。前ラン候補のうち、桜編 a871（press）は doubt 回収の
// 直後で a1252 の選び直しが続き、桜編 a916（todo）は合流直後に
// trust の選び直し a1306 が続き、美咲編 b1588（s1）は合流直後の
// b2143 が「言えるんだ。」への受け取りを兼ね、セレナ編 e936
// （serious）は合流直後に e1377 の選び直しが続き、凛編 c1321
// （join）は合流直後に c1531 の選び直しが続くため、次に薄かった
// 桜編の中盤回収列の先頭 doubt 回収 a856 を対象にした。saw 回収
// a886 の告白 a188「悠太。……そろそろ、話すね。駅の日のこと」
// から写真の提示、駅で待っていたことの告白を経て、悠太は
// 「……重い役目を、背負ってたんだな」（a195-a464）と労い、
// さくらは「うん。でも、もう一人じゃない。悠太が、帰って
// きてくれたから」（a196-a589）と言って doubt 回収 a856 へ
// 直行していた。回収は型により「あの時、嘘を聞いてくれたね。
// 逃げずに、向き合ってくれた。だから今、こうして話せてるの」
// （a857-a863、doubt=1）／「あの時、聞かずに待ってくれたね。
// 何も言わず、隣にいてくれた。だから今、こうして話せてるの」
// （a864-a870、doubt=0）であり、合流直後に press 回収 a871 へ
// 進む。だが現在場面で悠太は駅の嘘のことを自分の言葉で答えて
// おらず、嘘を聞いたことも聞かずに待ったことも「だから今、
// 話せてるの」ことの証拠にせず「背負ってたんだな」の労いで
// 今夜を閉じもせず彼女が自分の言葉で「だから今、話せてるの」
// と言えるよう話せてることを聞いたことの成果にしないための
// 手だったと選び直した場面を経ていないため、「だから今、
// 話せてるの」という彼女自身の言葉の帰属が薄かった。saw 回収
// 直前の選び直し（a1551-a1585、あの雨の夜の声をかける／待つを
// 「だから、話せる」の理由にしない軸）と press 回収の後の
// 選び直し（a1252 以降、缶を開ける／渡す軸）とは別に、ここでは
// 駅の嘘を受け取る側が聞いたことの手柄の請求にも労いの締めにも
// 逃げない姿勢そのものを軸にした。
// 対応：a589 の直後・doubt 回収 a856 の直前に同じ店内の続き
// として挿入した。悠太は「聞いたから、話せてるんだと言いたい
// です。でも、それは話せてるを俺の手柄にしたいだけかもしれ
// ません」と手柄にしたい気持ちを口にするが、さくらは「私の
// 話せてるを、聞いた手柄にしないで」と小さく衝突する。悠太は
// 「背負ってたんだなと言えば今夜は閉じます」と逃げの正体を
// 認め、さくらは「聞いたのも、聞かずに待ったのもあの時なの。
// でも手柄にされたら話せてるがあなたの成果になるの」と本音を
// 口にする。悠太は「聞くときは、聞いたからだと言わずに聞きます。
// 待つときも、待ったからだと言わずに待ちます」と向き合い方を
// 選び直し、さくらは「聞いた声も、待った時間も。どちらも、
// あの時だね」と受けて、地の文「駅の嘘を聞いたことも、聞かずに
// 待ったことも、彼女が自分の言葉で「だから今、話せてるの」と
// 言える証拠にせず、「背負ってたんだな」の労いで今夜を閉じも
// せず、彼女が自分の言葉で「だから今、話せてるの」と言える
// よう、話せてることを聞いたことの成果にしないための手だった。
// さくらは写真を置き、まっすぐ俺を見た」で doubt 回収 a856 へ
// 接続した。二つの回収型が手柄にしたい気持ちと労いで閉じる
// 逃げを引っ込めた後の彼女自身の言葉として読めるようになり、
// 合流後の press 回収も聞いたことの成果の披露ではなく話せてる
// ことを聞いたことの成果にしない者同士の前で続く言葉として
// 地続きになった。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で挿入点 a589 への全到達
// 状態が判定ゲート a931 通過前（a932／a937 とも未通過）のみで
// あり、doubt が 0／1 の両型とも到達可能であることを検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a1586', '', 'さくらは、写真を置いたまま、こちらを見ていた。あの時、駅の嘘を聞いたことも、聞かずに待ったことも、俺はまだ自分の言葉で答えていない。聞いたからだと言えば、彼女の話せてるは俺の向き合い方の手柄になってしまう。', 'a1587'],
  ['a1587', '悠太', '聞いたから、', 'a1588'],
  ['a1588', '悠太', '話せてるんだと', 'a1589'],
  ['a1589', '悠太', '言いたいです', 'a1590'],
  ['a1590', '悠太', 'でも、それは', 'a1591'],
  ['a1591', '悠太', '話せてるを俺の', 'a1592'],
  ['a1592', '悠太', '手柄にしたい', 'a1593'],
  ['a1593', '悠太', 'だけかも', 'a1594'],
  ['a1594', '悠太', 'しれません', 'a1595'],
  ['a1595', 'さくら', '私の話せてるを、', 'a1596'],
  ['a1596', 'さくら', '聞いた', 'a1597'],
  ['a1597', 'さくら', '手柄にしないで', 'a1598'],
  ['a1598', '悠太', '背負ってたんだな', 'a1599'],
  ['a1599', '悠太', 'と言えば今夜は', 'a1600'],
  ['a1600', '悠太', '閉じます', 'a1601'],
  ['a1601', 'さくら', '聞いたのも、', 'a1602'],
  ['a1602', 'さくら', '聞かずに待ったのも', 'a1603'],
  ['a1603', 'さくら', 'あの時なの', 'a1604'],
  ['a1604', 'さくら', 'でも手柄に', 'a1605'],
  ['a1605', 'さくら', 'されたら話せてるが', 'a1606'],
  ['a1606', 'さくら', 'あなたの', 'a1607'],
  ['a1607', 'さくら', '成果になるの', 'a1608'],
  ['a1608', '悠太', '聞くときは、', 'a1609'],
  ['a1609', '悠太', '聞いたからだと', 'a1610'],
  ['a1610', '悠太', '言わずに聞きます', 'a1611'],
  ['a1611', '悠太', '待つときも、', 'a1612'],
  ['a1612', '悠太', '待ったからだと', 'a1613'],
  ['a1613', '悠太', '言わずに待ちます', 'a1614'],
  ['a1614', 'さくら', '聞いた声も、', 'a1615'],
  ['a1615', 'さくら', '待った時間も', 'a1616'],
  ['a1616', 'さくら', 'どちらも、', 'a1617'],
  ['a1617', 'さくら', 'あの時だね', 'a1618'],
  ['a1618', '悠太', 'はい。', 'a1619'],
  ['a1619', '悠太', 'このまま聞きます', 'a1620'],
  ['a1620', '', '駅の嘘を聞いたことも、聞かずに待ったことも、彼女が自分の言葉で「だから今、話せてるの」と言える証拠にせず、「背負ってたんだな」の労いで今夜を閉じもせず、彼女が自分の言葉で「だから今、話せてるの」と言えるよう、話せてることを聞いたことの成果にしないための手だった。さくらは写真を置き、まっすぐ俺を見た。', 'a856'],
];

// doubt 回収ゲート：a856 doubt 1以上で a857、他は a864、二型とも a871 へ合流
const hg = g.scenes.find(x => x.id === 'a856');
if (!hg || JSON.stringify(hg.branch) !== JSON.stringify({ flag: 'doubt', min: 1, then: 'a857', else: 'a864' })) {
  throw new Error(`a856 branch mismatch: ${JSON.stringify(hg && hg.branch)}`);
}
for (const tail of ['a863', 'a870']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'a871') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 判定ゲート：a931 trust 2以上で a932（GOOD）、他は a937（NORMAL）
const gate = g.scenes.find(x => x.id === 'a931');
if (!gate || JSON.stringify(gate.branch) !== JSON.stringify({ flag: 'trust', min: 2, then: 'a932', else: 'a937' })) {
  throw new Error(`a931 branch mismatch: ${JSON.stringify(gate && gate.branch)}`);
}
// 挿入点：a589（さくら「きてくれたから」→a856）、a856 の前任はこの1件のみ
const a589 = g.scenes.find(x => x.id === 'a589');
if (!a589 || a589.jump !== 'a856' || a589.choice || a589.branch || a589.end ||
    a589.name !== 'さくら' || a589.text !== 'きてくれたから') {
  throw new Error(`a589 mismatch: ${JSON.stringify(a589)}`);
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
if (predsOf('a856').sort().join(',') !== 'a589') {
  throw new Error(`a856 predecessors mismatch: ${JSON.stringify(predsOf('a856'))}`);
}
// 前提：告白と労い、回収二型、合流後の press 回収、既存の選び直し軸
const checks = [
  ['a188', '悠太。……'], ['a195', '……重い役目を、'], ['a464', '背負ってたんだな'],
  ['a196', 'うん。でも、'], ['a515', 'もう一人じゃない。'], ['a356', '悠太が、帰って'],
  ['a857', 'あの時、嘘を'], ['a858', '聞いてくれたね'], ['a860', '向き合ってくれた'],
  ['a863', '話せてるの'], ['a864', 'あの時、聞かずに'], ['a865', '待ってくれたね'],
  ['a867', '隣にいてくれた'], ['a870', '話せてるの'],
  ['a1585', '話せることをあの夜の成果にしないための手だった'],
  ['a1253', '開けたい、です'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：doubt の設定箇所は a49 のみで聞く=1／聞かず様子を見る=0
const a49 = g.scenes.find(x => x.id === 'a49');
if (!a49 || !a49.choice || a49.choice[0].set.doubt !== 1 || a49.choice[1].set.doubt !== 0) {
  throw new Error(`a49 set mismatch: ${JSON.stringify(a49 && a49.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'doubt' in c.set && n.id !== 'a49') throw new Error(`unexpected doubt setter: ${n.id}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['聞いたから、', '話せてるんだと', '話せてるを俺の', '私の話せてるを、', 'と言えば今夜は', '聞いたのも、', '聞かずに待ったのも', 'されたら話せてるが', '聞くときは、', '聞いたからだと', '言わずに聞きます', '待ったからだと', '言わずに待ちます', '聞いた声も、', '待った時間も', 'このまま聞きます', '写真を置いたまま', '俺の向き合い方の手柄になってしまう', '労いで今夜を閉じもせず', '話せてることを聞いたことの成果にしないための手だった', 'さくらは写真を置き']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 a589 への全到達
// 状態が判定ゲート通過前（a932／a937 とも未通過）のみであり、
// doubt が 0／1 の両型とも到達可能であること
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
const q = [[g.scenes[0].id, {}, false, false]];
let hits = 0;
const doubtSeen = new Set();
while (q.length) {
  const [id, f, goodPassed, normalPassed] = q.shift();
  const gp = goodPassed || id === 'a932';
  const np = normalPassed || id === 'a937';
  const key = id + '|' + JSON.stringify(f) + '|' + gp + '|' + np;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'a589') {
    hits++;
    doubtSeen.add((f.doubt || 0) >= 1 ? '1' : '0');
    if (gp || np) throw new Error(`a589 reached after judgment gate: gp=${gp} np=${np} ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, gp, np]);
}
if (!hits) throw new Error('anchor unreachable');
if (!doubtSeen.has('0') || !doubtSeen.has('1')) throw new Error(`doubt variants unreachable at anchor: ${[...doubtSeen]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a589').jump = 'a1586';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: a589 -> a1586..a1620 -> a856 (${SCENE.length} new nodes, anchor hits ${hits}, doubt ${[...doubtSeen].sort().join('/')})`);
