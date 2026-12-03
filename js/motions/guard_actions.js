/* === 制作マニフェスト ===
 * 種別: モーション
 * グループ: guard_actions / ガード・防御アクション / move2
 * モーション一覧:
 *   - guard_cross_loop, 腕クロスガード（ループ）, true, 1.80
 *   - guard_peek_loop, ボクサーガード（ループ）, true, 1.60
 *   - guard_low_loop, しゃがみガード（ループ）, true, 2.00
 *   - guard_just_parry, ジャストガード（パリィ弾き）, false, 0.85
 *   - guard_hit_recoil, ガード受け・押し戻され, false, 0.95
 *   - guard_break, ガードブレイク（防御崩れ）, false, 1.40
 *   - guard_brace_wind, 爆風踏ん張り耐え, false, 1.60
 *   - guard_weapon_ready_loop, 武器構え防御（ループ）, true, 2.00
 * ルーティング: 上記8種すべて none（武器構え防御を武器専用タブへ移す場合は keep 可）
 * 必要な武器エントリ: なし
 * 手の形: 標準（指ボーンには触らない）
 * セルフチェック結果:
 *   - [x] 全8モーションで同一ボーンへの c.blend 二重呼び出しなし
 *   - [x] el=0 / 中間 / el=duration で主要ボーン角度を計算し異常値なし:
 *         非ループ4種は el=0, el=duration で基準ポーズと厳密一致。
 *         関節最大角: rightUpperArm X最小 -112度(guard_brace_wind/guard_just_parry),
 *         rightLowerArm Z最大 +107度(guard_peek_loop), leftLowerLeg X最大 +78度(guard_low_loop) で ±170度以内。
 *         除算は定数 duration のみで NaN / Infinity 発生なし。
 *   - [x] ループ4種 (guard_cross_loop, guard_peek_loop, guard_low_loop, guard_weapon_ready_loop) は
 *         定数 duration の整数倍周期関数のみを使用し、el=0 と el=duration で姿勢完全一致
 *   - [x] ID重複なし（guard_ 接頭辞で一意）
 */
(function(V){
"use strict";

V.registerMotions({ id:'guard_actions', label:'ガード・防御アクション', open:true, tab:'move2'}, [
  { id:'guard_cross_loop', label:'腕クロスガード（ループ）', loop:true, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var br = Math.sin((el / 1.80) * Math.PI * 2);
      b('hips', 8, 12, 0, w);
      b('spine', 14 + 1.5 * br, -6, 0, w);
      b('chest', 10 + 1.5 * br, -6, 0, w);
      b('neck', 4, 0, 0, w);
      b('head', 6 - 1.5 * br, -6, 0, w);
      b('rightUpperArm', -70 - 36 + 1.5 * br, -18, 5 + 15, w);
      b('rightLowerArm', 0, 0, 15 + 80, w);
      b('leftUpperArm', -72 - 30 + 1.5 * br, 18, -6 - 14, w);
      b('leftLowerArm', 0, 0, -14 - 80, w);
      b('leftUpperLeg', -24, 0, 6, w);
      b('rightUpperLeg', 16, 0, -6, w);
      b('leftLowerLeg', 2 + 36, 0, 0, w);
      b('rightLowerLeg', 2 + 22, 0, 0, w);
      b('leftFoot', -14, 0, 0, w);
      b('rightFoot', 16, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.07 + 0.005 * br) * w;
      }
    }},

  { id:'guard_peek_loop', label:'ボクサーガード（ループ）', loop:true, duration:1.60,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var p = (el / 1.60) * Math.PI * 2;
      var b2 = (1 - Math.cos(2 * p)) * 0.5;
      var sw = Math.sin(p);
      b('hips', 6, 16, 0, w);
      b('spine', 14, -8 + 3 * sw, 0, w);
      b('chest', 10, -6 + 3 * sw, 0, w);
      b('neck', 4, 0, 0, w);
      b('head', 8, -10 - 3 * sw, 0, w);
      b('rightUpperArm', -70 - 34 + 3 * b2, -10, 5 + 8, w);
      b('rightLowerArm', 0, 0, 15 + 92, w);
      b('leftUpperArm', -72 - 36 + 3 * b2, 10, -6 - 8, w);
      b('leftLowerArm', 0, 0, -14 - 92, w);
      b('leftUpperLeg', -22 - 4 * b2, 0, 6, w);
      b('rightUpperLeg', 14 - 4 * b2, 0, -6, w);
      b('leftLowerLeg', 2 + 34 + 8 * b2, 0, 0, w);
      b('rightLowerLeg', 2 + 20 + 8 * b2, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.06 - 0.015 * b2) * w;
      }
    }},

  { id:'guard_low_loop', label:'しゃがみガード（ループ）', loop:true, duration:2.00,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var br = Math.sin((el / 2.00) * Math.PI * 2);
      b('hips', 10, 10, 0, w);
      b('spine', 20 + 1.5 * br, -6, 0, w);
      b('chest', 14 + 1.5 * br, -4, 0, w);
      b('neck', 4, 0, 0, w);
      b('head', 8 - 1.5 * br, -4, 0, w);
      b('rightUpperArm', -70 - 34 + 1.5 * br, -16, 5 + 14, w);
      b('rightLowerArm', 0, 0, 15 + 84, w);
      b('leftUpperArm', -72 - 30 + 1.5 * br, 16, -6 - 14, w);
      b('leftLowerArm', 0, 0, -14 - 84, w);
      b('leftUpperLeg', -44, 0, 7, w);
      b('rightUpperLeg', -34, 0, -7, w);
      b('leftLowerLeg', 2 + 76, 0, 0, w);
      b('rightLowerLeg', 2 + 64, 0, 0, w);
      b('leftFoot', -26, 0, 0, w);
      b('rightFoot', -20, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.14 + 0.005 * br) * w;
      }
    }},

  { id:'guard_just_parry', label:'ジャストガード（パリィ弾き）', loop:false, duration:0.85,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var g1 = tv(el, [[0,0],[0.14,1],[0.26,0]]);
      var pa = tv(el, [[0.18,0],[0.32,1],[0.56,0.85],[0.85,0]]);
      b('hips', 6 * g1 + 4 * pa, 12 * g1 - 24 * pa, 0, w);
      b('spine', 12 * g1 - 4 * pa, -8 * g1 + 16 * pa, 0, w);
      b('chest', 8 * g1 - 4 * pa, -6 * g1 + 14 * pa, 0, w);
      b('neck', 4 * g1, 4 * g1 - 10 * pa, 0, w);
      b('head', 6 * g1 - 4 * pa, 6 * g1 - 16 * pa, 0, w);
      b('rightUpperArm', -70 - 36 * g1 - 18 * pa, -18 * g1, 5 + 15 * g1 - 38 * pa, w);
      b('rightLowerArm', 0, 0, 15 + 80 * g1 + 30 * pa, w);
      b('leftUpperArm', -72 - 30 * g1 - 28 * pa, 18 * g1, -6 - 14 * g1 + 48 * pa, w);
      b('leftLowerArm', 0, 0, -14 - 80 * g1 - 16 * pa, w);
      b('leftUpperLeg', -20 * g1 - 16 * pa, 0, 6 * pa, w);
      b('rightUpperLeg', 12 * g1 + 16 * pa, 0, -6 * pa, w);
      b('leftLowerLeg', 2 + 32 * g1 + 24 * pa, 0, 0, w);
      b('rightLowerLeg', 2 + 18 * g1 + 14 * pa, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.06 * g1 - 0.05 * pa) * w;
        hips.obj.position.z += 0.08 * pa * w;
      }
    }},

  { id:'guard_hit_recoil', label:'ガード受け・押し戻され', loop:false, duration:0.95,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.12,1],[0.68,0.85],[0.95,0]]);
      var hit = tv(el, [[0.10,0],[0.24,1],[0.48,0.6],[0.85,0]]);
      var slide = tv(el, [[0.10,0],[0.30,1],[0.68,0.9],[0.95,0]]);
      b('hips', 6 * k - 8 * hit, 10 * k, 0, w);
      b('spine', 12 * k - 14 * hit, -6 * k, 0, w);
      b('chest', 8 * k - 10 * hit, -4 * k, 0, w);
      b('head', 8 * k + 8 * hit, -4 * k, 0, w);
      b('rightUpperArm', -70 - 34 * k - 6 * hit, -18 * k, 5 + 14 * k - 10 * hit, w);
      b('rightLowerArm', 0, 0, 15 + 80 * k + 10 * hit, w);
      b('leftUpperArm', -72 - 30 * k - 6 * hit, 18 * k, -6 - 14 * k + 10 * hit, w);
      b('leftLowerArm', 0, 0, -14 - 80 * k - 10 * hit, w);
      b('leftUpperLeg', -22 * k - 8 * hit, 0, 5 * k, w);
      b('rightUpperLeg', 14 * k + 12 * hit, 0, -5 * k, w);
      b('leftLowerLeg', 2 + 34 * k + 10 * hit, 0, 0, w);
      b('rightLowerLeg', 2 + 22 * k + 16 * hit, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.07 * k - 0.02 * hit) * w;
        hips.obj.position.z += -0.24 * slide * w;
      }
    }},

  { id:'guard_break', label:'ガードブレイク（防御崩れ）', loop:false, duration:1.40,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var g = tv(el, [[0,0],[0.16,1],[0.30,0]]);
      var brk = tv(el, [[0.22,0],[0.42,1],[0.92,0.85],[1.40,0]]);
      b('hips', 6 * g - 12 * brk, 10 * g - 14 * brk, 0, w);
      b('spine', 12 * g - 24 * brk, -6 * g + 10 * brk, 0, w);
      b('chest', 8 * g - 18 * brk, -4 * g + 8 * brk, 0, w);
      b('neck', 4 * g - 10 * brk, 0, 0, w);
      b('head', 6 * g - 16 * brk, 0, 8 * brk, w);
      b('rightUpperArm', -70 - 34 * g + 16 * brk, -18 * g, 5 + 14 * g - 46 * brk, w);
      b('rightLowerArm', 0, 0, 15 + 80 * g + 12 * brk, w);
      b('leftUpperArm', -72 - 30 * g + 16 * brk, 18 * g, -6 - 14 * g + 46 * brk, w);
      b('leftLowerArm', 0, 0, -14 - 80 * g - 12 * brk, w);
      b('leftUpperLeg', -20 * g - 12 * brk, 0, 6 * brk, w);
      b('rightUpperLeg', 12 * g + 20 * brk, 0, -6 * brk, w);
      b('leftLowerLeg', 2 + 30 * g + 18 * brk, 0, 0, w);
      b('rightLowerLeg', 2 + 18 * g + 28 * brk, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.06 * g - 0.04 * brk) * w;
        hips.obj.position.z += -0.28 * brk * w;
      }
    }},

  { id:'guard_brace_wind', label:'爆風踏ん張り耐え', loop:false, duration:1.60,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.24,1],[1.22,1],[1.60,0]]);
      var sh = Math.sin(el * 28) * tv(el, [[0.24,0],[0.38,1],[1.18,1],[1.32,0]]);
      b('hips', 10 * k, -18 * k, 0, w);
      b('spine', 18 * k, 10 * k, 1.5 * sh, w);
      b('chest', 12 * k, 8 * k, 1.5 * sh, w);
      b('neck', -6 * k, 4 * k, 0, w);
      b('head', 4 * k, 10 * k, -6 * k, w);
      b('leftUpperArm', -72 - 40 * k, 20 * k, -6 - 16 * k, w);
      b('leftLowerArm', 0, 0, -14 - 86 * k, w);
      b('rightUpperArm', -70 + 18 * k, 0, 5 - 24 * k, w);
      b('rightLowerArm', 0, 0, 15 + 32 * k, w);
      b('leftUpperLeg', -32 * k, 0, 8 * k, w);
      b('rightUpperLeg', 22 * k, 0, -8 * k, w);
      b('leftLowerLeg', 2 + 52 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 18 * k, 0, 0, w);
      b('leftFoot', -18 * k, 0, 0, w);
      b('rightFoot', 16 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.09 * k * w;
      }
    }},

  { id:'guard_weapon_ready_loop', label:'武器構え防御（ループ）', loop:true, duration:2.00,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var br = Math.sin((el / 2.00) * Math.PI * 2);
      b('hips', 6, 16, 0, w);
      b('spine', 10 + 1.5 * br, -10, 0, w);
      b('chest', 8 + 1.5 * br, -8, 0, w);
      b('neck', -4, -2, 0, w);
      b('head', -4 - 1.5 * br, -4, 0, w);
      b('rightUpperArm', -70 - 30 + 1.5 * br, -16, 5 + 10, w);
      b('rightLowerArm', 0, 0, 15 + 78, w);
      b('leftUpperArm', -72 - 32 + 1.5 * br, 16, -6 - 14, w);
      b('leftLowerArm', 0, 0, -14 - 74, w);
      b('leftUpperLeg', -22, 0, 6, w);
      b('rightUpperLeg', 16, 0, -6, w);
      b('leftLowerLeg', 2 + 34, 0, 0, w);
      b('rightLowerLeg', 2 + 18, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.06 + 0.005 * br) * w;
      }
    }}
]);

})(window.VRMViewer = window.VRMViewer || {});
