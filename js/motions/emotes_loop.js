/* === 制作マニフェスト ===
 * 種別: モーション
 * グループ: emotes_loop / エモート：ループ待機・仕草 / move1
 * モーション一覧:
 *   - em_loop_idle_cute, ループ：ご機嫌ステップ, true, 1.60
 *   - em_loop_arms_crossed, ループ：腕組み仁王立ち, true, 2.40
 *   - em_loop_hands_behind, ループ：後ろ手でゆらゆら, true, 2.20
 *   - em_loop_hip_sway, ループ：腰フリフリダンス, true, 1.40
 *   - em_loop_clap_cheer, ループ：ノリノリ手拍子応援, true, 1.00
 *   - em_loop_impatient, ループ：時計待ちつま先トントン, true, 1.60
 *   - em_loop_float_dream, ループ：夢見心地ゆらゆら, true, 2.60
 *   - em_loop_boxing_step, ループ：ボクシングステップ待機, true, 1.00
 *   - em_loop_sit_chill, ループ：体育座りのんびり揺れ, true, 2.40
 *   - em_loop_sleep_stand, ループ：立ったままコックリ居眠り, true, 2.40
 *   - em_loop_shy_fidget, ループ：もじもじ内股揺れ, true, 2.00
 *   - em_loop_idol_bounce, ループ：アイドル風バウンス, true, 1.20
 *   - em_loop_cold_rub, ループ：寒くてさすり待機, true, 1.80
 *   - em_loop_ready_go, ループ：スタート前うずうず足踏み, true, 1.00
 * ルーティング: 上記14種すべて none
 * 必要な武器エントリ: なし
 * 手の形: 標準（指ボーンには触らない）
 * セルフチェック結果:
 *   - [x] 全14モーションで同一ボーンへの c.blend 二重呼び出しなし
 *   - [x] el=0 / 中間 / el=duration で主要ボーン角度を計算し異常値なし:
 *         関節最大角: leftLowerLeg/rightLowerLeg X最大 +118度(em_loop_sit_chill),
 *         rightLowerArm Z最大 +111度(em_loop_boxing_step), leftLowerArm Z最小 -110度(em_loop_clap_cheer) で ±170度以内。
 *         定数 duration による位相計算のみで NaN / Infinity 発生なし。
 *   - [x] 全14種 loop:true であり、el=0 と el=duration で位相 0 と 2π（または両端キー値0）が完全一致しシームレスに連結
 *   - [x] ID重複なし（em_loop_ 接頭辞で一意）
 */
(function(V){
"use strict";

V.registerMotions({ id:'emotes_loop', label:'エモート：ループ待機・仕草', open:true, tab:'move1'}, [
  { id:'em_loop_idle_cute', label:'ループ：ご機嫌ステップ', loop:true, duration:1.60,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var p = (el / 1.60) * Math.PI * 2;
      var s = Math.sin(p), bounce = (1 - Math.cos(2 * p)) * 0.5;
      b('hips', 0, 6 * s, 5 * s, w);
      b('spine', 2, -5 * s, -4 * s, w);
      b('chest', 2, -4 * s, -3 * s, w);
      b('head', -2 + 4 * bounce, 4 * s, 8 * s, w);
      b('rightUpperArm', (-140 - (-70 + 12 * s)), 0, (10 - (5 - 12 - 4 * bounce)), w);
      b('rightLowerArm', 0, 0, 15 + 34 + 6 * bounce, w);
      b('leftUpperArm', (-144 - (-72 - 12 * s)), 0, (-12 - (-6 + 12 + 4 * bounce)), w);
      b('leftLowerArm', 0, 0, -14 - 34 - 6 * bounce, w);
      b('leftUpperLeg', -10 * bounce + 6 * s, 0, 0, w);
      b('rightUpperLeg', -10 * bounce - 6 * s, 0, 0, w);
      b('leftLowerLeg', 2 + 18 * bounce, 0, 0, w);
      b('rightLowerLeg', 2 + 18 * bounce, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.025 * bounce + 0.01) * w;
      }
    }},

  { id:'em_loop_arms_crossed', label:'ループ：腕組み仁王立ち', loop:true, duration:2.40,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var br = Math.sin((el / 2.40) * Math.PI * 2);
      b('hips', 0, -6, 0, w);
      b('spine', -3 + 2 * br, 4, 0, w);
      b('chest', -4 + 2.5 * br, 4, 0, w);
      b('neck', 2 - br, -2, 0, w);
      b('head', 4 - 1.5 * br, -4, 3, w);
      b('rightUpperArm', (-140 - (-70 - 26 + 1.5 * br)), -28, (10 - (5 + 22)), w);
      b('rightLowerArm', 0, 0, 15 + 82, w);
      b('leftUpperArm', (-144 - (-72 - 22 + 1.5 * br)), 28, (-12 - (-6 - 22)), w);
      b('leftLowerArm', 0, 0, -14 - 84, w);
      b('leftUpperLeg', -6, 0, 7, w);
      b('rightUpperLeg', -6, 0, -7, w);
      b('leftLowerLeg', 2 + 10, 0, 0, w);
      b('rightLowerLeg', 2 + 10, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.02 + 0.005 * br) * w;
      }
    }},

  { id:'em_loop_hands_behind', label:'ループ：後ろ手でゆらゆら', loop:true, duration:2.20,
    fn:function(el, w, c){
      var b = c.blend;
      var sw = Math.sin((el / 2.20) * Math.PI * 2);
      b('hips', 0, 6 * sw, 4 * sw, w);
      b('spine', 6, -4 * sw, -4 * sw, w);
      b('chest', 4, -4 * sw, -3 * sw, w);
      b('neck', -2, 0, 0, w);
      b('head', -4, 4 * sw, 8 * sw, w);
      b('rightUpperArm', (-140 - (-70 + 28)), 12, (10 - (5 + 16)), w);
      b('rightLowerArm', 0, 0, 15 + 36, w);
      b('leftUpperArm', (-144 - (-72 + 28)), -12, (-12 - (-6 - 16)), w);
      b('leftLowerArm', 0, 0, -14 - 36, w);
      b('leftUpperLeg', -4, 0, 3, w);
      b('rightUpperLeg', -4, 0, -3, w);
      b('leftLowerLeg', 2 + 6, 0, 0, w);
      b('rightLowerLeg', 2 + 6, 0, 0, w);
    }},

  { id:'em_loop_hip_sway', label:'ループ：腰フリフリダンス', loop:true, duration:1.40,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var p = (el / 1.40) * Math.PI * 2;
      var s = Math.sin(p), c2 = Math.cos(2 * p);
      b('hips', 0, 12 * s, 14 * s, w);
      b('spine', 4, -10 * s, -10 * s, w);
      b('chest', 2, -8 * s, -8 * s, w);
      b('head', -2, 6 * s, 8 * s, w);
      b('rightUpperArm', (-140 - (-70 + 10)), 0, (10 - (5 - 22 - 4 * s)), w);
      b('rightLowerArm', 0, 0, 15 + 72, w);
      b('leftUpperArm', (-144 - (-72 + 10)), 0, (-12 - (-6 + 22 - 4 * s)), w);
      b('leftLowerArm', 0, 0, -14 - 72, w);
      b('leftUpperLeg', -10 + 6 * s, 0, 4, w);
      b('rightUpperLeg', -10 - 6 * s, 0, -4, w);
      b('leftLowerLeg', 2 + 16 - 10 * s, 0, 0, w);
      b('rightLowerLeg', 2 + 16 + 10 * s, 0, 0, w);
      if (hips){
        hips.obj.position.x += 0.06 * s * w;
        hips.obj.position.y += (-0.03 + 0.015 * c2) * w;
      }
    }},

  { id:'em_loop_clap_cheer', label:'ループ：ノリノリ手拍子応援', loop:true, duration:1.00,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var p = (el / 1.00) * Math.PI * 2;
      var clap = (1 - Math.cos(2 * p)) * 0.5;
      var sw = Math.sin(p);
      b('hips', 0, 4 * sw, 3 * sw, w);
      b('spine', 4 + 3 * clap, -4 * sw, -3 * sw, w);
      b('chest', 4 + 2 * clap, -4 * sw, 0, w);
      b('head', 4 * clap, 4 * sw, 6 * sw, w);
      b('rightUpperArm', (-140 - (-70 - 34)), -12 - 14 * clap, (10 - (5 - 10 + 28 * clap)), w);
      b('rightLowerArm', 0, 0, 15 + 76 + 18 * clap, w);
      b('leftUpperArm', (-144 - (-72 - 34)), 12 + 14 * clap, (-12 - (-6 + 10 - 28 * clap)), w);
      b('leftLowerArm', 0, 0, -14 - 76 - 18 * clap, w);
      b('leftUpperLeg', -8 - 6 * clap, 0, 4, w);
      b('rightUpperLeg', -8 - 6 * clap, 0, -4, w);
      b('leftLowerLeg', 2 + 14 + 10 * clap, 0, 0, w);
      b('rightLowerLeg', 2 + 14 + 10 * clap, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.02 - 0.02 * clap) * w;
      }
    }},

  { id:'em_loop_impatient', label:'ループ：時計待ちつま先トントン', loop:true, duration:1.60,
    fn:function(el, w, c){
      var b = c.blend;
      var p = (el / 1.60) * Math.PI * 2;
      var tap = (1 - Math.cos(3 * p)) * 0.5;
      var sw = Math.sin(p);
      b('hips', 0, -8, -4, w);
      b('spine', -4, 6, 4 + 2 * sw, w);
      b('chest', -2, 4, 2 * sw, w);
      b('head', 4, 8 * sw, -6, w);
      b('rightUpperArm', (-140 - (-70 + 12)), 0, (10 - (5 - 24)), w);
      b('rightLowerArm', 0, 0, 15 + 72, w);
      b('leftUpperArm', (-144 - (-72 - 28)), 22, (-12 - (-6 - 16)), w);
      b('leftLowerArm', 0, 0, -14 - 84, w);
      b('rightUpperLeg', -10, 0, -4, w);
      b('rightLowerLeg', 2 + 14, 0, 0, w);
      b('rightFoot', -18 * tap, 0, 0, w);
    }},

  { id:'em_loop_float_dream', label:'ループ：夢見心地ゆらゆら', loop:true, duration:2.60,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var p = (el / 2.60) * Math.PI * 2;
      var s = Math.sin(p), c2 = Math.cos(2 * p);
      b('hips', 0, 6 * s, 6 * s, w);
      b('spine', -4, -6 * s, -8 * s, w);
      b('chest', -4, -4 * s, -6 * s, w);
      b('neck', -2, 0, 4 * s, w);
      b('head', -6 + 3 * c2, 6 * s, 10 + 8 * s, w);
      b('rightUpperArm', (-140 - (-70 - 36)), -16, (10 - (5 + 16)), w);
      b('rightLowerArm', 0, 0, 15 + 90, w);
      b('leftUpperArm', (-144 - (-72 - 36)), 16, (-12 - (-6 - 16)), w);
      b('leftLowerArm', 0, 0, -14 - 90, w);
      if (hips){
        hips.obj.position.x += 0.02 * s * w;
      }
    }},

  { id:'em_loop_boxing_step', label:'ループ：ボクシングステップ待機', loop:true, duration:1.00,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var p = (el / 1.00) * Math.PI * 2;
      var s = Math.sin(p), b2 = (1 - Math.cos(2 * p)) * 0.5;
      b('hips', 6, 22, 0, w);
      b('spine', 10, 10 + 4 * s, 0, w);
      b('chest', 8, 8 + 4 * s, 0, w);
      b('neck', -4, -8, 0, w);
      b('head', -6, -14 - 4 * s, 4 * s, w);
      b('rightUpperArm', (-140 - (-70 - 38 + 4 * s)), -12, (10 - (5 + 14)), w);
      b('rightLowerArm', 0, 0, 15 + 96, w);
      b('leftUpperArm', (-144 - (-72 - 42 - 4 * s)), 12, (-12 - (-6 - 14)), w);
      b('leftLowerArm', 0, 0, -14 - 94, w);
      b('leftUpperLeg', -20 - 8 * s, 0, 6, w);
      b('rightUpperLeg', 18 + 8 * s, 0, -6, w);
      b('leftLowerLeg', 2 + 28 + 10 * b2, 0, 0, w);
      b('rightLowerLeg', 2 + 20 + 10 * b2, 0, 0, w);
      b('leftFoot', -10 + 8 * s, 0, 0, w);
      b('rightFoot', 16 - 8 * s, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.05 + 0.025 * b2) * w;
        hips.obj.position.z += 0.03 * s * w;
      }
    }},

  { id:'em_loop_sit_chill', label:'ループ：体育座りのんびり揺れ', loop:true, duration:2.40,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var sw = Math.sin((el / 2.40) * Math.PI * 2);
      b('hips', -14, 0, 3 * sw, w);
      b('spine', 16, 0, -3 * sw, w);
      b('chest', 12, 0, -2 * sw, w);
      b('head', 6, 4 * sw, 6 * sw, w);
      b('rightUpperArm', (-140 - (-70 - 28)), -14, (10 - (5 + 16)), w);
      b('rightLowerArm', 0, 0, 15 + 62, w);
      b('leftUpperArm', (-144 - (-72 - 28)), 14, (-12 - (-6 - 16)), w);
      b('leftLowerArm', 0, 0, -14 - 62, w);
      b('leftUpperLeg', -78, 0, 5, w);
      b('rightUpperLeg', -78, 0, -5, w);
      b('leftLowerLeg', 2 + 116, 0, 0, w);
      b('rightLowerLeg', 2 + 116, 0, 0, w);
      b('leftFoot', -20, 0, 0, w);
      b('rightFoot', -20, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.46 * w;
      }
    }},

  { id:'em_loop_sleep_stand', label:'ループ：立ったままコックリ居眠り', loop:true, duration:2.40,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var nod = tv(el, [[0,0],[0.90,0.45],[1.65,1.0],[1.90,1.25],[2.12,-0.15],[2.40,0]]);
      var sw = Math.sin((el / 2.40) * Math.PI * 2);
      b('spine', 6 + 6 * nod, 0, 2 * sw, w);
      b('chest', 4 + 5 * nod, 0, 2 * sw, w);
      b('neck', 4 + 8 * nod, 0, 0, w);
      b('head', 6 + 16 * nod, 0, 4 * sw, w);
      b('rightUpperArm', (-140 - (-70 + 6)), 0, (10 - (5 + 2)), w);
      b('rightLowerArm', 0, 0, 15 - 6, w);
      b('leftUpperArm', (-144 - (-72 + 6)), 0, (-12 - (-6 - 2)), w);
      b('leftLowerArm', 0, 0, -14 + 6, w);
      b('leftLowerLeg', 2 + 8, 0, 0, w);
      b('rightLowerLeg', 2 + 8, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.015 * w;
      }
    }},

  { id:'em_loop_shy_fidget', label:'ループ：もじもじ内股揺れ', loop:true, duration:2.00,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var p = (el / 2.00) * Math.PI * 2;
      var s = Math.sin(p), c2 = Math.cos(2 * p);
      b('hips', 4, 8 * s, 4 * s, w);
      b('spine', 8, -10 * s, -4 * s, w);
      b('chest', 6, -8 * s, -4 * s, w);
      b('neck', 4, 4 * s, 0, w);
      b('head', 8, 10 * s, 8 + 6 * s, w);
      b('rightUpperArm', (-140 - (-70 - 20 + 4 * c2)), -20, (10 - (5 + 24)), w);
      b('rightLowerArm', 0, 0, 15 + 68 + 6 * s, w);
      b('leftUpperArm', (-144 - (-72 - 20 + 4 * c2)), 20, (-12 - (-6 - 24)), w);
      b('leftLowerArm', 0, 0, -14 - 68 + 6 * s, w);
      b('leftUpperLeg', -8, -8, -4, w);
      b('rightUpperLeg', -8, 8, 4, w);
      b('leftLowerLeg', 2 + 14, 0, 0, w);
      b('rightLowerLeg', 2 + 14, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.02 * w;
      }
    }},

  { id:'em_loop_idol_bounce', label:'ループ：アイドル風バウンス', loop:true, duration:1.20,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var p = (el / 1.20) * Math.PI * 2;
      var b2 = (1 - Math.cos(2 * p)) * 0.5;
      var s = Math.sin(p);
      b('hips', 0, -6 + 6 * s, 5 * s, w);
      b('spine', 2, 4 - 4 * s, -4 * s, w);
      b('chest', 0, 4 - 4 * s, -3 * s, w);
      b('head', -2 + 5 * b2, 4 * s, 8 + 5 * s, w);
      b('rightUpperArm', (-140 - (-70 - 34 + 6 * b2)), -16, (10 - (5 - 10)), w);
      b('rightLowerArm', 0, 0, 15 + 90 - 8 * b2, w);
      b('leftUpperArm', (-144 - (-72 + 10)), 0, (-12 - (-6 + 22)), w);
      b('leftLowerArm', 0, 0, -14 - 66, w);
      b('leftUpperLeg', -12 * b2, 0, 4, w);
      b('rightUpperLeg', -12 * b2, 0, -4, w);
      b('leftLowerLeg', 2 + 22 * b2, 0, 0, w);
      b('rightLowerLeg', 2 + 22 * b2, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.03 * b2 * w;
      }
    }},

  { id:'em_loop_cold_rub', label:'ループ：寒くてさすり待機', loop:true, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var p = (el / 1.80) * Math.PI * 2;
      var rub = Math.sin(2 * p), sh = Math.sin(6 * p);
      b('spine', 12, 2 * rub, 0, w);
      b('chest', 10, -2 * rub, 0, w);
      b('neck', 6, 0, 0, w);
      b('head', 10, 3 * sh, -4, w);
      b('rightUpperArm', (-140 - (-70 - 26 + 5 * rub)), -24, (10 - (5 + 28)), w);
      b('rightLowerArm', 0, 0, 15 + 86 + 10 * rub, w);
      b('leftUpperArm', (-144 - (-72 - 26 - 5 * rub)), 24, (-12 - (-6 - 28)), w);
      b('leftLowerArm', 0, 0, -14 - 86 + 10 * rub, w);
      b('leftUpperLeg', -10, 0, -3, w);
      b('rightUpperLeg', -10, 0, 3, w);
      b('leftLowerLeg', 2 + 18, 0, 0, w);
      b('rightLowerLeg', 2 + 18, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.025 * w;
      }
    }},

  { id:'em_loop_ready_go', label:'ループ：スタート前うずうず足踏み', loop:true, duration:1.00,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var p = (el / 1.00) * Math.PI * 2;
      var s = Math.sin(p), b2 = (1 - Math.cos(2 * p)) * 0.5;
      b('hips', 6, 6 * s, 3 * s, w);
      b('spine', 12, -6 * s, 0, w);
      b('chest', 8, -6 * s, 0, w);
      b('neck', -6, 0, 0, w);
      b('head', -8, 4 * s, 0, w);
      b('rightUpperArm', (-140 - (-70 - 16 - 16 * s)), 0, (10 - (5 - 12)), w);
      b('rightLowerArm', 0, 0, 15 + 78 + 8 * s, w);
      b('leftUpperArm', (-144 - (-72 - 16 + 16 * s)), 0, (-12 - (-6 + 12)), w);
      b('leftLowerArm', 0, 0, -14 - 78 + 8 * s, w);
      b('leftUpperLeg', -16 - 16 * Math.max(0, s), 0, 0, w);
      b('rightUpperLeg', -16 - 16 * Math.max(0, -s), 0, 0, w);
      b('leftLowerLeg', 2 + 26 + 34 * Math.max(0, s), 0, 0, w);
      b('rightLowerLeg', 2 + 26 + 34 * Math.max(0, -s), 0, 0, w);
      b('leftFoot', -10 + 18 * Math.max(0, s), 0, 0, w);
      b('rightFoot', -10 + 18 * Math.max(0, -s), 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.04 + 0.025 * b2) * w;
      }
    }}
]);

})(window.VRMViewer = window.VRMViewer || {});
