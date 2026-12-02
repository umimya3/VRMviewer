/* gun_motions_for_game.js — ぶりVS (Ver107) 輸入用・射撃武器モーション集
 * ビューワー開発環境 (js/motions/shooting.js) の移植可能ブロックから自動生成。
 * 手で編集しないこと (正本は shooting.js)。
 *
 * 組み込み手順 (ゲーム側 index.html):
 *  1. このファイルを <script> で読み込む (index.html 本体の後)。
 *  2. applyMotion(t) の先頭、applyCharMotionPose の直後に1行追加:
 *       if (applyGunMotion(name, el, w)) return;
 *  3. 武器GLBは GUN_WEAPONS の file 名で models/weapons/ に置き、
 *     WPN_GLB_FILES / 装着オフセット表に GUN_WEAPONS の p を転記する。
 *  4. モーションの長さは GUN_MOTIONS の duration / loop が正。
 *     戦闘数値 (ダメージ・リーチ等) はここには含まれない。ゲーム側で決める。
 */
// === PORTABLE-BEGIN ===
/* 装着オフセット p の既定値は model00.vrm の実測 (魚の尾の重心位置と、指を曲げたときの
   グリップ中心) から決めた手ローカル座標 [0.000, 0.050, -0.010]。以前の値は手首寄り +
   手の甲側にずれていて、銃が手から浮いて見えた。武器ごとの微調整は p / r で行う。 */
var GUN_WEAPONS = {
  sword:   { label:'鰤ソード',          file:'buri_sword.glb',         p:[0.000,0.050,-0.010], r:[0,0,0], hold:'sword' },
  buririfle: { label:'鰤ライフル',      file:'buri_rifle.glb',         p:[0.000,0.050,-0.010], r:[0,0,0], hold:'assault' },
  akm:     { label:'AKM',              file:'akm.glb',                  p:[0.000,0.050,-0.010], r:[0,0,0], hold:'assault' },
  shotgun: { label:'ポンプショットガン', file:'pump_shotgun.glb',        p:[0.000,0.050,-0.010], r:[0,0,0], hold:'assault' },
  sniper:  { label:'スナイパーライフル', file:'sniper_rifle.glb',        p:[0.000,0.050,-0.010], r:[0,0,0], hold:'assault' },
  javelin: { label:'ジャベリン',        file:'javelin.glb',              p:[0.000,0.050,-0.010], r:[0,0,0], hold:'shoulder_carry' },
  pod:     { label:'ミサイルポッド',     file:'missile_pod_launcher.glb', p:[0.000,0.050,-0.010], r:[0,0,0], hold:'carry' },
  harpoon: { label:'ハープーンガン',     file:'harpoon_gun.glb',          p:[0.000,0.050,-0.010], r:[0,0,0], hold:'assault' },
  flame:   { label:'火炎放射ワンド',     file:'flamethrower_wand.glb',    p:[0.000,0.050,-0.010], r:[0,0,0], hold:'wand' },
  gatling: { label:'ガトリング',        file:'portable_gatling_gun.glb', p:[0.000,0.050,-0.010], r:[0,0,0], hold:'hip' }
};

var GUN_STAND = {
  spine:[0,0,0], chest:[0,0,0], neck:[0,0,0], head:[0,0,0], hips:[0,0,0],
  rightUpperArm:[-70,0,5], rightLowerArm:[0,0,15], rightHand:[0,0,0],
  leftUpperArm:[-72,0,-6], leftLowerArm:[0,0,-14], leftHand:[0,0,0]
};
var GUN_HOLDS = {
  /* 脇抱え突撃：前腕を水平に下げ hand Y=-72 で銃を起こして正面へ、左手は下から添える */
  assault: {
    spine:[8,-2,0], chest:[6,-4,0], neck:[-4,6,0], head:[-6,10,0], hips:[0,-10,0],
    rightUpperArm:[-74,14,22], rightLowerArm:[0,0,68], rightHand:[-10,-72,22],
    leftUpperArm:[-66,20,-78], leftLowerArm:[0,0,-44], leftHand:[6,-58,14]
  },
  /* 肩担ぎ（ジャベリン） */
  shoulder_carry: {
    spine:[4,-3,0], chest:[4,-5,0], neck:[0,6,0], head:[2,10,2], hips:[0,-10,0],
    rightUpperArm:[-38,16,40], rightLowerArm:[0,0,102], rightHand:[-42,-32,-6],
    leftUpperArm:[-22,10,-82], leftLowerArm:[0,0,-64], leftHand:[0,-36,12]
  },
  /* 抱え構え（ミサイルポッド） */
  carry: {
    spine:[8,-2,0], chest:[5,-2,0], neck:[-4,4,0], head:[-4,6,0], hips:[0,-8,0],
    rightUpperArm:[-74,14,20], rightLowerArm:[0,0,66], rightHand:[-10,-70,18],
    leftUpperArm:[-64,24,-68], leftLowerArm:[0,0,-64], leftHand:[8,-40,12]
  },
  /* ガトリング腰抱え */
  hip: {
    spine:[10,-2,0], chest:[6,-2,0], neck:[-6,4,0], head:[-8,6,0], hips:[0,-6,0],
    rightUpperArm:[-72,14,22], rightLowerArm:[0,0,64], rightHand:[-10,-68,16],
    leftUpperArm:[-56,34,-58], leftLowerArm:[0,0,-66], leftHand:[10,16,0]
  },
  /* ワンド構え */
  wand: {
    spine:[6,-2,0], chest:[4,-4,0], neck:[-3,6,0], head:[-4,10,0], hips:[0,-8,0],
    rightUpperArm:[-70,14,22], rightLowerArm:[0,0,68], rightHand:[-8,-66,18],
    leftUpperArm:[-68,20,-62], leftLowerArm:[0,0,-54], leftHand:[4,-40,8]
  }
};
var GUN_HOLD_OFF = {
  shotgun: { leftUpperArm:[0,2,-4], leftLowerArm:[0,0,6] },
  sniper:  { spine:[-3,0,0], head:[3,0,0], rightUpperArm:[4,0,2], leftUpperArm:[4,0,2] },
  harpoon: { rightUpperArm:[-2,0,4] }
};

var GUN_BONES = ['spine','chest','neck','head','hips',
  'rightUpperArm','rightLowerArm','rightHand','leftUpperArm','leftLowerArm','leftHand'];

function gunFrame(B, holdName, k, add, w, weaponId){
  var S = GUN_STAND, P = GUN_HOLDS[holdName], O = weaponId && GUN_HOLD_OFF[weaponId];
  for (var i = 0; i < GUN_BONES.length; i++){
    var bn = GUN_BONES[i], s = S[bn], p = P[bn], o = (O && O[bn]) || [0,0,0], a = add[bn] || [0,0,0];
    B(bn, s[0] + (p[0] + o[0] - s[0]) * k + a[0],
          s[1] + (p[1] + o[1] - s[1]) * k + a[1],
          s[2] + (p[2] + o[2] - s[2]) * k + a[2], w);
  }
}
function gunKick(el, t0, tau){ return el > t0 ? Math.exp(-(el - t0) / tau) : 0; }
function gunBrace(B, k, w, braceBack){
  var b = braceBack || 0;
  B('leftUpperLeg',  (-18 - 6 * b) * k, 0, -6 * k, w);
  B('rightUpperLeg', (6 + 8 * b) * k,   0,  8 * k, w);
  B('leftLowerLeg',  (28 + 8 * b) * k,  0,  0, w);
  B('rightLowerLeg', (14 - 2 * b) * k,  0,  0, w);
  B('leftFoot',      (-10 - 2 * b) * k, 0,  0, w);
  B('rightFoot',     (-16 - 4 * b) * k, 0,  0, w);
}
function gunWideBrace(B, k, w, braceBack){
  var b = braceBack || 0;
  B('leftUpperLeg',  (-24 - 4 * b) * k, 0, -22 * k, w);
  B('rightUpperLeg', (-24 + 4 * b) * k, 0,  22 * k, w);
  B('leftLowerLeg',  (46 + 6 * b) * k,  0,  0, w);
  B('rightLowerLeg', (46 + 6 * b) * k,  0,  0, w);
  B('leftFoot',      (-20 - 3 * b) * k, 0,  0, w);
  B('rightFoot',     (-20 - 3 * b) * k, 0,  0, w);
}

var GUN_MOTIONS = [
/* ---------------- AKM ---------------- */
{ id:'akm_aim', label:'構え（脇抱え突撃）', weapon:'akm', loop:true, duration:2.4,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.40,1],[2.4,1]]);
    var sway = Math.sin(el * 1.8) * 0.8 * k;
    gunFrame(B, 'assault', k, { head:[sway * 0.4, sway, 0], chest:[0, sway * 0.5, 0] }, w, 'akm');
    gunBrace(B, k * 0.85, w);
    if (H) H.obj.position.y += -0.024 * k * w;
  } },
{ id:'akm_single', label:'単発', weapon:'akm', loop:false, duration:1.0,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.20,1],[0.78,1],[1.0,0]]);
    var kick = gunKick(el, 0.30, 0.055);
    gunFrame(B, 'assault', k, {
      spine:[-4 * kick, 0, 0], chest:[-3 * kick, 0, 0], head:[-2 * kick, 0, 0],
      rightUpperArm:[4 * kick, 0, -3 * kick], rightLowerArm:[0, 0, 4 * kick],
      leftUpperArm:[3 * kick, 0, 2 * kick] }, w, 'akm');
    gunBrace(B, k, w, 0.4 * kick);
    if (H){ H.obj.position.y += -0.026 * k * w; H.obj.position.z += -0.03 * kick * w; }
  } },
{ id:'akm_burst', label:'3点バースト', weapon:'akm', loop:false, duration:1.4,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.20,1],[1.15,1],[1.4,0]]);
    var kick = gunKick(el, 0.32, 0.045) + 1.2 * gunKick(el, 0.44, 0.045) + 1.45 * gunKick(el, 0.56, 0.055);
    gunFrame(B, 'assault', k, {
      spine:[-3.5 * kick, 0, 0], chest:[-2.5 * kick, 0, 0], head:[-2 * kick, 0, 0],
      rightUpperArm:[3.5 * kick, 0, -2.5 * kick], rightLowerArm:[0, 0, 3 * kick],
      leftUpperArm:[2.5 * kick, 0, 2 * kick] }, w, 'akm');
    gunBrace(B, k, w, 0.3 * Math.min(1.5, kick));
    if (H){ H.obj.position.y += -0.026 * k * w; H.obj.position.z += -0.025 * Math.min(1.6, kick) * w; }
  } },
{ id:'akm_auto', label:'フルオート連射', weapon:'akm', loop:false, duration:2.2,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.20,1],[1.95,1],[2.2,0]]);
    var firing = TV(el, [[0.34,0],[0.42,1],[1.78,1],[1.88,0],[2.2,0]]);
    var jit = firing * Math.sin(el * 58) * 1.6;
    gunFrame(B, 'assault', k, {
      spine:[-4 * firing + jit * 0.35, 0, 0], chest:[-3 * firing + jit * 0.3, 0, 0], head:[-2 * firing, 0, 0],
      rightUpperArm:[3 * firing + jit * 0.4, 0, -3 * firing], rightLowerArm:[0, 0, 4 * firing],
      leftUpperArm:[2.5 * firing + jit * 0.3, 0, 2 * firing] }, w, 'akm');
    gunBrace(B, k, w, 0.5 * firing);
    if (H){ H.obj.position.y += (-0.026 * k - 0.005 * firing) * w; H.obj.position.z += -0.035 * firing * k * w; }
  } },
{ id:'akm_reload', label:'リロード（マガジン交換）', weapon:'akm', loop:false, duration:2.4,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.25,1],[2.15,1],[2.4,0]]);
    var tilt = TV(el, [[0.25,0],[0.50,1],[1.85,1],[2.10,0],[2.4,0]]);
    var reach = TV(el, [[0.35,0],[0.58,1],[0.88,0.85],[1.10,0],[1.32,0],[1.48,1],[1.75,1],[2.00,0],[2.4,0]]);
    var pouch = TV(el, [[0.82,0],[1.08,1],[1.32,0],[2.4,0]]);
    var slap  = G(el, 1.62, 0.045);
    gunFrame(B, 'assault', k, {
      rightUpperArm:[6 * tilt + 2 * slap, 0, -6 * tilt],
      rightHand:[0, 0, 12 * tilt],
      leftUpperArm:[-8 * reach - 14 * pouch, 0, 12 * reach + 32 * pouch],
      leftLowerArm:[0, 0, -16 * reach + 18 * pouch],
      head:[8 * tilt - 2 * slap, -4 * tilt, 0], chest:[3 * tilt, 0, 0] }, w, 'akm');
    gunBrace(B, 0.75 * k, w);
    if (H) H.obj.position.y += -0.022 * k * w;
  } },
/* ---------------- ポンプショットガン ---------------- */
{ id:'sg_aim', label:'構え（脇抱え）', weapon:'shotgun', loop:true, duration:2.4,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.40,1],[2.4,1]]);
    var sway = Math.sin(el * 1.6) * 0.8 * k;
    gunFrame(B, 'assault', k, { head:[sway * 0.4, sway, 0], chest:[0, sway * 0.5, 0] }, w, 'shotgun');
    gunBrace(B, k * 0.9, w);
    if (H) H.obj.position.y += -0.026 * k * w;
  } },
{ id:'sg_fire_pump', label:'射撃→ポンプ', weapon:'shotgun', loop:false, duration:1.55,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.20,1],[1.32,1],[1.55,0]]);
    var kick = gunKick(el, 0.28, 0.065);
    var pump = TV(el, [[0.56,0],[0.74,1],[0.86,1],[1.04,0],[1.55,0]]);
    var pj   = G(el, 1.04, 0.045);
    gunFrame(B, 'assault', k, {
      spine:[-7 * kick + 2 * pj, 0, 0], chest:[-5 * kick, 0, 0], head:[-4 * kick, 0, 0],
      rightUpperArm:[7 * kick, 0, -4 * kick], rightLowerArm:[0, 0, 6 * kick],
      leftUpperArm:[5 * kick - 6 * pump, 0, 3 * kick + 16 * pump],
      leftLowerArm:[0, 0, -24 * pump] }, w, 'shotgun');
    gunBrace(B, k, w, 0.6 * kick);
    if (H){ H.obj.position.y += (-0.026 * k - 0.008 * kick) * w; H.obj.position.z += -0.055 * kick * w; }
  } },
{ id:'sg_double', label:'2連射（射撃-ポンプ-射撃）', weapon:'shotgun', loop:false, duration:2.05,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.20,1],[1.82,1],[2.05,0]]);
    var kick = gunKick(el, 0.28, 0.06) + gunKick(el, 1.28, 0.065);
    var pump = TV(el, [[0.54,0],[0.72,1],[0.84,1],[1.02,0],[2.05,0]]);
    gunFrame(B, 'assault', k, {
      spine:[-7 * kick, 0, 0], chest:[-5 * kick, 0, 0], head:[-4 * kick, 0, 0],
      rightUpperArm:[7 * kick, 0, -4 * kick], rightLowerArm:[0, 0, 6 * kick],
      leftUpperArm:[5 * kick - 6 * pump, 0, 3 * kick + 16 * pump],
      leftLowerArm:[0, 0, -24 * pump] }, w, 'shotgun');
    gunBrace(B, k, w, 0.55 * Math.min(1.3, kick));
    if (H){ H.obj.position.y += -0.026 * k * w; H.obj.position.z += -0.05 * Math.min(1.4, kick) * w; }
  } },
{ id:'sg_load', label:'装填（1発ずつ）', weapon:'shotgun', loop:false, duration:1.85,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.25,1],[1.60,1],[1.85,0]]);
    var tilt = TV(el, [[0.20,0],[0.40,1],[1.45,1],[1.65,0],[1.85,0]]);
    var push = G(el, 0.72, 0.09) + G(el, 1.12, 0.09);
    var rack = G(el, 1.44, 0.06);
    gunFrame(B, 'assault', k, {
      rightUpperArm:[4 * tilt, 0, -4 * tilt], rightHand:[0, 0, 14 * tilt],
      leftUpperArm:[-6 * push - 6 * rack, 0, 12 * tilt + 14 * push + 16 * rack],
      leftLowerArm:[0, 0, -14 * push - 22 * rack],
      head:[8 * tilt, -4 * tilt, 0], chest:[3 * tilt, 0, 0] }, w, 'shotgun');
    gunBrace(B, 0.75 * k, w);
    if (H) H.obj.position.y += -0.022 * k * w;
  } },
/* ---------------- スナイパーライフル ---------------- */
{ id:'sr_aim', label:'狙撃構え', weapon:'sniper', loop:true, duration:2.8,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.55,1],[2.8,1]]);
    var breath = Math.sin(el * 2.1) * 0.4 * k;
    gunFrame(B, 'assault', k, { head:[breath * 0.3, breath * 0.3, 0], chest:[breath * 0.2, 0, 0] }, w, 'sniper');
    gunBrace(B, k, w);
    if (H) H.obj.position.y += -0.024 * k * w;
  } },
{ id:'sr_fire', label:'狙撃（単発）', weapon:'sniper', loop:false, duration:1.35,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.30,1],[1.08,1],[1.35,0]]);
    var kick = gunKick(el, 0.50, 0.075);
    gunFrame(B, 'assault', k, {
      spine:[-9 * kick, 0, 0], chest:[-6 * kick, 0, 0], head:[-6 * kick, 0, 0], neck:[-4 * kick, 0, 0],
      rightUpperArm:[9 * kick, 0, -5 * kick], rightLowerArm:[0, 0, 8 * kick],
      leftUpperArm:[7 * kick, 0, 4 * kick] }, w, 'sniper');
    gunBrace(B, k, w, 0.75 * kick);
    if (H){ H.obj.position.y += (-0.026 * k - 0.01 * kick) * w; H.obj.position.z += -0.075 * kick * w; }
  } },
{ id:'sr_bolt', label:'ボルト操作', weapon:'sniper', loop:false, duration:1.6,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.25,1],[1.32,1],[1.6,0]]);
    var tilt = TV(el, [[0.25,0],[0.45,1],[1.12,1],[1.32,0],[1.6,0]]);
    var pull = TV(el, [[0.45,0],[0.66,1],[0.84,1],[1.06,0],[1.6,0]]);
    var snap = G(el, 1.06, 0.045);
    gunFrame(B, 'assault', k, {
      rightUpperArm:[4 * tilt + 2 * snap, 0, -4 * tilt],
      rightHand:[0, 0, 10 * tilt],
      leftUpperArm:[-6 * pull, 0, 18 * pull], leftLowerArm:[0, 0, -28 * pull],
      head:[6 * tilt, -4 * tilt, 0], chest:[2 * tilt, 2 * tilt, 0] }, w, 'sniper');
    gunBrace(B, k, w);
    if (H) H.obj.position.y += -0.024 * k * w;
  } },
{ id:'sr_fire_bolt', label:'狙撃→ボルト操作', weapon:'sniper', loop:false, duration:2.4,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.30,1],[2.12,1],[2.4,0]]);
    var kick = gunKick(el, 0.50, 0.07);
    var tilt = TV(el, [[0.95,0],[1.15,1],[1.85,1],[2.05,0],[2.4,0]]);
    var pull = TV(el, [[1.15,0],[1.36,1],[1.54,1],[1.78,0],[2.4,0]]);
    var snap = G(el, 1.78, 0.045);
    gunFrame(B, 'assault', k, {
      spine:[-9 * kick, 0, 0], chest:[-6 * kick + 2 * tilt, 2 * tilt, 0],
      head:[-6 * kick + 6 * tilt, -4 * tilt, 0], neck:[-4 * kick, 0, 0],
      rightUpperArm:[9 * kick + 4 * tilt + 2 * snap, 0, -5 * kick - 4 * tilt],
      rightLowerArm:[0, 0, 8 * kick], rightHand:[0, 0, 10 * tilt],
      leftUpperArm:[7 * kick - 6 * pull, 0, 4 * kick + 18 * pull], leftLowerArm:[0, 0, -28 * pull] }, w, 'sniper');
    gunBrace(B, k, w, 0.75 * kick);
    if (H){ H.obj.position.y += (-0.026 * k - 0.01 * kick) * w; H.obj.position.z += -0.075 * kick * w; }
  } },
/* ---------------- ジャベリン ---------------- */
{ id:'jv_carry', label:'肩担ぎ', weapon:'javelin', loop:true, duration:2.4,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.45,1],[2.4,1]]);
    var sway = Math.sin(el * 1.6) * 0.8 * k;
    gunFrame(B, 'shoulder_carry', k, { head:[sway * 0.3, sway, 0], chest:[sway * 0.2, 0, 0] }, w, 'javelin');
    gunBrace(B, k * 0.7, w);
    if (H) H.obj.position.y += -0.016 * k * w;
  } },
{ id:'jv_lockon', label:'ロックオン', weapon:'javelin', loop:false, duration:2.1,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.40,1],[1.85,1],[2.1,0]]);
    var aimUp = TV(el, [[0.30,0],[0.70,1],[1.75,1],[2.1,0]]);
    var scan  = Math.sin((el - 0.5) * 3.4) * 2.2 * TV(el, [[0.5,0],[0.7,1],[1.25,1],[1.45,0],[2.1,0]]);
    var lock  = G(el, 1.55, 0.06);
    gunFrame(B, 'shoulder_carry', k, {
      spine:[-4 * aimUp, scan * 0.4, 0], chest:[-4 * aimUp + lock, scan * 0.5, 0],
      head:[2 * aimUp - 2 * lock, scan * 0.3, 2 * aimUp], hips:[0, scan * 0.8, 0],
      rightUpperArm:[7 * aimUp, 0, 3 * aimUp], leftUpperArm:[7 * aimUp, 0, 0] }, w, 'javelin');
    gunBrace(B, k * 0.9, w);
    if (H) H.obj.position.y += (-0.018 * k - 0.008 * aimUp) * w;
  } },
{ id:'jv_fire', label:'発射', weapon:'javelin', loop:false, duration:1.8,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.35,1],[1.35,1],[1.8,0]]);
    var aimUp = TV(el, [[0.20,0],[0.45,1],[1.10,1],[1.45,0],[1.8,0]]);
    var crouch = TV(el, [[0.35,0],[0.55,1],[0.75,0.4],[1.15,0],[1.8,0]]);
    var kick = gunKick(el, 0.60, 0.11);
    gunFrame(B, 'shoulder_carry', k, {
      spine:[-3 * aimUp + 4 * crouch - 10 * kick, 0, 0],
      chest:[-3 * aimUp + 3 * crouch - 7 * kick, 0, 0],
      neck:[-2 * kick, 0, 0], head:[2 * aimUp - 6 * kick, 0, 2 * aimUp],
      rightUpperArm:[7 * aimUp + 8 * kick, 0, 4 * kick],
      leftUpperArm:[7 * aimUp + 6 * kick, 0, -4 * kick] }, w, 'javelin');
    gunBrace(B, k, w, 0.4 * crouch + 0.8 * kick);
    if (H){ H.obj.position.y += (-0.018 * k - 0.018 * crouch - 0.01 * kick) * w; H.obj.position.z += -0.075 * kick * w; }
  } },
/* ---------------- ミサイルポッド ---------------- */
{ id:'pod_carry', label:'抱え構え', weapon:'pod', loop:true, duration:2.4,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.45,1],[2.4,1]]);
    var sway = Math.sin(el * 1.5) * 0.8 * k;
    gunFrame(B, 'carry', k, { head:[0, sway, 0], hips:[0, sway * 0.5, 0] }, w, 'pod');
    gunBrace(B, k * 0.85, w);
    if (H) H.obj.position.y += -0.022 * k * w;
  } },
{ id:'pod_single', label:'単発', weapon:'pod', loop:false, duration:1.35,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.25,1],[1.10,1],[1.35,0]]);
    var dip = G(el, 0.45, 0.08);
    var rock = gunKick(el, 0.48, 0.10);
    gunFrame(B, 'carry', k, {
      spine:[3 * dip - 7 * rock, 0, 0], chest:[2 * dip - 4 * rock, 0, 0], head:[-4 * rock, 0, 0],
      rightUpperArm:[5 * rock, 0, -3 * rock], leftUpperArm:[5 * rock, 0, 3 * rock] }, w, 'pod');
    gunBrace(B, k, w, 0.55 * rock);
    if (H){ H.obj.position.y += (-0.024 * k - 0.016 * dip) * w; H.obj.position.z += -0.05 * rock * w; }
  } },
{ id:'pod_salvo', label:'斉射（3連）', weapon:'pod', loop:false, duration:2.15,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.25,1],[1.90,1],[2.15,0]]);
    var dip = G(el, 0.45, 0.08) + G(el, 0.82, 0.08) + G(el, 1.19, 0.08);
    var rock = gunKick(el, 0.45, 0.09) + gunKick(el, 0.82, 0.09) + gunKick(el, 1.19, 0.10);
    var shake = (el > 0.42 && el < 1.38) ? Math.sin(el * 50) * 1.2 : 0;
    gunFrame(B, 'carry', k, {
      spine:[-5 * rock, shake * 0.4, 0], chest:[-3 * rock, 0, 0], head:[-3 * rock, shake * 0.4, 0],
      rightUpperArm:[4 * rock, 0, -3 * rock], leftUpperArm:[4 * rock, 0, 3 * rock] }, w, 'pod');
    gunBrace(B, k, w, 0.45 * Math.min(1.4, rock));
    if (H){ H.obj.position.y += (-0.024 * k - 0.014 * Math.min(1.4, dip)) * w; H.obj.position.z += -0.045 * Math.min(1.4, rock) * w; }
  } },
{ id:'pod_reload', label:'予備ミサイル装填', weapon:'pod', loop:false, duration:2.25,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.25,1],[1.98,1],[2.25,0]]);
    var lower = TV(el, [[0.25,0],[0.45,1],[1.75,1],[2.00,0],[2.25,0]]);
    var reach = TV(el, [[0.45,0],[0.82,1],[1.32,1],[1.72,0],[2.25,0]]);
    var pat = G(el, 1.48, 0.055);
    gunFrame(B, 'carry', k, {
      rightUpperArm:[4 * lower, 0, -6 * lower], rightHand:[0, 0, 10 * lower],
      leftUpperArm:[-6 * reach, 0, 14 * reach + 6 * pat], leftLowerArm:[0, 0, -20 * reach + 8 * pat],
      head:[8 * lower, -4 * lower, 0], chest:[3 * lower, 0, 0] }, w, 'pod');
    gunBrace(B, 0.85 * k, w);
    if (H) H.obj.position.y += -0.022 * k * w;
  } },
/* ---------------- ハープーンガン ---------------- */
{ id:'hp_aim', label:'構え（脇抱え）', weapon:'harpoon', loop:true, duration:2.4,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.40,1],[2.4,1]]);
    var sway = Math.sin(el * 1.6) * 0.8 * k;
    gunFrame(B, 'assault', k, { head:[sway * 0.4, sway, 0] }, w, 'harpoon');
    gunBrace(B, k * 0.85, w);
    if (H) H.obj.position.y += -0.024 * k * w;
  } },
{ id:'hp_fire', label:'発射', weapon:'harpoon', loop:false, duration:1.25,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.22,1],[0.98,1],[1.25,0]]);
    var kick = gunKick(el, 0.36, 0.055);
    var lean = TV(el, [[0.36,0],[0.60,1],[1.02,0],[1.25,0]]);
    gunFrame(B, 'assault', k, {
      spine:[-5 * kick + 6 * lean, 0, 0], chest:[-3 * kick + 4 * lean, 0, 0], head:[-3 * kick, 0, 0],
      rightUpperArm:[5 * kick, 0, -3 * kick], rightLowerArm:[0, 0, 5 * kick],
      leftUpperArm:[4 * kick, 0, 2 * kick] }, w, 'harpoon');
    gunBrace(B, k, w, 0.45 * kick);
    if (H){ H.obj.position.y += -0.026 * k * w; H.obj.position.z += (-0.045 * kick + 0.03 * lean) * w; }
  } },
{ id:'hp_reel', label:'リール巻き取り', weapon:'harpoon', loop:false, duration:2.2,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.25,1],[1.95,1],[2.2,0]]);
    var crank = (el > 0.30 && el < 1.90) ? (el - 0.30) * 11.5 : 0;
    var active = TV(el, [[0.25,0],[0.40,1],[1.80,1],[1.95,0],[2.2,0]]);
    var cx = Math.sin(crank) * 11 * active, cz = Math.cos(crank) * 9 * active;
    var tug = G(el, 0.72, 0.09) + G(el, 1.18, 0.09) + G(el, 1.64, 0.09);
    gunFrame(B, 'assault', k, {
      leftUpperArm:[-6 * active + cx * 0.6, 0, 16 * active + cz * 0.5],
      leftLowerArm:[0, 0, -22 * active + cx * 0.6],
      spine:[-4 * tug + 3 * active, 0, 0], chest:[-3 * tug, 0, 0], head:[-2 * tug, 0, 0],
      rightUpperArm:[-4 * tug, 0, 2 * tug] }, w, 'harpoon');
    gunBrace(B, k, w, 0.5 * tug);
    if (H){ H.obj.position.y += -0.026 * k * w; H.obj.position.z += -0.05 * tug * w; }
  } },
/* ---------------- 火炎放射ワンド ---------------- */
{ id:'fl_aim', label:'構え', weapon:'flame', loop:true, duration:2.4,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.40,1],[2.4,1]]);
    var sway = Math.sin(el * 1.6) * 0.8 * k;
    gunFrame(B, 'wand', k, { head:[sway * 0.4, sway, 0] }, w, 'flame');
    gunBrace(B, k * 0.8, w);
    if (H) H.obj.position.y += -0.022 * k * w;
  } },
{ id:'fl_spray', label:'放射（左右に払う）', weapon:'flame', loop:false, duration:2.6,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.25,1],[2.30,1],[2.6,0]]);
    var on = TV(el, [[0.30,0],[0.45,1],[2.15,1],[2.30,0],[2.6,0]]);
    var sweep = Math.sin((el - 0.45) * 2.5) * 14 * on;
    var jolt = G(el, 0.38, 0.05) + G(el, 2.22, 0.05);
    gunFrame(B, 'wand', k, {
      hips:[0, sweep * 0.85, 0], chest:[0, sweep * 0.55, 0], head:[0, sweep * 0.35, 0],
      spine:[5 * on - 3 * jolt, sweep * 0.3, 0],
      rightUpperArm:[4 * on - 4 * jolt, 0, 3 * on], leftUpperArm:[3 * on, 0, -3 * on] }, w, 'flame');
    gunBrace(B, k, w, 0.35 * on);
    if (H){ H.obj.position.y += -0.024 * k * w; H.obj.position.z += -0.03 * on * w; }
  } },
{ id:'fl_pilot', label:'点火確認', weapon:'flame', loop:false, duration:1.7,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.25,1],[1.42,1],[1.7,0]]);
    var look = TV(el, [[0.30,0],[0.55,1],[1.15,1],[1.40,0],[1.7,0]]);
    var puff = G(el, 1.02, 0.05);
    gunFrame(B, 'wand', k, {
      rightUpperArm:[6 * look - 3 * puff, 0, -4 * look], rightHand:[0, 0, 10 * look],
      head:[10 * look - 4 * puff, -4 * look, 3 * look], neck:[4 * look, -2 * look, 0],
      leftUpperArm:[-8 * look, 0, 14 * look], leftLowerArm:[0, 0, -14 * look] }, w, 'flame');
    gunBrace(B, 0.75 * k, w);
    if (H) H.obj.position.y += -0.020 * k * w;
  } },
/* ---------------- ガトリング ---------------- */
{ id:'gt_carry', label:'腰抱え（ワイド構え）', weapon:'gatling', loop:true, duration:2.4,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.45,1],[2.4,1]]);
    var sway = Math.sin(el * 1.5) * 0.7 * k;
    gunFrame(B, 'hip', k, { head:[0, sway, 0] }, w, 'gatling');
    gunWideBrace(B, k, w);
    if (H) H.obj.position.y += -0.085 * k * w;
  } },
{ id:'gt_barrage', label:'スピンアップ→連射', weapon:'gatling', loop:false, duration:2.8,
  fn:function(el, w, B, TV, G, H){
    var k = TV(el, [[0,0],[0.28,1],[2.52,1],[2.8,0]]);
    var spin = TV(el, [[0.20,0],[0.85,1],[2.30,1],[2.60,0],[2.8,0]]);
    var firing = TV(el, [[0.80,0],[0.90,1],[2.25,1],[2.38,0],[2.8,0]]);
    var vib = firing * Math.sin(el * 50) * 1.6;
    gunFrame(B, 'hip', k, {
      spine:[6 * spin - 3 * firing + vib * 0.45, 0, 0],
      chest:[4 * spin - 2 * firing + vib * 0.45, 0, 0],
      head:[-4 * spin + vib * 0.3, 0, 0],
      rightUpperArm:[vib * 0.5, 0, -4 * firing], rightLowerArm:[0, 0, 4 * firing],
      leftUpperArm:[vib * 0.5, 0, 4 * firing] }, w, 'gatling');
    gunWideBrace(B, k, w, 0.65 * firing);
    if (H){ H.obj.position.y += (-0.085 * k - 0.015 * firing) * w; H.obj.position.z += -0.055 * firing * w; }
  } }
];
// === PORTABLE-END ===

/* ゲーム側アダプタ: applyMotion の原始関数へ接続する */
var GUN_MOTION_MAP = {};
GUN_MOTIONS.forEach(function(m){ GUN_MOTION_MAP[m.id] = m; });
function applyGunMotion(name, el, w){
  var d = GUN_MOTION_MAP[name];
  if (!d) return false;
  d.fn(el, w, blendBoneOffset, trackVal, gauss, (typeof bones !== 'undefined' && bones.hips) ? bones.hips : null);
  return true;
}
