/* === 制作マニフェスト ===
 * 種別: モーション
 * グループ: throw_actions / 投擲アクション / move2
 * モーション一覧:
 *   - throw_overhand, オーバースロー（標準投げ）, false, 1.35
 *   - throw_underhand, アンダースロー（下投げ・転がし）, false, 1.30
 *   - throw_sidearm, サイドスロー（横投げ）, false, 1.30
 *   - throw_knife_quick, クイック投擲（ナイフ・手裏剣風）, false, 0.90
 *   - throw_double, 連続2連投擲（右→左）, false, 1.40
 *   - throw_spear, 槍投げ・ジャベリン式, false, 1.70
 *   - throw_heavy_both, 両手投げ（重量物）, false, 1.75
 *   - throw_jump, ジャンプ投擲, false, 1.50
 *   - throw_spin, 回転遠心投げ, false, 1.80
 *   - throw_lob, 山なり大遠投, false, 1.65
 * ルーティング: ビューワー側 melee_weapons.js の THROW_ROUTE で対応オブジェクトを自動装備 (v11)
 * 必要な武器エントリ: 投擲オブジェクト10種 (melee_weapons.js に登録済み)
 * 手の形: 標準（指ボーンには触らない）
 *
 * === v12 改訂 (2026-12-02, Muse): 腕の振りの再構成 ===
 * ユーザー所見「肩はいいが腕の振りがない」を受け、投げ腕 (右腕。double/heavy は両腕) の
 * 駆動を3段構造に書き直した: 溜め (ck: 上腕を上げ肘を深く曲げる) → 鞭 (dv: 0.11〜0.19秒で
 * 静止位置を通り越して振り抜く) → フォロースルー (dv を保持してから戻す)。
 * 肘は鞭の後半で ex エンベロープにより一気に伸ばす (遅れて伸びる鞭の先端)。
 * 体・頭・脚・逆腕の振り付けは初版のまま。実測値 (改訂後):
 *   振幅/最大角速度/肘Z範囲: overhand 120°/855°/s/7..100, underhand 142°/888°/s/9..57,
 *   sidearm Z振幅154° (横振り), knife_quick 100°/958°/s/7..103, double 96°/772°/s/7..95,
 *   spear 128°/729°/s/7..107, heavy_both 106°/543°/s/7..77, jump 108°/749°/s/7..99,
 *   spin Z振幅132°, lob 102° (フォロースルー +32° の上方). 全種 el=0/duration で基準ポーズ一致。
 */
(function(V){
"use strict";

V.registerMotions({ id:'throw_actions', label:'投擲アクション', open:true, tab:'move2'}, [
  { id:'throw_overhand', label:'オーバースロー（標準投げ）', loop:false, duration:1.35,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var prep = tv(el, [[0,0],[0.32,1],[0.52,0]]);
      var whip = tv(el, [[0.34,0],[0.48,1],[0.62,0]]);
      var thr = tv(el, [[0.38,0],[0.58,1],[0.88,0.85],[1.35,0]]);
      var ck = tv(el, [[0,0],[0.30,1],[0.45,1],[0.60,0]]);
      var dv = tv(el, [[0.45,0],[0.58,1],[0.92,1],[1.35,0]]);
      var ex = tv(el, [[0.50,0],[0.62,1],[0.92,1],[1.35,0]]);
      b('hips', 4 * prep + 10 * thr, -26 * prep + 32 * thr, 0, w);
      b('spine', -6 * prep + 22 * thr, -16 * prep + 22 * thr, 0, w);
      b('chest', -6 * prep + 16 * thr, -14 * prep + 18 * thr, 0, w);
      b('neck', 0, 14 * prep - 16 * thr, 0, w);
      b('head', -4 * prep + 6 * thr, 24 * prep - 32 * thr, 0, w);
      b('rightUpperArm', -70 + 66 * ck - 54 * dv, -10 * prep, 5 + 32 * prep + 18 * whip - 24 * thr, w);
      b('rightLowerArm', 0, 0, 15 + 85 * ck * (1 - ex) - 8 * ex, w);
      b('rightHand', -12 * prep + 24 * thr, 0, 0, w);
      b('leftUpperArm', (-144 - (-72 - 36 * prep + 18 * thr)), 0, (-12 - (-6 - 10 * prep + 20 * thr)), w);
      b('leftLowerArm', 0, 0, -14 - 16 * prep - 64 * thr, w);
      b('leftUpperLeg', -28 * prep - 30 * thr, 0, 0, w);
      b('rightUpperLeg', 10 * prep + 24 * thr, 0, 0, w);
      b('leftLowerLeg', 2 + 46 * prep + 38 * thr, 0, 0, w);
      b('rightLowerLeg', 2 + 12 * prep + 16 * thr, 0, 0, w);
      b('leftFoot', -10 * prep - 14 * thr, 0, 0, w);
      b('rightFoot', 18 * thr, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.03 * prep - 0.07 * thr) * w;
        hips.obj.position.z += (-0.04 * prep + 0.24 * thr) * w;
      }
    }},

  { id:'throw_underhand', label:'アンダースロー（下投げ・転がし）', loop:false, duration:1.30,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var prep = tv(el, [[0,0],[0.34,1],[0.54,0]]);
      var thr = tv(el, [[0.38,0],[0.62,1],[0.95,0.8],[1.30,0]]);
      var ck = tv(el, [[0,0],[0.32,1],[0.46,1],[0.62,0]]);
      var dv = tv(el, [[0.46,0],[0.62,1],[0.98,1],[1.30,0]]);
      var ex = tv(el, [[0.52,0],[0.66,1],[0.98,1],[1.30,0]]);
      b('hips', 10 * prep + 12 * thr, -16 * prep + 14 * thr, 0, w);
      b('spine', 18 * prep + 16 * thr, -10 * prep + 10 * thr, 0, w);
      b('chest', 14 * prep + 12 * thr, -8 * prep + 8 * thr, 0, w);
      b('neck', -6 * prep - 6 * thr, 8 * prep - 8 * thr, 0, w);
      b('head', -10 * prep - 8 * thr, 10 * prep - 10 * thr, 0, w);
      b('rightUpperArm', -70 - 50 * ck + 92 * dv, 0, 5 + 10 * prep - 6 * thr, w);
      b('rightLowerArm', 0, 0, 15 + 42 * ck * (1 - ex) - 6 * ex, w);
      b('rightHand', 12 * prep - 20 * thr, 0, 0, w);
      b('leftUpperArm', (-144 - (-72 - 14 * prep + 24 * thr)), 0, (-12 - (-6 + 18 * prep + 16 * thr)), w);
      b('leftLowerArm', 0, 0, -14 - 38 * prep - 44 * thr, w);
      b('leftUpperLeg', -24 * prep - 38 * thr, 0, 4 * thr, w);
      b('rightUpperLeg', 12 * prep + 26 * thr, 0, -4 * thr, w);
      b('leftLowerLeg', 2 + 40 * prep + 58 * thr, 0, 0, w);
      b('rightLowerLeg', 2 + 22 * prep + 28 * thr, 0, 0, w);
      b('leftFoot', -16 * prep - 20 * thr, 0, 0, w);
      b('rightFoot', 16 * thr, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.08 * prep - 0.11 * thr) * w;
        hips.obj.position.z += (-0.03 * prep + 0.22 * thr) * w;
      }
    }},

  { id:'throw_sidearm', label:'サイドスロー（横投げ）', loop:false, duration:1.30,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var prep = tv(el, [[0,0],[0.30,1],[0.50,0]]);
      var thr = tv(el, [[0.36,0],[0.54,1],[0.88,0.8],[1.30,0]]);
      var ck = tv(el, [[0,0],[0.30,1],[0.44,1],[0.58,0]]);
      var dv = tv(el, [[0.44,0],[0.57,1],[0.92,1],[1.30,0]]);
      var ex = tv(el, [[0.49,0],[0.61,1],[0.92,1],[1.30,0]]);
      b('hips', 6 * prep + 8 * thr, -36 * prep + 42 * thr, 0, w);
      b('spine', 12 * prep + 12 * thr, -22 * prep + 26 * thr, -10 * prep + 10 * thr, w);
      b('chest', 8 * prep + 10 * thr, -18 * prep + 22 * thr, -6 * prep + 8 * thr, w);
      b('neck', 0, 20 * prep - 22 * thr, 0, w);
      b('head', -4 * prep, 32 * prep - 38 * thr, 6 * prep - 6 * thr, w);
      b('rightUpperArm', -70 + 34 * ck - 20 * dv, 0, 5 + 62 * ck - 92 * dv, w);
      b('rightLowerArm', 0, 0, 15 + 68 * ck * (1 - ex) - 8 * ex, w);
      b('leftUpperArm', (-144 - (-72 - 34 * prep + 16 * thr)), 0, (-12 - (-6 - 12 * prep + 24 * thr)), w);
      b('leftLowerArm', 0, 0, -14 - 26 * prep - 62 * thr, w);
      b('leftUpperLeg', -20 * prep - 30 * thr, 0, 10 * thr, w);
      b('rightUpperLeg', 14 * prep + 22 * thr, 0, -10 * thr, w);
      b('leftLowerLeg', 2 + 34 * prep + 44 * thr, 0, 0, w);
      b('rightLowerLeg', 2 + 24 * prep + 16 * thr, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.07 * prep - 0.08 * thr) * w;
        hips.obj.position.z += 0.22 * thr * w;
      }
    }},

  { id:'throw_knife_quick', label:'クイック投擲（ナイフ・手裏剣風）', loop:false, duration:0.90,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var prep = tv(el, [[0,0],[0.18,1],[0.34,0]]);
      var thr = tv(el, [[0.22,0],[0.36,1],[0.58,0.85],[0.90,0]]);
      var ck = tv(el, [[0,0],[0.15,1],[0.23,1],[0.33,0]]);
      var dv = tv(el, [[0.23,0],[0.34,1],[0.58,1],[0.90,0]]);
      var ex = tv(el, [[0.26,0],[0.37,1],[0.58,1],[0.90,0]]);
      b('hips', 4 * prep + 6 * thr, -16 * prep + 24 * thr, 0, w);
      b('spine', 6 * prep + 12 * thr, -12 * prep + 18 * thr, 0, w);
      b('chest', 4 * prep + 10 * thr, -10 * prep + 14 * thr, 0, w);
      b('neck', 0, 10 * prep - 12 * thr, 0, w);
      b('head', -2 * prep + 4 * thr, 16 * prep - 22 * thr, 0, w);
      b('rightUpperArm', -70 + 54 * ck - 46 * dv, -12 * prep, 5 + 18 * prep - 12 * thr, w);
      b('rightLowerArm', 0, 0, 15 + 88 * ck * (1 - ex) - 8 * ex, w);
      b('rightHand', -20 * prep + 28 * thr, 0, 0, w);
      b('leftUpperArm', (-144 - (-72 - 20 * prep + 10 * thr)), 0, (-12 - (-6 + 14 * thr)), w);
      b('leftLowerArm', 0, 0, -14 - 45 * prep - 52 * thr, w);
      b('leftUpperLeg', -18 * thr, 0, 4 * thr, w);
      b('rightUpperLeg', 18 * thr, 0, -4 * thr, w);
      b('leftLowerLeg', 2 + 24 * thr, 0, 0, w);
      b('rightLowerLeg', 2 + 12 * thr, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.04 * thr * w;
        hips.obj.position.z += 0.14 * thr * w;
      }
    }},

  { id:'throw_double', label:'連続2連投擲（右→左）', loop:false, duration:1.40,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var pR = tv(el, [[0,0],[0.18,1],[0.34,0]]);
      var tR = tv(el, [[0.22,0],[0.38,1],[0.64,0]]);
      var pL = tv(el, [[0.40,0],[0.62,1],[0.80,0]]);
      var tL = tv(el, [[0.68,0],[0.86,1],[1.12,0.75],[1.40,0]]);
      var ckR = tv(el, [[0,0],[0.15,1],[0.24,1],[0.36,0]]);
      var dvR = tv(el, [[0.24,0],[0.37,1],[0.60,1],[0.78,0]]);
      var exR = tv(el, [[0.27,0],[0.40,1],[0.60,1],[0.78,0]]);
      var ckL = tv(el, [[0.44,0],[0.60,1],[0.70,1],[0.84,0]]);
      var dvL = tv(el, [[0.70,0],[0.84,1],[1.12,1],[1.40,0]]);
      var exL = tv(el, [[0.73,0],[0.87,1],[1.12,1],[1.40,0]]);
      b('hips', 6 * (tR + tL), -18 * pR + 24 * tR + 18 * pL - 26 * tL, 0, w);
      b('spine', 10 * (tR + tL), -12 * pR + 16 * tR + 14 * pL - 18 * tL, 0, w);
      b('chest', 8 * (tR + tL), -10 * pR + 14 * tR + 10 * pL - 14 * tL, 0, w);
      b('head', 0, 12 * pR - 18 * tR - 14 * pL + 20 * tL, 0, w);
      b('rightUpperArm', -70 + 52 * ckR - 44 * dvR, 0, 5 + 20 * pR - 14 * tR, w);
      b('rightLowerArm', 0, 0, 15 + 80 * ckR * (1 - exR) - 8 * exR, w);
      b('leftUpperArm', -72 + 52 * ckL - 44 * dvL, 0, -6 - 20 * pL + 14 * tL, w);
      b('leftLowerArm', 0, 0, -14 - 80 * ckL * (1 - exL) + 8 * exL, w);
      b('leftUpperLeg', -18 * tR + 14 * tL, 0, 4 * (tR + tL), w);
      b('rightUpperLeg', 14 * tR - 18 * tL, 0, -4 * (tR + tL), w);
      b('leftLowerLeg', 2 + 24 * tR + 16 * tL, 0, 0, w);
      b('rightLowerLeg', 2 + 16 * tR + 24 * tL, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.045 * (tR + tL) * w;
        hips.obj.position.z += (0.10 * tR + 0.16 * tL) * w;
      }
    }},

  { id:'throw_spear', label:'槍投げ・ジャベリン式', loop:false, duration:1.70,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var prep = tv(el, [[0,0],[0.45,1],[0.75,0]]);
      var whip = tv(el, [[0.58,0],[0.76,1],[0.94,0]]);
      var thr = tv(el, [[0.66,0],[0.88,1],[1.30,0.85],[1.70,0]]);
      var ck = tv(el, [[0,0],[0.42,1],[0.62,1],[0.80,0]]);
      var dv = tv(el, [[0.62,0],[0.79,1],[1.28,1],[1.70,0]]);
      var ex = tv(el, [[0.68,0],[0.83,1],[1.28,1],[1.70,0]]);
      b('hips', -4 * prep + 12 * thr, -36 * prep + 40 * thr, 0, w);
      b('spine', -12 * prep + 26 * thr, -20 * prep + 24 * thr, 0, w);
      b('chest', -10 * prep + 20 * thr, -16 * prep + 18 * thr, 0, w);
      b('neck', 4 * prep - 8 * thr, 16 * prep - 18 * thr, 0, w);
      b('head', 4 * prep - 6 * thr, 28 * prep - 34 * thr, 0, w);
      b('rightUpperArm', -70 + 74 * ck - 54 * dv, 0, 5 + 38 * prep + 14 * whip - 22 * thr, w);
      b('rightLowerArm', 0, 0, 15 + 92 * ck * (1 - ex) - 8 * ex, w);
      b('leftUpperArm', (-144 - (-72 - 42 * prep + 22 * thr)), 0, (-12 - (-6 - 10 * prep + 24 * thr)), w);
      b('leftLowerArm', 0, 0, -14 - 12 * prep - 74 * thr, w);
      b('leftUpperLeg', -20 * prep - 44 * thr, 0, 6 * thr, w);
      b('rightUpperLeg', 26 * prep + 28 * thr, 0, -6 * thr, w);
      b('leftLowerLeg', 2 + 28 * prep + 60 * thr, 0, 0, w);
      b('rightLowerLeg', 2 + 26 * prep + 16 * thr, 0, 0, w);
      b('leftFoot', -18 * thr, 0, 0, w);
      b('rightFoot', 14 * prep + 24 * thr, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.04 * prep - 0.10 * thr) * w;
        hips.obj.position.z += (-0.08 * prep + 0.34 * thr) * w;
      }
    }},

  { id:'throw_heavy_both', label:'両手投げ（重量物）', loop:false, duration:1.75,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var lift = tv(el, [[0,0],[0.30,1],[0.62,0]]);
      var cock = tv(el, [[0.42,0],[0.72,1],[0.95,0]]);
      var thr = tv(el, [[0.82,0],[1.06,1],[1.42,0.85],[1.75,0]]);
      var ck = tv(el, [[0,0],[0.52,1],[0.76,1],[0.96,0]]);
      var dv = tv(el, [[0.78,0],[0.97,1],[1.40,1],[1.75,0]]);
      var ex = tv(el, [[0.84,0],[1.00,1],[1.40,1],[1.75,0]]);
      b('hips', 12 * lift - 8 * cock + 14 * thr, 0, 0, w);
      b('spine', 22 * lift - 18 * cock + 28 * thr, 0, 0, w);
      b('chest', 16 * lift - 14 * cock + 20 * thr, 0, 0, w);
      b('neck', -8 * lift + 6 * cock - 10 * thr, 0, 0, w);
      b('head', -12 * lift + 8 * cock - 12 * thr, 0, 0, w);
      b('rightUpperArm', -70 + 58 * ck - 48 * dv, -14 * (lift + thr), 5 - 14 * lift + 10 * cock - 16 * thr, w);
      b('rightLowerArm', 0, 0, 15 + 62 * ck * (1 - ex) - 8 * ex, w);
      b('leftUpperArm', -72 + 58 * ck - 48 * dv, 14 * (lift + thr), -6 + 14 * lift - 10 * cock + 16 * thr, w);
      b('leftLowerArm', 0, 0, -14 - 62 * ck * (1 - ex) + 8 * ex, w);
      b('leftUpperLeg', -38 * lift - 12 * cock - 34 * thr, 0, 8 * (lift + thr), w);
      b('rightUpperLeg', -38 * lift - 12 * cock + 16 * thr, 0, -8 * (lift + thr), w);
      b('leftLowerLeg', 2 + 64 * lift + 20 * cock + 48 * thr, 0, 0, w);
      b('rightLowerLeg', 2 + 64 * lift + 20 * cock + 18 * thr, 0, 0, w);
      b('leftFoot', -24 * lift - 14 * thr, 0, 0, w);
      b('rightFoot', -24 * lift + 14 * thr, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.12 * lift - 0.03 * cock - 0.08 * thr) * w;
        hips.obj.position.z += (-0.05 * cock + 0.22 * thr) * w;
      }
    }},

  { id:'throw_jump', label:'ジャンプ投擲', loop:false, duration:1.50,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var prep = tv(el, [[0,0],[0.24,1],[0.44,0]]);
      var jump = tv(el, [[0.32,0],[0.56,1],[0.96,1],[1.18,0]]);
      var cock = tv(el, [[0.38,0],[0.58,1],[0.76,0]]);
      var thr = tv(el, [[0.66,0],[0.86,1],[1.16,0.75],[1.50,0]]);
      var land = tv(el, [[1.08,0],[1.22,1],[1.50,0]]);
      var fwd = tv(el, [[0.35,0],[0.95,1],[1.50,0]]);
      var ck = tv(el, [[0.30,0],[0.50,1],[0.62,1],[0.76,0]]);
      var dv = tv(el, [[0.62,0],[0.77,1],[1.14,1],[1.50,0]]);
      var ex = tv(el, [[0.67,0],[0.81,1],[1.14,1],[1.50,0]]);
      b('hips', 6 * prep - 6 * cock + 14 * thr + 6 * land, -22 * cock + 28 * thr, 0, w);
      b('spine', 12 * prep - 14 * cock + 26 * thr + 10 * land, -14 * cock + 20 * thr, 0, w);
      b('chest', 10 * prep - 10 * cock + 18 * thr + 8 * land, -12 * cock + 16 * thr, 0, w);
      b('head', 4 * prep - 8 * cock + 6 * thr + 6 * land, 18 * cock - 24 * thr, 0, w);
      b('rightUpperArm', -70 + 60 * ck - 48 * dv, 0, 5 + 26 * cock - 18 * thr, w);
      b('rightLowerArm', 0, 0, 15 + 84 * ck * (1 - ex) - 8 * ex, w);
      b('leftUpperArm', (-144 - (-72 + 16 * prep - 40 * cock + 18 * thr)), 0, (-12 - (-6 + 18 * thr)), w);
      b('leftLowerArm', 0, 0, -14 - 30 * prep - 24 * cock - 68 * thr, w);
      b('leftUpperLeg', -32 * prep - 12 * jump - 18 * thr - 24 * land, 0, 0, w);
      b('rightUpperLeg', -32 * prep + 16 * cock - 10 * thr - 24 * land, 0, 0, w);
      b('leftLowerLeg', 2 + 56 * prep + 44 * jump + 40 * land, 0, 0, w);
      b('rightLowerLeg', 2 + 56 * prep + 54 * jump + 40 * land, 0, 0, w);
      b('leftFoot', -20 * prep + 24 * jump - 16 * land, 0, 0, w);
      b('rightFoot', -20 * prep + 24 * jump - 16 * land, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.08 * prep + 0.22 * jump - 0.06 * land) * w;
        hips.obj.position.z += 0.16 * fwd * w;
      }
    }},

  { id:'throw_spin', label:'回転遠心投げ', loop:false, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var prep = tv(el, [[0,0],[0.38,1],[0.68,0]]);
      var turn = tv(el, [[0,0],[0.38,-115],[0.86,32],[1.42,24],[1.80,0]]);
      var thr = tv(el, [[0.56,0],[0.86,1],[1.40,0.8],[1.80,0]]);
      var follow = tv(el, [[0.72,0],[0.96,1],[1.45,0]]);
      var dv = tv(el, [[0.76,0],[0.90,1],[1.40,1],[1.80,0]]);
      var ex = tv(el, [[0.62,0],[0.80,1],[1.40,1],[1.80,0]]);
      b('hips', 8 * prep + 8 * thr, turn, 0, w);
      b('spine', 12 * prep + 14 * thr, -16 * prep + 24 * thr, -8 * prep + 10 * thr, w);
      b('chest', 10 * prep + 10 * thr, -14 * prep + 20 * thr, -6 * prep + 8 * thr, w);
      b('neck', 0, 14 * prep - 16 * thr, 0, w);
      b('head', -4 * prep, 26 * prep - 32 * thr, 0, w);
      b('rightUpperArm', -70 + 14 * prep - 44 * dv, 0, 5 + 72 * prep - 60 * dv, w);
      b('rightLowerArm', 0, 0, 15 + 30 * prep * (1 - ex) - 6 * ex, w);
      b('leftUpperArm', (-144 - (-72 - 28 * prep + 16 * thr)), 0, (-12 - (-6 + 44 * prep + 16 * thr)), w);
      b('leftLowerArm', 0, 0, -14 - 22 * prep - 58 * thr, w);
      b('leftUpperLeg', -20 * prep - 28 * thr, 0, 10 * thr, w);
      b('rightUpperLeg', -16 * prep + 18 * thr, 0, -10 * thr, w);
      b('leftLowerLeg', 2 + 34 * prep + 44 * thr, 0, 0, w);
      b('rightLowerLeg', 2 + 28 * prep + 22 * thr, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.07 * prep - 0.08 * thr) * w;
        hips.obj.position.z += (-0.04 * prep + 0.22 * thr) * w;
      }
    }},

  { id:'throw_lob', label:'山なり大遠投', loop:false, duration:1.65,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var prep = tv(el, [[0,0],[0.45,1],[0.70,0]]);
      var whip = tv(el, [[0.55,0],[0.74,1],[0.92,0]]);
      var thr = tv(el, [[0.65,0],[0.92,1],[1.32,0.85],[1.65,0]]);
      var ck = tv(el, [[0,0],[0.40,1],[0.56,1],[0.72,0]]);
      var dv = tv(el, [[0.56,0],[0.74,1],[1.12,1],[1.65,0]]);
      var ex = tv(el, [[0.62,0],[0.78,1],[1.12,1],[1.65,0]]);
      b('hips', -6 * prep + 4 * thr, -26 * prep + 28 * thr, 0, w);
      b('spine', -14 * prep + 6 * thr, -16 * prep + 18 * thr, 0, w);
      b('chest', -12 * prep + 4 * thr, -14 * prep + 14 * thr, 0, w);
      b('neck', -6 * prep - 8 * thr, 12 * prep - 12 * thr, 0, w);
      b('head', -12 * prep - 12 * thr, 20 * prep - 22 * thr, 0, w);
      b('rightUpperArm', -70 + 42 * ck + 102 * dv, 0, 5 + 32 * prep + 14 * whip - 8 * thr, w);
      b('rightLowerArm', 0, 0, 15 + 80 * ck * (1 - ex) - 8 * ex, w);
      b('leftUpperArm', (-144 - (-72 - 48 * prep + 14 * thr)), 0, (-12 - (-6 - 12 * prep + 24 * thr)), w);
      b('leftLowerArm', 0, 0, -14 - 14 * prep - 66 * thr, w);
      b('leftUpperLeg', -18 * prep - 34 * thr, 0, 6 * thr, w);
      b('rightUpperLeg', 18 * prep + 24 * thr, 0, -6 * thr, w);
      b('leftLowerLeg', 2 + 24 * prep + 44 * thr, 0, 0, w);
      b('rightLowerLeg', 2 + 28 * prep + 16 * thr, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.04 * prep - 0.06 * thr) * w;
        hips.obj.position.z += (-0.06 * prep + 0.24 * thr) * w;
      }
    }}
]);

})(window.VRMViewer = window.VRMViewer || {});
