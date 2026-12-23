// U8演出・ED直前レターボックスの実データ適用（2026-12-23 21:46 ラン）。
// 診断：前ランで冒頭は全5作品 center+letterbox に統一されたが、ED側は
// 全10エンディング（各作品 GOOD/NORMAL）とも通常表示のままで、冒頭の
// 映画的な入りに対して終わりが通常画面へ戻ってしまう非対称が残っていた
// （qa/shots/fx-ending-before で lb:false を全対象で確認）。
// 対応：各ENDノードと、その唯一の直前ノードに letterbox:true を付与し、
// 最後の一言から黒帯に入ってENDを迎える。END後は startGame が演出状態を
// リセットするため解除ノードは不要。直前ノードにも付けることで、直前で
// セーブ／ロードしても黒帯から再開できる。
// テキスト・ノードID・選択肢・フラグ・既存セーブ互換は不変。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));

// [gameId, endId, expectedPredId]
const ENDINGS = [
  ['sakura', 'a297', 'a1102'],
  ['sakura', 'a527', 'a276'],
  ['misaki', 'b260', 'b1559'],
  ['misaki', 'b293', 'b825'],
  ['rin', 'c291', 'c1260'],
  ['rin', 'c1172', 'c479'],
  ['yuna', 'd270', 'd1111'],
  ['yuna', 'd282', 'd1511'],
  ['serena', 'e455', 'e765'],
  ['serena', 'e560', 'e286'],
];

for (const g of GAMES) {
  const idx = {};
  g.scenes.forEach((n, i) => { idx[n.id] = i; });
  const succ = (n) => {
    if (n.branch) return [n.branch.then, n.branch.else];
    if (n.choice) return [];
    if (n.jump) return [n.jump];
    const i = idx[n.id];
    return i + 1 < g.scenes.length ? [g.scenes[i + 1].id] : [];
  };
  const pred = {};
  g.scenes.forEach(n => succ(n).forEach(s => { (pred[s] = pred[s] || []).push(n.id); }));

  const ends = g.scenes.filter(n => n.end).map(n => n.id).sort();
  const expect = ENDINGS.filter(e => e[0] === g.id).map(e => e[1]).sort();
  if (ends.join(',') !== expect.join(',')) {
    throw new Error(`${g.id} end mismatch: ${ends} !== ${expect}`);
  }
  // 既存 letterbox は冒頭2件（true/false）のみであること
  const lbs = g.scenes.filter(n => n.letterbox !== undefined).map(n => n.id);
  if (lbs.length !== 2) throw new Error(`${g.id} existing letterbox: ${lbs}`);

  for (const [, endId, predId] of ENDINGS.filter(e => e[0] === g.id)) {
    const p = pred[endId] || [];
    if (p.length !== 1 || p[0] !== predId) {
      throw new Error(`${endId} pred mismatch: ${p} !== ${predId}`);
    }
    const end = g.scenes[idx[endId]];
    const pre = g.scenes[idx[predId]];
    if (!end.end || end.letterbox !== undefined || pre.letterbox !== undefined) {
      throw new Error(`${endId}/${predId} unexpected state`);
    }
    pre.letterbox = true;
    end.letterbox = true;
  }
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log('OK: letterbox:true on 10 END nodes + 10 predecessors');
