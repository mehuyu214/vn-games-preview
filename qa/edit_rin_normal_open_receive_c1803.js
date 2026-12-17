// W2 質的改善：凛編 NORMAL open回収直前（c982→open回収 c1383 の直前）に、
// 開示できたことを俺にも言えるはずだという請求にしたい気持ちと
// 「ありがとうございました」の見送りで閉じる逃げへのすれ違いと、
// 開示する／発表で出すの選び直し c1803-c1831 を挿入する
// 診断（2026-12-17 12:46 ラン、現行テキスト照合）：前ラン候補
// 「凛編 c1383（open）／c1396（record）、セレナ編 e1088（honest）／
// e1105（accept）、美咲編 b1560（ask）」に対応し、各候補の回収直前場面を
// 照合した。セレナ編 e1105 は直前 e805-e818 自体が横に並ぶことへの
// 小さな衝突と訂正であり、凛編 c1396 は直前に「俺のことは、どうなるの」
// への過去形の返答があるため、次に薄かった凛編 NORMAL の open 回収
// c1383 を対象にした。判定ゲート c228-c229（stand 1以上かつ join 1以上
// でない）で NORMAL に入り、判定直後の選び直し c1686-c1715（言う／聞く
// 軸）、stand/join 回収 c1334、他大学への移籍報告 c272-c536、record
// 回収 c1396、guard 回収直前の選び直し c1774-c1802（守る／支える軸）、
// guard 回収 c1354 を経て、研究室の見送りで小野寺が泣き（c280-c617）、
// 高峰が「データは逃げないからね」（c283-c664）と声をかけ、凛が
// 「教授、ありがとうございました」（c292-c982）と礼を言った直後に
// open 回収 c1383 へ直行していた。回収は型により「真壁先生には、
// 先に開示できた。怖くても、逃げなかった。なのに、あなたには
// 開示できないまま」（c1384-c1389、open=1）／「発表の場では、
// 正面から出せた。真実は、開示できた。なのに、あなたには
// 開示できないまま」（c1390-c1395、open=0）であり、合流直後に悠太の
// 内心「（言いたいことは山ほどあるのに、一つも出てこない、情けない）」
// （c285-c841）と駅ホームの誤差ゼロの選び直し c1512-c1530 が続く。
// だが現在場面で悠太は見送りの場面で一言も発しておらず、真壁先生に
// 先に開示することも発表の場で正面から出すことも開示できたことを
// 俺にも言えるはずだという請求にせず「ありがとうございました」の
// 見送りで閉じもせず彼女が自分の言葉で「開示できないまま」と言える
// よう開示できないままの気持ちも含めて受け取るための手だったと
// 選び直した場面を経ていないため、「先に開示できた」「正面から
// 出せた」という彼女自身の言葉の帰属が薄かった。判定直後の選び直し
// （c1686-c1715、決断を距離のせいにしない軸）と guard 回収直前の
// 選び直し（c1774-c1802、沈黙を借りにしない軸）、駅ホームの選び直し
// （c1512-c1530、結論保留の軸）とは別に、ここでは開示できた事実を
// 受け取る側が言えるはずだという請求にも見送りの締めにも逃げない
// 姿勢そのものを軸にした。
// 対応：c982 の直後・open 回収 c1383 の直前に同じ研究室の見送りの
// 続きとして挿入した。悠太は「開示できたなら俺にも言えるはず、と
// 思いたいです。でも、それは請求したいだけかもしれません」と
// 請求にしたい気持ちを口にするが、凛は「私の開示を、請求にしないで」
// と小さく衝突する。悠太は「ありがとう、と言えば済みます。
// 見送りで閉じます」と逃げの正体を認め、凛は「先に言ったのも、
// 正面で出したのも私なの。なのに開示できないそれも私なの。
// 請求にされたら言葉が止まるの」と本音を口にする。悠太は
// 「先に開示するなら請求にしません。発表で出すなら正面を
// 証明にしません」と向き合い方を選び直し、凛は「開示するか、出すか。
// どちらも、あの日ね」と受けて、地の文「真壁先生に先に開示することも、
// 発表の場で正面から出すことも、開示できたことを俺にも言えるはずだと
// いう請求にせず、「ありがとうございました」の見送りで閉じもせず、
// 彼女が自分の言葉で「開示できないまま」と言えるよう、
// 開示できないままも含め受け取るための手だった。凛は教授から視線を
// 戻し、まっすぐ俺を見た」で open 回収 c1383 へ接続した。気持ちは
// まだ開示できて
// いないため NORMAL の成立は変わらず、二つの回収型が請求にしたい
// 気持ちと見送りで閉じる逃げを引っ込めた後の彼女自身の言葉として
// 読めるようになり、合流後の「一つも出てこない、情けない」も
// 言えなかった悔しさではなく開示できないままを受け取る者同士の
// 前で交わされる言葉として地続きになった。
// edit スクリプトのフラグ付き状態探索で挿入点 c982 への全到達状態が
// NORMAL 判定通過後（c270 通過・c230 未通過）のみであり、open が
// 0／1 の両型とも到達可能であることを検証済み。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c1803', '', '「ありがとうございました」——教授への礼で、見送りはきれいに閉じそうだった。だが真壁先生に先に開示できたことも、発表の場で正面から出せたことも、俺に気持ちを開示できるはずだという証明にはならない。開示できたことを請求にすれば、開示できないままの気持ちは、証明の不足として責められてしまう。', 'c1804'],
  ['c1804', '悠太', '開示できたなら', 'c1805'],
  ['c1805', '悠太', '俺にも言える', 'c1806'],
  ['c1806', '悠太', 'はず、と', 'c1807'],
  ['c1807', '悠太', '思いたいです', 'c1808'],
  ['c1808', '悠太', 'でも、それは', 'c1809'],
  ['c1809', '悠太', '請求したい', 'c1810'],
  ['c1810', '悠太', 'だけかもしれません', 'c1811'],
  ['c1811', '凛', '私の開示を、', 'c1812', { face: 'serious', char: true }],
  ['c1812', '凛', '請求にしないで', 'c1813', { face: 'serious', char: true }],
  ['c1813', '悠太', 'ありがとう、と', 'c1814'],
  ['c1814', '悠太', '言えば済みます', 'c1815'],
  ['c1815', '悠太', '見送りで閉じます', 'c1816'],
  ['c1816', '凛', '先に言ったのも、', 'c1817', { face: 'sad', char: true }],
  ['c1817', '凛', '正面で出したのも', 'c1818', { face: 'sad', char: true }],
  ['c1818', '凛', '私なの。なのに', 'c1819', { face: 'sad', char: true }],
  ['c1819', '凛', '開示できない', 'c1820', { face: 'sad', char: true }],
  ['c1820', '凛', 'それも私なの', 'c1821', { face: 'sad', char: true }],
  ['c1821', '凛', '請求にされたら', 'c1822', { face: 'sad', char: true }],
  ['c1822', '凛', '言葉が止まるの', 'c1823', { face: 'sad', char: true }],
  ['c1823', '悠太', '先に開示するなら', 'c1824'],
  ['c1824', '悠太', '請求にしません', 'c1825'],
  ['c1825', '悠太', '発表で出すなら、', 'c1826'],
  ['c1826', '悠太', '正面を', 'c1827'],
  ['c1827', '悠太', '証明にしません', 'c1828'],
  ['c1828', '凛', '開示するか、出すか', 'c1829', { face: 'shy', char: true }],
  ['c1829', '凛', 'どちらも、あの日ね', 'c1830', { face: 'shy', char: true }],
  ['c1830', '悠太', 'はい。受け取ります', 'c1831'],
  ['c1831', '', '真壁先生に先に開示することも、発表の場で正面から出すことも、開示できたことを俺にも言えるはずだという請求にせず、「ありがとうございました」の見送りで閉じもせず、彼女が自分の言葉で「開示できないまま」と言えるよう、開示できないままも含め受け取るための手だった。凛は教授から視線を戻し、まっすぐ俺を見た。', 'c1383'],
];

// 判定ゲート：stand 1以上→c229、join 1以上→GOOD c230、他は NORMAL c270
const gateChecks = [
  ['c228', { flag: 'stand', min: 1, then: 'c229', else: 'c270' }],
  ['c229', { flag: 'join', min: 1, then: 'c230', else: 'c270' }],
];
for (const [id, br] of gateChecks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || JSON.stringify(n.branch) !== JSON.stringify(br)) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n && n.branch)}`);
  }
}
// open 回収ゲート：c1383 open 1以上で c1384、他は c1390、二型とも c285 へ合流
const og = g.scenes.find(x => x.id === 'c1383');
if (!og || JSON.stringify(og.branch) !== JSON.stringify({ flag: 'open', min: 1, then: 'c1384', else: 'c1390' })) {
  throw new Error(`c1383 branch mismatch: ${JSON.stringify(og && og.branch)}`);
}
for (const tail of ['c1389', 'c1395']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'c285') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：c982（凛「ございました。」→c1383）、c1383 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'c982');
if (!anchor || anchor.jump !== 'c1383' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '凛' || anchor.text !== 'ございました。') {
  throw new Error(`c982 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('c1383').join(',') !== 'c982') {
  throw new Error(`c1383 predecessors mismatch: ${JSON.stringify(predsOf('c1383'))}`);
}
// 前提：前後の台詞、回収二型、合流後の台詞
const checks = [
  ['c617', '研究室を守ります'], ['c958', '逃げないからね'], ['c558', 'ありがとう'],
  ['c982', 'ございました。'],
  ['c1384', '真壁先生には'], ['c1385', '先に開示できた'], ['c1389', '開示できないまま'],
  ['c1390', '発表の場では'], ['c1391', '正面から出せた'], ['c1395', '開示できないまま'],
  ['c285', '言いたいことは山'],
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
for (const ph of ['証明にはならない', '証明の不足として', '開示できたなら', '俺にも言える', 'はず、と', '思いたいです', '請求したい', 'だけかもしれません', '私の開示を、', '請求にしないで', 'ありがとう、と', '言えば済みます', '見送りで閉じます', '先に言ったのも、', '正面で出したのも', '私なの。なのに', 'それも私なの', '請求にされたら', '言葉が止まるの', '先に開示するなら', '請求にしません', '発表で出すなら、', '証明にしません', '開示するか、出すか', 'どちらも、あの日ね', 'はい。受け取ります', '開示できないままも含め', '視線を戻し']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 c982 への
// 全到達状態が NORMAL 判定通過後（c270 通過・c230 未通過）のみであり、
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
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'c230';
  const isNormal = normal || id === 'c270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'c982') {
    hits++;
    openSeen.add(f.open || 0);
    if (!isNormal || isGood) throw new Error(`c982 reached off NORMAL route: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: c982');
if (!openSeen.has(0) || !openSeen.has(1)) throw new Error(`open variants unreachable at c982: ${[...openSeen]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c982').jump = 'c1803';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: c982 -> c1803..c1831 -> c1383 (${SCENE.length} new nodes, anchor hits ${hits}, open ${[...openSeen].sort().join('/')})`);
