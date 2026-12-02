/* === 制作マニフェスト ===
 * 種別: モーション
 * グループ: weapon_unique_arts / 固有武器モーション（5種） / close
 * モーション一覧:
 *   - bat_homerun, 【バット】ホームラン予告〜フルスイング, false, 2.00
 *   - bat_bunt, 【バット】バント構え〜押し出し, false, 1.30
 *   - bat_ready_loop, 【バット】肩担ぎ待機（ループ）, true, 2.00
 *   - katana_iaijutsu, 【刀】居合：抜刀〜残心〜納刀, false, 2.50
 *   - katana_kabutowari, 【刀】上段構え〜真っ向両断, false, 1.50
 *   - katana_stance_loop, 【刀】中段の構え（ループ）, true, 2.20
 *   - umb_glide, 【傘】傘さし空中滑空（ループ）, true, 1.80
 *   - umb_thrust_combo, 【傘】開傘ガード→連続突き, false, 1.45
 *   - umb_walk_spin, 【傘】ご機嫌肩回し（ループ）, true, 2.00
 *   - hmr_windmill, 【ハンマー】大車輪・回転ぶん回し, false, 1.90
 *   - hmr_earthshaker, 【ハンマー】跳躍地面叩きつけ, false, 1.70
 *   - hmr_rest_loop, 【ハンマー】ずっしり肩担ぎ（ループ）, true, 2.40
 *   - cs_rev_up, 【チェーンソー】エンジン始動・ふかし, false, 1.80
 *   - cs_saw_rush, 【チェーンソー】突進ゴリ押し斬り, false, 1.65
 *   - cs_idle_loop, 【チェーンソー】アイドリング振動構え（ループ）, true, 1.40
 * ルーティング:
 *   - bat_homerun, bat_bunt, bat_ready_loop: fixed:bat
 *   - katana_iaijutsu, katana_kabutowari, katana_stance_loop: fixed:katana
 *   - umb_glide, umb_thrust_combo, umb_walk_spin: fixed:umbrella
 *   - hmr_windmill, hmr_earthshaker, hmr_rest_loop: fixed:sledgehammer
 *   - cs_rev_up, cs_saw_rush, cs_idle_loop: fixed:chainsaw
 *   （※ 他の近接武器でも試せるようにしたい場合は keep へ変更可）
 * 必要な武器エントリ: なし（既存5種の近接武器 ID を使用）
 * 手の形: 標準（指ボーンは武器グリップシステムが自動制御）
 * セルフチェック結果:
 *   - [x] 全15モーションで同一ボーンへの c.blend 二重呼び出しなし
 *   - [x] el=0 / 中間 / el=duration で主要ボーン角度を計算し異常値なし:
 *         非ループ10種は el=0, el=duration で基準ポーズと厳密一致。
 *         関節最大角: rightUpperArm X最小 -150度(katana_kabutowari), hips Y最大 +135度/-125度(hmr_windmill: slerp反転防止のため±170度内),
 *         rightLowerArm Z最大 +113度(bat_homerun) で全項目 ±170度以内。
 *         定数 duration のみの除算で NaN / Infinity 発生なし。
 *   - [x] ループ5種 (bat_ready_loop, katana_stance_loop, umb_glide, umb_walk_spin, cs_idle_loop, hmr_rest_loop) は
 *         すべて定数 duration 基準の整数倍周期関数のみを使用し、el=0 と el=duration で完全一致
 *   - [x] ID重複なし（武器別接頭辞 bat_ / katana_ / umb_ / hmr_ / cs_ で一意）
 */
(function(V){
"use strict";

V.registerMotions({ id:'weapon_unique_arts', label:'固有武器モーション（5種）', open:true, tab:'close'}, [
  // === バット ===
  { id:'bat_homerun', label:'【バット】ホームラン予告〜フルスイング', loop:false, duration:2.00,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var point = tv(el, [[0,0],[0.24,1],[0.72,1],[0.92,0]]);
      var stance = tv(el, [[0.72,0],[0.96,1],[1.14,1],[1.26,0]]);
      var swing = tv(el, [[1.10,0],[1.32,1],[1.62,0.88],[2.00,0]]);
      b('hips', 6 * stance + 8 * swing, -12 * point - 32 * stance + 40 * swing, 0, w);
      b('spine', -4 * point + 12 * stance + 16 * swing, -8 * point - 20 * stance + 26 * swing, 0, w);
      b('chest', -4 * point + 8 * stance + 12 * swing, -6 * point - 16 * stance + 20 * swing, 0, w);
      b('neck', 0, 8 * point + 14 * stance - 16 * swing, 0, w);
      b('head', -4 * point, 18 * point + 26 * stance - 32 * swing, 0, w);
      b('rightUpperArm', -70 - 38 * point - 38 * stance - 34 * swing, -12 * point, 5 - 22 * point - 28 * stance + 32 * swing, w);
      b('rightLowerArm', 0, 0, 15 + 95 * point + 72 * stance + 18 * swing, w);
      b('leftUpperArm', -72 - 42 * point - 30 * stance - 26 * swing, 0, -6 - 18 * stance + 38 * swing, w);
      b('leftLowerArm', 0, 0, -14 + 10 * point - 78 * stance - 32 * swing, w);
      b('leftUpperLeg', -10 * point - 20 * stance - 26 * swing, 0, 6 * (stance + swing), w);
      b('rightUpperLeg', 8 * point + 12 * stance + 22 * swing, 0, -6 * (stance + swing), w);
      b('leftLowerLeg', 2 + 12 * point + 32 * stance + 38 * swing, 0, 0, w);
      b('rightLowerLeg', 2 + 12 * point + 22 * stance + 16 * swing, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.02 * point - 0.06 * stance - 0.07 * swing) * w;
        hips.obj.position.z += 0.18 * swing * w;
      }
    }},

  { id:'bat_bunt', label:'【バット】バント構え〜押し出し', loop:false, duration:1.30,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, g = c.gauss, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.24,1],[0.95,1],[1.30,0]]);
      var push = g(el, 0.65, 0.10) * k;
      b('hips', 8 * k, -18 * k, 0, w);
      b('spine', 16 * k - 4 * push, 10 * k, 0, w);
      b('chest', 12 * k - 4 * push, 8 * k, 0, w);
      b('neck', -8 * k, 4 * k, 0, w);
      b('head', -12 * k, 8 * k, 0, w);
      b('rightUpperArm', -70 - 34 * k - 12 * push, -10 * k, 5 - 12 * k, w);
      b('rightLowerArm', 0, 0, 15 + 68 * k - 20 * push, w);
      b('leftUpperArm', -72 - 40 * k - 12 * push, 10 * k, -6 - 14 * k, w);
      b('leftLowerArm', 0, 0, -14 - 54 * k + 18 * push, w);
      b('leftUpperLeg', -28 * k, 0, 8 * k, w);
      b('rightUpperLeg', -14 * k, 0, -8 * k, w);
      b('leftLowerLeg', 2 + 48 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 28 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.09 * k * w;
        hips.obj.position.z += 0.08 * push * w;
      }
    }},

  { id:'bat_ready_loop', label:'【バット】肩担ぎ待機（ループ）', loop:true, duration:2.00,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var p = (el / 2.00) * Math.PI * 2;
      var b2 = (1 - Math.cos(2 * p)) * 0.5;
      var sw = Math.sin(p);
      b('hips', 0, -12 + 4 * sw, -4, w);
      b('spine', 4, 8 - 3 * sw, 4, w);
      b('chest', 2, 6 - 3 * sw, 3, w);
      b('head', -4 + 3 * b2, 6, -6, w);
      b('rightUpperArm', -70 - 44 + 4 * b2, -14, 5 - 18, w);
      b('rightLowerArm', 0, 0, 15 + 98, w);
      b('leftUpperArm', -72 + 10, 0, -6 + 22, w);
      b('leftLowerArm', 0, 0, -14 - 66, w);
      b('leftUpperLeg', -10 - 6 * b2, 0, 6, w);
      b('rightUpperLeg', -6 - 6 * b2, 0, -6, w);
      b('leftLowerLeg', 2 + 16 + 10 * b2, 0, 0, w);
      b('rightLowerLeg', 2 + 10 + 10 * b2, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.03 - 0.02 * b2) * w;
      }
    }},

  // === 刀 ===
  { id:'katana_iaijutsu', label:'【刀】居合：抜刀〜残心〜納刀', loop:false, duration:2.50,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, g = c.gauss, hips = c.bones.hips;
      var stance = tv(el, [[0,0],[0.26,1],[0.62,1],[0.76,0]]);
      var slash  = tv(el, [[0.64,0],[0.82,1],[1.38,1],[1.62,0]]);
      var flick  = g(el, 1.38, 0.08) * tv(el, [[1.15,0],[1.26,1],[1.54,1],[1.68,0]]);
      var sheath = tv(el, [[1.48,0],[1.76,1],[2.16,1],[2.50,0]]);
      var snap   = tv(el, [[1.98,0],[2.08,1],[2.20,0]]);
      var holdHip = stance + sheath;
      b('hips', 10 * stance + 12 * slash + 4 * sheath, -20 * stance + 32 * slash - 12 * sheath, 0, w);
      b('spine', 16 * stance + 18 * slash + 6 * sheath, -10 * stance + 18 * slash - 6 * sheath, 0, w);
      b('chest', 12 * stance + 12 * slash + 4 * sheath, -8 * stance + 14 * slash - 4 * sheath, 0, w);
      b('neck', -6 * stance - 8 * slash, 10 * stance - 14 * slash, 0, w);
      b('head', -10 * stance - 10 * slash + 6 * sheath, 16 * stance - 22 * slash + 10 * sheath, 0, w);
      b('rightUpperArm', -70 - 16 * holdHip - 52 * slash + 14 * flick, -22 * holdHip + 8 * snap, 5 + 24 * holdHip - 34 * slash - 14 * flick, w);
      b('rightLowerArm', 0, 0, 15 + 72 * holdHip + 8 * slash - 22 * flick + 10 * snap, w);
      b('rightHand', 0, 0, -14 * flick, w);
      b('leftUpperArm', -72 + 12 * holdHip + 26 * slash, 10 * holdHip, -6 + 18 * holdHip + 22 * slash, w);
      b('leftLowerArm', 0, 0, -14 - 78 * holdHip - 16 * slash, w);
      b('leftUpperLeg', -34 * stance - 36 * slash - 10 * sheath, 0, 6 * (stance + slash), w);
      b('rightUpperLeg', 14 * stance + 26 * slash + 6 * sheath, 0, -6 * (stance + slash), w);
      b('leftLowerLeg', 2 + 56 * stance + 54 * slash + 16 * sheath, 0, 0, w);
      b('rightLowerLeg', 2 + 24 * stance + 16 * slash + 10 * sheath, 0, 0, w);
      b('leftFoot', -20 * stance - 18 * slash, 0, 0, w);
      b('rightFoot', 22 * slash, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.10 * stance - 0.11 * slash - 0.03 * sheath) * w;
        hips.obj.position.z += (-0.04 * stance + 0.32 * slash) * w;
      }
    }},

  { id:'katana_kabutowari', label:'【刀】上段構え〜真っ向両断', loop:false, duration:1.50,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var up  = tv(el, [[0,0],[0.38,1],[0.62,1],[0.78,0]]);
      var cut = tv(el, [[0.66,0],[0.86,1],[1.18,0.85],[1.50,0]]);
      b('hips', -4 * up + 12 * cut, -8 * up + 10 * cut, 0, w);
      b('spine', -8 * up + 24 * cut, 0, 0, w);
      b('chest', -6 * up + 18 * cut, 0, 0, w);
      b('neck', 4 * up - 10 * cut, 0, 0, w);
      b('head', 6 * up - 12 * cut, 0, 0, w);
      b('rightUpperArm', -70 - 80 * up - 4 * cut, -12 * (up + cut), 5 + 12 * (up + cut), w);
      b('rightLowerArm', 0, 0, 15 + 68 * up + 12 * cut, w);
      b('leftUpperArm', -72 - 78 * up - 4 * cut, 12 * (up + cut), -6 - 12 * (up + cut), w);
      b('leftLowerArm', 0, 0, -14 - 68 * up - 12 * cut, w);
      b('leftUpperLeg', -14 * up - 34 * cut, 0, 5 * cut, w);
      b('rightUpperLeg', 8 * up + 24 * cut, 0, -5 * cut, w);
      b('leftLowerLeg', 2 + 20 * up + 48 * cut, 0, 0, w);
      b('rightLowerLeg', 2 + 12 * up + 16 * cut, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.03 * up - 0.08 * cut) * w;
        hips.obj.position.z += (-0.04 * up + 0.28 * cut) * w;
      }
    }},

  { id:'katana_stance_loop', label:'【刀】中段の構え（ループ）', loop:true, duration:2.20,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var br = Math.sin((el / 2.20) * Math.PI * 2);
      b('hips', 6, 16, 0, w);
      b('spine', 10 + 1.5 * br, -8, 0, w);
      b('chest', 8 + 1.5 * br, -6, 0, w);
      b('neck', -4, -2, 0, w);
      b('head', -8 - 1.5 * br, -4, 0, w);
      b('rightUpperArm', -70 - 32 + 2 * br, -14, 5 + 14, w);
      b('rightLowerArm', 0, 0, 15 + 42, w);
      b('leftUpperArm', -72 - 24 + 2 * br, 14, -6 - 16, w);
      b('leftLowerArm', 0, 0, -14 - 56, w);
      b('leftUpperLeg', -22, 0, 6, w);
      b('rightUpperLeg', 16, 0, -6, w);
      b('leftLowerLeg', 2 + 32, 0, 0, w);
      b('rightLowerLeg', 2 + 18, 0, 0, w);
      b('leftFoot', -12, 0, 0, w);
      b('rightFoot', 14, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.06 + 0.006 * br) * w;
      }
    }},

  // === ビニール傘 ===
  { id:'umb_glide', label:'【傘】傘さし空中滑空（ループ）', loop:true, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var p = (el / 1.80) * Math.PI * 2;
      var s = Math.sin(p), c0 = Math.cos(p);
      b('hips', 6, 0, 5 * s, w);
      b('spine', -4, 0, -5 * s, w);
      b('chest', -4, 0, -4 * s, w);
      b('head', 4, 4 * s, 6 * c0, w);
      b('rightUpperArm', -70 - 74, 0, 5 - 14 + 4 * s, w);
      b('rightLowerArm', 0, 0, 15 + 46, w);
      b('leftUpperArm', -72 - 12, 0, -6 + 44 + 8 * c0, w);
      b('leftLowerArm', 0, 0, -14 - 16, w);
      b('leftUpperLeg', -14 + 8 * s, 0, 4, w);
      b('rightUpperLeg', 14 - 8 * s, 0, -4, w);
      b('leftLowerLeg', 2 + 24 + 10 * c0, 0, 0, w);
      b('rightLowerLeg', 2 + 42 - 10 * c0, 0, 0, w);
      b('leftFoot', 18, 0, 0, w);
      b('rightFoot', 24, 0, 0, w);
      if (hips){
        hips.obj.position.y += (0.14 + 0.03 * s) * w;
      }
    }},

  { id:'umb_thrust_combo', label:'【傘】開傘ガード→連続突き', loop:false, duration:1.45,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var guard = tv(el, [[0,0],[0.20,1],[0.44,1],[0.56,0]]);
      var t1 = tv(el, [[0.46,0],[0.60,1],[0.76,0]]);
      var t2 = tv(el, [[0.72,0],[0.90,1],[1.20,0.82],[1.45,0]]);
      var th = t1 + t2;
      b('hips', 6 * guard + 8 * th, -10 * guard + 24 * th, 0, w);
      b('spine', 10 * guard + 14 * th, -6 * guard + 18 * th, 0, w);
      b('chest', 8 * guard + 10 * th, -4 * guard + 14 * th, 0, w);
      b('neck', -4 * guard - 6 * th, 4 * guard - 12 * th, 0, w);
      b('head', -6 * guard - 8 * th, 6 * guard - 18 * th, 0, w);
      b('rightUpperArm', -70 - 38 * guard - 44 * th, -12 * guard, 5 + 14 * guard - 6 * th, w);
      b('rightLowerArm', 0, 0, 15 + 78 * guard - 8 * th, w);
      b('leftUpperArm', -72 - 16 * guard + 20 * th, 0, -6 + 18 * guard + 22 * th, w);
      b('leftLowerArm', 0, 0, -14 - 44 * guard - 64 * th, w);
      b('leftUpperLeg', -16 * guard - 28 * th, 0, 5 * (guard + th), w);
      b('rightUpperLeg', 10 * guard + 22 * th, 0, -5 * (guard + th), w);
      b('leftLowerLeg', 2 + 28 * guard + 38 * th, 0, 0, w);
      b('rightLowerLeg', 2 + 16 * guard + 14 * th, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.05 * guard - 0.06 * th) * w;
        hips.obj.position.z += (0.12 * t1 + 0.28 * t2) * w;
      }
    }},

  { id:'umb_walk_spin', label:'【傘】ご機嫌肩回し（ループ）', loop:true, duration:2.00,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var p = (el / 2.00) * Math.PI * 2;
      var s = Math.sin(p), c0 = Math.cos(p);
      var b2 = (1 - Math.cos(2 * p)) * 0.5;
      b('hips', 0, 5 * s, 4 * s, w);
      b('spine', 2, -4 * s, -4 * s, w);
      b('chest', 2, -4 * s, -3 * s, w);
      b('head', -2 + 4 * b2, 4 * s, 8 * s, w);
      b('rightUpperArm', -70 - 44 + 4 * b2, -10, 5 - 14, w);
      b('rightLowerArm', 0, 0, 15 + 96, w);
      b('rightHand', 10 * s, 14 * c0, 14 * s, w);
      b('leftUpperArm', -72 - 10 * s, 0, -6 + 14, w);
      b('leftLowerArm', 0, 0, -14 - 24, w);
      b('leftUpperLeg', -8 * b2 + 6 * s, 0, 0, w);
      b('rightUpperLeg', -8 * b2 - 6 * s, 0, 0, w);
      b('leftLowerLeg', 2 + 14 * b2, 0, 0, w);
      b('rightLowerLeg', 2 + 14 * b2, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.02 * b2 * w;
      }
    }},

  // === スレッジハンマー ===
  { id:'hmr_windmill', label:'【ハンマー】大車輪・回転ぶん回し', loop:false, duration:1.90,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var prep  = tv(el, [[0,0],[0.38,1],[0.64,0]]);
      var turn  = tv(el, [[0,0],[0.38,-125],[0.92,135],[1.48,110],[1.90,0]]);
      var swing = tv(el, [[0.48,0],[0.90,1],[1.45,0.85],[1.90,0]]);
      b('hips', 10 * prep + 8 * swing, turn, 0, w);
      b('spine', 16 * prep + 14 * swing, -18 * prep + 24 * swing, -8 * prep + 8 * swing, w);
      b('chest', 12 * prep + 10 * swing, -14 * prep + 20 * swing, -6 * prep + 6 * swing, w);
      b('neck', 0, 16 * prep - 18 * swing, 0, w);
      b('head', -6 * prep, 28 * prep - 32 * swing, 0, w);
      b('rightUpperArm', -70 - 34 * prep - 38 * swing, -10 * (prep + swing), 5 - 32 * (prep + swing), w);
      b('rightLowerArm', 0, 0, 15 + 38 * prep + 16 * swing, w);
      b('leftUpperArm', -72 - 36 * prep - 34 * swing, 10 * (prep + swing), -6 - 18 * prep - 18 * swing, w);
      b('leftLowerArm', 0, 0, -14 - 44 * prep - 18 * swing, w);
      b('leftUpperLeg', -24 * prep - 28 * swing, 0, 10 * (prep + swing), w);
      b('rightUpperLeg', -16 * prep - 20 * swing, 0, -10 * (prep + swing), w);
      b('leftLowerLeg', 2 + 42 * prep + 46 * swing, 0, 0, w);
      b('rightLowerLeg', 2 + 30 * prep + 34 * swing, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.08 * prep - 0.09 * swing) * w;
        hips.obj.position.z += (-0.04 * prep + 0.22 * swing) * w;
      }
    }},

  { id:'hmr_earthshaker', label:'【ハンマー】跳躍地面叩きつけ', loop:false, duration:1.70,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var prep = tv(el, [[0,0],[0.24,1],[0.42,0]]);
      var jump = tv(el, [[0.30,0],[0.55,1],[0.78,0.4],[0.94,0]]);
      var slam = tv(el, [[0.78,0],[0.98,1],[1.32,0.88],[1.70,0]]);
      b('hips', 10 * prep - 8 * jump + 20 * slam, 0, 0, w);
      b('spine', 16 * prep - 14 * jump + 28 * slam, 0, 0, w);
      b('chest', 12 * prep - 10 * jump + 20 * slam, 0, 0, w);
      b('neck', -6 * prep - 6 * jump - 10 * slam, 0, 0, w);
      b('head', -10 * prep - 10 * jump - 12 * slam, 0, 0, w);
      b('rightUpperArm', -70 - 18 * prep - 78 * jump - 12 * slam, -14 * (jump + slam), 5 + 14 * (jump + slam), w);
      b('rightLowerArm', 0, 0, 15 + 48 * prep + 64 * jump + 16 * slam, w);
      b('leftUpperArm', -72 - 18 * prep - 76 * jump - 12 * slam, 14 * (jump + slam), -6 - 14 * (jump + slam), w);
      b('leftLowerArm', 0, 0, -14 - 48 * prep - 64 * jump - 16 * slam, w);
      b('leftUpperLeg', -34 * prep - 18 * jump - 42 * slam, 0, 8 * slam, w);
      b('rightUpperLeg', -34 * prep + 10 * jump + 20 * slam, 0, -8 * slam, w);
      b('leftLowerLeg', 2 + 58 * prep + 48 * jump + 72 * slam, 0, 0, w);
      b('rightLowerLeg', 2 + 58 * prep + 58 * jump + 28 * slam, 0, 0, w);
      b('leftFoot', -22 * prep + 24 * jump - 24 * slam, 0, 0, w);
      b('rightFoot', -22 * prep + 24 * jump + 16 * slam, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.09 * prep + 0.20 * jump - 0.14 * slam) * w;
        hips.obj.position.z += 0.28 * tv(el, [[0.32,0],[0.98,1],[1.70,0]]) * w;
      }
    }},

  { id:'hmr_rest_loop', label:'【ハンマー】ずっしり肩担ぎ（ループ）', loop:true, duration:2.40,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var br = Math.sin((el / 2.40) * Math.PI * 2);
      b('hips', 4, -14, -4, w);
      b('spine', 6 + 2 * br, 10, 4, w);
      b('chest', 4 + 2 * br, 8, 4, w);
      b('neck', -2, -4, 0, w);
      b('head', -4 - 1.5 * br, -6, -4, w);
      b('rightUpperArm', -70 - 42 + 2 * br, -16, 5 - 16, w);
      b('rightLowerArm', 0, 0, 15 + 94, w);
      b('leftUpperArm', -72 - 34 + 2 * br, 16, -6 - 24, w);
      b('leftLowerArm', 0, 0, -14 - 84, w);
      b('leftUpperLeg', -12, 0, 8, w);
      b('rightUpperLeg', -8, 0, -8, w);
      b('leftLowerLeg', 2 + 20, 0, 0, w);
      b('rightLowerLeg', 2 + 16, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.04 + 0.008 * br) * w;
      }
    }},

  // === チェーンソー ===
  { id:'cs_rev_up', label:'【チェーンソー】エンジン始動・ふかし', loop:false, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var hold = tv(el, [[0,0],[0.20,1],[0.96,1],[1.10,0]]);
      var pull = tv(el, [[0.22,0],[0.36,1],[0.52,0],[0.62,0],[0.76,1],[0.94,0]]);
      var rev  = tv(el, [[0.92,0],[1.14,1],[1.48,1],[1.80,0]]);
      var vib  = Math.sin(el * 48) * rev;
      b('hips', 8 * hold - 6 * rev, -10 * pull, 0, w);
      b('spine', 14 * hold - 10 * rev + 1.5 * vib, -12 * pull, 0, w);
      b('chest', 10 * hold - 8 * rev + 1.5 * vib, -10 * pull, 0, w);
      b('head', 6 * hold - 12 * rev + 2 * vib, 10 * pull, -4 * pull, w);
      b('rightUpperArm', -70 - 22 * hold - 62 * rev + 2 * vib, -14 * hold, 5 + 12 * hold - 18 * rev, w);
      b('rightLowerArm', 0, 0, 15 + 68 * hold + 12 * rev, w);
      b('leftUpperArm', -72 - 18 * hold + 24 * pull - 48 * rev + 2 * vib, 14 * hold, -6 - 16 * hold + 42 * pull + 16 * rev, w);
      b('leftLowerArm', 0, 0, -14 - 66 * hold + 34 * pull - 32 * rev, w);
      b('leftUpperLeg', -16 * (hold + rev), 0, 6 * (hold + rev), w);
      b('rightUpperLeg', -10 * (hold + rev), 0, -6 * (hold + rev), w);
      b('leftLowerLeg', 2 + 28 * (hold + rev), 0, 0, w);
      b('rightLowerLeg', 2 + 20 * (hold + rev), 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.05 * (hold + rev) * w;
      }
    }},

  { id:'cs_saw_rush', label:'【チェーンソー】突進ゴリ押し斬り', loop:false, duration:1.65,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var prep = tv(el, [[0,0],[0.24,1],[0.42,0]]);
      var rush = tv(el, [[0.34,0],[0.54,1],[1.28,1],[1.65,0]]);
      var vib  = Math.sin(el * 52) * rush;
      b('hips', 10 * prep + 16 * rush, -14 * prep + 10 * rush, 0, w);
      b('spine', 16 * prep + 24 * rush + 1.5 * vib, -8 * prep + 6 * rush, 0, w);
      b('chest', 12 * prep + 16 * rush + 1.5 * vib, -6 * prep + 4 * rush, 0, w);
      b('neck', -6 * prep - 10 * rush, 0, 0, w);
      b('head', -10 * prep - 14 * rush + 2 * vib, 6 * prep, 0, w);
      b('rightUpperArm', -70 - 16 * prep - 42 * rush + 3 * vib, -12 * rush, 5 + 14 * prep + 14 * rush, w);
      b('rightLowerArm', 0, 0, 15 + 68 * prep + 22 * rush + 3 * vib, w);
      b('leftUpperArm', -72 - 16 * prep - 42 * rush + 3 * vib, 12 * rush, -6 - 14 * prep - 14 * rush, w);
      b('leftLowerArm', 0, 0, -14 - 68 * prep - 22 * rush - 3 * vib, w);
      b('leftUpperLeg', -24 * prep - 34 * rush, 0, 6 * rush, w);
      b('rightUpperLeg', 10 * prep + 24 * rush, 0, -6 * rush, w);
      b('leftLowerLeg', 2 + 40 * prep + 52 * rush, 0, 0, w);
      b('rightLowerLeg', 2 + 18 * prep + 16 * rush, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.06 * prep - 0.09 * rush) * w;
        hips.obj.position.z += (-0.04 * prep + 0.34 * rush) * w;
      }
    }},

  { id:'cs_idle_loop', label:'【チェーンソー】アイドリング振動構え（ループ）', loop:true, duration:1.40,
    fn:function(el, w, c){
      var b = c.blend, hips = c.bones.hips;
      var p = (el / 1.40) * Math.PI * 2;
      var br = Math.sin(p);
      var vib = Math.sin(10 * p);
      b('hips', 8, 12, 0, w);
      b('spine', 14 + 1.5 * br + 0.8 * vib, -8, 0, w);
      b('chest', 10 + 1.5 * br + 0.8 * vib, -6, 0, w);
      b('neck', -6, 0, 0, w);
      b('head', -10 - br + vib, -4, 0, w);
      b('rightUpperArm', -70 - 28 + 1.5 * vib, -14, 5 + 12, w);
      b('rightLowerArm', 0, 0, 15 + 62 + 1.5 * vib, w);
      b('leftUpperArm', -72 - 26 + 1.5 * vib, 14, -6 - 14, w);
      b('leftLowerArm', 0, 0, -14 - 62 - 1.5 * vib, w);
      b('leftUpperLeg', -20, 0, 6, w);
      b('rightUpperLeg', 14, 0, -6, w);
      b('leftLowerLeg', 2 + 30, 0, 0, w);
      b('rightLowerLeg', 2 + 16, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.05 + 0.005 * br) * w;
      }
    }}
]);

})(window.VRMViewer = window.VRMViewer || {});