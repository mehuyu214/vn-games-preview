// W2 質的改善：凛編 GOOD open回収直前（c1481→open回収 c1457 の直前）に、
// 隣にいたことを彼女の言葉の成果にしたい気持ちと
// 「帰る場所は同じ」の言葉で話を閉じる逃げへのすれ違いと、
// 立つ／下げるの選び直し c1865-c1901 を挿入する
// 診断（2026-12-17 18:46 ラン、現行テキスト照合）：前ラン候補
// 「セレナ編 e1035（honest-NORMAL）、桜編 a1039（saw）、セレナ編
// e1006（love-GOOD）、凛編 c1457（open-GOOD）、美咲編 b1602（s2）」と
// 全作品の回収分岐を再照合した。セレナ編 e1035 は直前に言い足す軸の
// 選び直し e1534-e1565 が近接し、桜編 a1039 は直前場面 a1103-a1127
// 自体が写真を続けることへの衝突と訂正であり、セレナ編 e1006 は
// 直前の判定の選び直し e1404-e1436（勝ち負け・賞品にしない軸）と
// 軸が近接し、美咲編 b1602 は直後に傘の返し方の選び直し b1915 が
// 続くため、次に薄かった凛編 GOOD の open 回収 c1457 を対象にした。
// 判定ゲート c228-c229（stand 1以上かつ join 1以上）で GOOD に入り、
// 告白の選び直し c1716-c1746（聞く／言う軸）、close 回収 c1440、
// guard 回収 c1422、record 回収直前の選び直し c1747-c1773（残す／
// 消す軸）、record 回収 c1409（「あの記録が、私たちを守ったの」
// c1410-c1415）を経て、凛の独白「最終電車まであと……ううん、もう
// 数えなくていいか、私たちには。発表の日、隣に立ってくれた。
// 一緒に、頭を下げた。あの隣が、今も続くの。」（c263-c1481）の
// 直後に open 回収 c1457 へ直行していた。回収は型により「真壁先生
// には、先に開示した。逃げなかった。今は、あなたにも全部言える
// の。」（c1458-c1462、open=1）／「発表の場で、正面から出した。
// 真実は、隠さなかった。今も、隠さないの。」（c1463-c1467、
// open=0）であり、合流直後に悠太の「帰る場所、同じですもんね。」
// （c264-c880）が続く。だが現在場面で悠太は c1772「はい。証明に
// せず」以降声に出して一言も応じておらず、「あの隣が、今も続く
// の。」への受け取りがない。真壁先生に先に開示することも発表の場
// で正面から出すことも隣にいたことの成果にせず「帰る場所は同じ」
// の言葉で話を閉じもせず彼女が自分の言葉で「全部言えるの」「今も、
// 隠さないの」と言えるよう隣を成果にしないための手だったと選び
// 直した場面を経ていないため、「全部言えるの」「今も、隠さない
// の。」という彼女自身の言葉の帰属が薄かった。告白の選び直し
// （c1716-c1746、彼女の言葉を結果・証明にしない軸）と record
// 回収直前の選び直し（c1747-c1773、あの夜を正しさの証明にしない
// 軸）、NORMAL 側の open 回収直前の選び直し（c1803-c1831、開示
// できたことを俺にも言えるはずだという請求にしない軸）とは別に、
// ここでは隣にいた事実を受け取る側が彼女の言葉の成果の請求にも
// 帰る場所の締めにも逃げない姿勢そのものを軸にした。
// 対応：c1481 の直後・open 回収 c1457 の直前に同じ研究室の続きと
// して挿入した。悠太は「隣にいたから、言えるようになったと
// 思いたくなります。でも、それは隣を成果にしたいだけかも
// しれません」と成果にしたい気持ちを口にするが、凛は「私の言葉
// を、隣の成果にしないで」と小さく衝突する。悠太は「帰る場所は
// 同じ、と言えば済みます。今夜は閉じます」と逃げの正体を認め、
// 凛は「逃げなかったのも、隠さなかったのも私なの。でも成果に
// されたら、全部言えるが隣の点数になるの」と本音を口にする。
// 悠太は「立つときは、成果にしません。下げる ときは、並ぶだけに
// します」と向き合い方を選び直し、凛は「立つか、下げるか。
// どちらも、あの隣ね」と受けて、地の文「真壁先生に先に開示する
// ことも、発表の場で正面から出すことも、隣にいたことの成果に
// せず、「帰る場所は同じ」という言葉でこの話を閉じもせず、彼女が
// 自分の言葉で「全部言えるの」「今も、隠さないの」と言えるよう、
// 隣を成果にしないための手だった。凛は時計を握らず、隣に並んだ」
// で open 回収 c1457 へ接続した。二つの回収型が成果にしたい気持ち
// と帰る場所で閉じる逃げを引っ込めた後の彼女自身の言葉として
// 読めるようになり、合流後の「帰る場所、同じですもんね。」も
// 隣の成果の確認ではなく隣を成果にしない者同士の前で交わされる
// 言葉として地続きになった。
// edit スクリプトのフラグ付き状態探索で挿入点 c1481 への全到達
// 状態が GOOD 判定通過後（c230 通過・c270 未通過）のみであり、
// open が 0／1 の両型とも到達可能であることを検証する。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c1865', '', '「あの隣が、今も続くの。」——隣にいたから言えるようになったと言えば、彼女の言葉は隣の成果になってしまう。だが先に開示することも、正面から出すことも、隣が作ったものではない。全部言えることを隣の点数にすれば、彼女の言葉は、隣に測られるものになってしまう。', 'c1866'],
  ['c1866', '悠太', '隣にいたから、', 'c1867'],
  ['c1867', '悠太', '言えるように', 'c1868'],
  ['c1868', '悠太', 'なったと', 'c1869'],
  ['c1869', '悠太', '思いたくなります', 'c1870'],
  ['c1870', '悠太', 'でも、それは', 'c1871'],
  ['c1871', '悠太', '隣を', 'c1872'],
  ['c1872', '悠太', '成果に', 'c1873'],
  ['c1873', '悠太', 'したいだけかも', 'c1874'],
  ['c1874', '悠太', 'しれません', 'c1875'],
  ['c1875', '凛', '私の言葉を、', 'c1876'],
  ['c1876', '凛', '隣の成果に', 'c1877'],
  ['c1877', '凛', 'しないで', 'c1878'],
  ['c1878', '悠太', '帰る場所は', 'c1879'],
  ['c1879', '悠太', '同じ、と言えば', 'c1880'],
  ['c1880', '悠太', '済みます', 'c1881'],
  ['c1881', '悠太', '今夜は閉じます', 'c1882'],
  ['c1882', '凛', '逃げなかったのも、', 'c1883'],
  ['c1883', '凛', '隠さなかったのも', 'c1884'],
  ['c1884', '凛', '私なの', 'c1885'],
  ['c1885', '凛', 'でも成果に', 'c1886'],
  ['c1886', '凛', 'されたら、', 'c1887'],
  ['c1887', '凛', '全部言えるが', 'c1888'],
  ['c1888', '凛', '隣の点数に', 'c1889'],
  ['c1889', '凛', 'なるの', 'c1890'],
  ['c1890', '悠太', '立つときは、', 'c1891'],
  ['c1891', '悠太', '成果にしません', 'c1892'],
  ['c1892', '悠太', '下げるときは、', 'c1893'],
  ['c1893', '悠太', '並ぶだけに', 'c1894'],
  ['c1894', '悠太', 'します', 'c1895'],
  ['c1895', '凛', '立つか、', 'c1896'],
  ['c1896', '凛', '下げるか', 'c1897'],
  ['c1897', '凛', 'どちらも、', 'c1898'],
  ['c1898', '凛', 'あの隣ね', 'c1899'],
  ['c1899', '悠太', 'はい。並んで', 'c1900'],
  ['c1900', '悠太', '受けます', 'c1901'],
  ['c1901', '', '真壁先生に先に開示することも、発表の場で正面から出すことも、隣にいたことの成果にせず、「帰る場所は同じ」という言葉でこの話を閉じもせず、彼女が自分の言葉で「全部言えるの」「今も、隠さないの」と言えるよう、隣を成果にしないための手だった。凛は時計を握らず、隣に並んだ。', 'c1457'],
];

// 判定ゲート：stand 1以上で c229、join 1以上で c230（GOOD）、他は c270（NORMAL）
const gate1 = g.scenes.find(x => x.id === 'c228');
if (!gate1 || JSON.stringify(gate1.branch) !== JSON.stringify({ flag: 'stand', min: 1, then: 'c229', else: 'c270' })) {
  throw new Error(`c228 branch mismatch: ${JSON.stringify(gate1 && gate1.branch)}`);
}
const gate2 = g.scenes.find(x => x.id === 'c229');
if (!gate2 || JSON.stringify(gate2.branch) !== JSON.stringify({ flag: 'join', min: 1, then: 'c230', else: 'c270' })) {
  throw new Error(`c229 branch mismatch: ${JSON.stringify(gate2 && gate2.branch)}`);
}
// open 回収ゲート：c1457 open 1以上で c1458、他は c1463、二型とも c264 へ合流
const og = g.scenes.find(x => x.id === 'c1457');
if (!og || JSON.stringify(og.branch) !== JSON.stringify({ flag: 'open', min: 1, then: 'c1458', else: 'c1463' })) {
  throw new Error(`c1457 branch mismatch: ${JSON.stringify(og && og.branch)}`);
}
for (const tail of ['c1462', 'c1467']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'c264') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：c1481（凛「今も続くの。」→c1457）、c1457 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'c1481');
if (!anchor || anchor.jump !== 'c1457' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '凛' || anchor.text !== '今も続くの。') {
  throw new Error(`c1481 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('c1457').join(',') !== 'c1481') {
  throw new Error(`c1457 predecessors mismatch: ${JSON.stringify(predsOf('c1457'))}`);
}
// 前提：前後の台詞、回収二型、合流後の台詞、既存の選び直し軸
const checks = [
  ['c1475', '発表の日、'], ['c1476', '隣に立って'], ['c1479', '頭を下げた。'],
  ['c1480', 'あの隣が、'], ['c1246', '数えるための時計は'],
  ['c1415', '私たちを守ったの。'], ['c1772', 'はい。証明にせず'],
  ['c1459', '先に開示した。'], ['c1460', '逃げなかった。'], ['c1462', '全部言えるの。'],
  ['c1464', '正面から出した。'], ['c1466', '隠さなかった。'], ['c1467', '今も、隠さないの。'],
  ['c264', '帰る場所、'], ['c880', '同じですもんね。'],
  ['c1721', '私の話を、'], ['c1722', '結果にしないで'],
  ['c1753', 'あの夜を、'], ['c1754', '証明にしないで'],
  ['c1811', '私の開示を、'], ['c1812', '請求にしないで'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：open の設定箇所は c160 のみで先に開示=1／発表で出す=0
const c160 = g.scenes.find(x => x.id === 'c160');
if (!c160 || !c160.choice || c160.choice[0].set.open !== 1 || c160.choice[1].set.open !== 0) {
  throw new Error(`c160 set mismatch: ${JSON.stringify(c160 && c160.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'open' in c.set && n.id !== 'c160') throw new Error(`unexpected open setter: ${n.id}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['隣の成果になってしまう', '隣が作ったものではない', '全部言えることを隣の点数にすれば', '隣に測られるもの', '隣にいたから言える', '思いたくなります', '私の言葉を、', '隣の成果に', '帰る場所は同じ', '同じ、と言えば', '今夜は閉じます', '逃げなかったのも', '隠さなかったのも', 'でも成果に', '全部言えるが', '隣の点数に', '立つときは', '成果にしません', '下げるときは', '並ぶだけに', '立つか、', 'あの隣ね', 'はい。並んで', '成果にせず', 'この話を閉じもせず', '成果にしないための手だった', '時計を握らず', '隣に並んだ']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 c1481 への
// 全到達状態が GOOD 判定通過後（c230 通過・c270 未通過）のみであり、
// open が 0／1 の両型とも到達可能であること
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
const openSeen = new Set();
while (q.length) {
  const [id, f, goodPassed, normalPassed] = q.shift();
  const gp = goodPassed || id === 'c230';
  const np = normalPassed || id === 'c270';
  const key = id + '|' + JSON.stringify(f) + '|' + gp + '|' + np;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'c1481') {
    hits++;
    openSeen.add((f.open || 0) >= 1 ? '1' : '0');
    if (!gp || np) throw new Error(`c1481 reached outside GOOD: gp=${gp} np=${np} ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, gp, np]);
}
if (!hits) throw new Error('anchor unreachable: c1481');
if (!openSeen.has('0') || !openSeen.has('1')) throw new Error(`open variants unreachable at c1481: ${[...openSeen]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c1481').jump = 'c1865';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: c1481 -> c1865..c1901 -> c1457 (${SCENE.length} new nodes, anchor hits ${hits}, open ${[...openSeen].sort().join('/')})`);
