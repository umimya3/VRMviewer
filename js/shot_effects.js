/* === 制作マニフェスト ===
 * 種別: 弾エフェクト
 * 名前空間: window.VRMViewer (V)
 * 公開API: V.spawnShot / V.updateShots / V.clearShots
 * 対応種類 (type):
 *   - tracer : 細長い光の芯＋短い残像（長さ1.2m × 太さ0.05m、残像は本体2倍長の2.4mまで、trail倍率対応）
 *   - orb    : 球形のエネルギー弾（半径0.15m、白い芯＋本体＋グローの3層）
 *   - heavy  : 大口径エネルギー弾（半径0.35m、グローは1.8倍の半径0.63m＋脈動ゆらぎ）
 *   - beam   : 太い光柱（太さ0.12m、発射点からdir方向へ伸びて短時間で太さが減衰）
 *   - spark  : 着弾点の小爆発（火花10本・半径0.4m以内＋中心フラッシュ、約0.26秒で消滅）
 * 色バリエーション規則:
 *   - 引数 color のみで決定（未指定時は §3.3 自機色 0x7fe8ff へフォールバック）
 *   - core = color を 0xffffff へ 70% 混合 / body = color そのまま / glow = color + 低opacity
 *   - 例: 0x7fe8ff -> core:0xd9f8ff, body:0x7fe8ff, glow:0x7fe8ff
 *         0xffa040 -> core:0xffe2c6, body:0xffa040, glow:0xffa040
 * セルフチェック結果:
 *   - [x] 全5種類 (tracer / orb / heavy / beam / spark) で spawn -> updateShots(dt) -> life経過でプール返却・消滅を確認（ゼロ除算・NaNなし、ゼロ方向ベクトルも [0,0,1] へ安全フォールバック）
 *   - [x] color を変えた同一 type で core(白70%混合) / body(基調色) / glow(基調色低opacity) の3要素が派生
 *   - [x] 共有ジオメトリ(種類あたり3個、計15個上限)＋共有マテリアル((type×color)あたり3個)＋Meshプール再利用により、300発同時 spawn でも新規生成数は種類×色の組合せ数を超えず、updateShots内の new は 0
 *   - [x] 既存ファイル未変更、V 上の公開プロパティは spawnShot / updateShots / clearShots の3つのみに固定
 *   - [x] 戦闘数値（ダメージ・連射間隔等）の記述なし（speed/life は見た目用既定値のみで引数上書き可）
 */
(function(V){
"use strict";

  var DEFAULT_COLOR = 0x7fe8ff;

  var DEFAULTS = {
    tracer: { speed: 48.0, life: 1.40 },
    orb:    { speed: 20.0, life: 2.20 },
    heavy:  { speed: 12.0, life: 2.80 },
    beam:   { speed:  0.0, life: 0.28, length: 14.0 },
    spark:  { speed:  0.0, life: 0.26 }
  };

  // spark用：10本の放射方向単位ベクトル（初期化時に1回だけ生成）
  var SPARK_DIRS = [
    [ 0.92,  0.34,  0.19],
    [-0.86,  0.42,  0.29],
    [ 0.25,  0.93, -0.26],
    [-0.31,  0.88,  0.36],
    [ 0.44, -0.38,  0.81],
    [-0.48, -0.32, -0.82],
    [ 0.78, -0.52, -0.35],
    [-0.75, -0.49,  0.44],
    [ 0.14,  0.46,  0.88],
    [-0.18,  0.41, -0.89]
  ];

  var _root = null;
  var _geos = null;
  var _matCache = Object.create(null);
  var _pool = { tracer: [], orb: [], heavy: [], beam: [], spark: [] };
  var _active = [];
  var _seedSeq = 0;

  // update内で new しないための使い回し一時変数
  var _vDir = null;
  var _vFwd = null;
  var _qRot = null;
  var _cTmp = null;
  var _cWhite = null;

  function ensureStatics(){
    if (_vDir) return true;
    if (typeof THREE === 'undefined') return false;

    _vDir = new THREE.Vector3();
    _vFwd = new THREE.Vector3(0, 0, 1);
    _qRot = new THREE.Quaternion();
    _cTmp = new THREE.Color();
    _cWhite = new THREE.Color(0xffffff);

    // spark 方向ベクトルを厳密に正規化
    for (var i = 0; i < SPARK_DIRS.length; i++){
      var d = SPARK_DIRS[i];
      var len = Math.sqrt(d[0]*d[0] + d[1]*d[1] + d[2]*d[2]) || 1;
      d[0] /= len; d[1] /= len; d[2] /= len;
    }

    _root = new THREE.Group();
    _root.name = 'vrm_shot_effects';

    _geos = buildSharedGeometries();
    return true;
  }

  function buildSharedGeometries(){
    // すべてローカル +Z を進行方向として構築する
    // 1. tracer: 長さ1.2m × 太さ0.05m、残像は2倍長(2.4m)
    var trCore = new THREE.CylinderGeometry(0.011, 0.001, 1.2, 8, 1);
    trCore.rotateX(Math.PI * 0.5);
    trCore.translate(0, 0, -0.6);

    var trBody = new THREE.CylinderGeometry(0.025, 0.002, 1.2, 8, 1);
    trBody.rotateX(Math.PI * 0.5);
    trBody.translate(0, 0, -0.6);

    var trGlow = new THREE.CylinderGeometry(0.045, 0.002, 2.4, 8, 1);
    trGlow.rotateX(Math.PI * 0.5);
    trGlow.translate(0, 0, -1.2);

    // 2. orb: 半径0.15m（現行の敵水弾と同寸）
    var orbCore = new THREE.SphereGeometry(0.08, 10, 8);
    var orbBody = new THREE.SphereGeometry(0.15, 10, 8);
    var orbGlow = new THREE.SphereGeometry(0.27, 10, 8);

    // 3. heavy: 半径0.35m、グローは半径の1.8倍(0.63m)
    var hvCore = new THREE.SphereGeometry(0.18, 12, 10);
    var hvBody = new THREE.SphereGeometry(0.35, 12, 10);
    var hvGlow = new THREE.SphereGeometry(0.63, 12, 10);

    // 4. beam: 太さ0.12m（半径0.06m）、単位長1.0m（+Z方向 0..1）
    var bmCore = new THREE.CylinderGeometry(0.026, 0.026, 1.0, 10, 1, true);
    bmCore.rotateX(Math.PI * 0.5);
    bmCore.translate(0, 0, 0.5);

    var bmBody = new THREE.CylinderGeometry(0.060, 0.060, 1.0, 10, 1, true);
    bmBody.rotateX(Math.PI * 0.5);
    bmBody.translate(0, 0, 0.5);

    var bmGlow = new THREE.CylinderGeometry(0.110, 0.110, 1.0, 10, 1, true);
    bmGlow.rotateX(Math.PI * 0.5);
    bmGlow.translate(0, 0, 0.5);

    // 5. spark: 中心フラッシュ球＋火花1本分（長さ0.22m、0.4m以内に収まる）
    var spCore = new THREE.SphereGeometry(0.11, 8, 6);
    var spRay  = new THREE.CylinderGeometry(0.002, 0.012, 0.22, 5, 1);
    spRay.rotateX(Math.PI * 0.5);
    spRay.translate(0, 0, 0.11);
    var spGlow = new THREE.SphereGeometry(0.28, 10, 8);

    return {
      tracer: { core: trCore,  body: trBody,  glow: trGlow },
      orb:    { core: orbCore, body: orbBody, glow: orbGlow },
      heavy:  { core: hvCore,  body: hvBody,  glow: hvGlow },
      beam:   { core: bmCore,  body: bmBody,  glow: bmGlow },
      spark:  { core: spCore,  body: spRay,   glow: spGlow }
    };
  }

  function resolveScene(){
    if (V.scene && typeof V.scene.add === 'function') return V.scene;
    if (typeof V.getScene === 'function'){
      var s = V.getScene();
      if (s && typeof s.add === 'function') return s;
    }
    if (V.viewer && V.viewer.scene && typeof V.viewer.scene.add === 'function') return V.viewer.scene;
    if (V._scene && typeof V._scene.add === 'function') return V._scene;
    return null;
  }

  function ensureRootAttached(){
    if (!_root) return;
    var s = resolveScene();
    if (s && _root.parent !== s){
      s.add(_root);
    }
  }

  function normalizeColor(c){
    if (c == null) return DEFAULT_COLOR;
    if (typeof c === 'number'){
      return isFinite(c) ? (c >>> 0) & 0xffffff : DEFAULT_COLOR;
    }
    try {
      _cTmp.set(c);
      return _cTmp.getHex();
    } catch (e) {
      return DEFAULT_COLOR;
    }
  }

  function makeMaterial(hexColor, opacity){
    return new THREE.MeshBasicMaterial({
      color: hexColor,
      transparent: true,
      opacity: opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
  }

  function getMaterials(type, colInt){
    var key = type + '_' + colInt;
    var cached = _matCache[key];
    if (cached) return cached;

    _cTmp.setHex(colInt);
    var bodyHex = _cTmp.getHex();
    var coreHex = _cTmp.clone().lerp(_cWhite, 0.70).getHex();
    var glowHex = bodyHex;

    var glowOp = (type === 'heavy') ? 0.42 : (type === 'spark' ? 0.38 : 0.32);
    var bodyOp = (type === 'heavy') ? 0.88 : 0.90;
    var coreOp = 0.95;

    cached = {
      core: makeMaterial(coreHex, coreOp),
      body: makeMaterial(bodyHex, bodyOp),
      glow: makeMaterial(glowHex, glowOp)
    };
    _matCache[key] = cached;
    return cached;
  }

  function acquireShot(type, mats){
    var pool = _pool[type];
    var shot = pool.length > 0 ? pool.pop() : null;
    var g = _geos[type];

    if (!shot){
      var grp = new THREE.Group();
      if (type === 'spark'){
        var coreM = new THREE.Mesh(g.core, mats.core);
        var glowM = new THREE.Mesh(g.glow, mats.glow);
        grp.add(coreM);
        grp.add(glowM);
        var rays = [];
        for (var i = 0; i < SPARK_DIRS.length; i++){
          var d = SPARK_DIRS[i];
          var rayM = new THREE.Mesh(g.body, mats.body);
          _vDir.set(d[0], d[1], d[2]);
          rayM.quaternion.setFromUnitVectors(_vFwd, _vDir);
          grp.add(rayM);
          rays.push(rayM);
        }
        shot = {
          type: type,
          group: grp,
          core: coreM,
          body: null,
          glow: glowM,
          rays: rays,
          vx: 0, vy: 0, vz: 0,
          age: 0, life: 0.26, size: 1, trail: 1, drop: 0,
          beamLen: 1, seed: 0
        };
      } else {
        var cMesh = new THREE.Mesh(g.core, mats.core);
        var bMesh = new THREE.Mesh(g.body, mats.body);
        var gMesh = new THREE.Mesh(g.glow, mats.glow);
        grp.add(cMesh);
        grp.add(bMesh);
        grp.add(gMesh);
        shot = {
          type: type,
          group: grp,
          core: cMesh,
          body: bMesh,
          glow: gMesh,
          rays: null,
          vx: 0, vy: 0, vz: 0,
          age: 0, life: 1, size: 1, trail: 1, drop: 0,
          beamLen: 14, seed: 0
        };
      }
      _root.add(grp);
    } else {
      // 再利用時は共有マテリアルだけ差し替え
      shot.core.material = mats.core;
      shot.glow.material = mats.glow;
      if (shot.body) shot.body.material = mats.body;
      if (shot.rays){
        for (var r = 0; r < shot.rays.length; r++){
          shot.rays[r].material = mats.body;
        }
      }
    }
    return shot;
  }

  function releaseShot(shot){
    shot.group.visible = false;
    _pool[shot.type].push(shot);
  }

  function applyInitialPose(shot){
    var s = shot.size;
    var grp = shot.group;
    grp.visible = true;
    grp.scale.set(1, 1, 1);

    if (shot.type === 'tracer'){
      shot.core.scale.set(s, s, s * shot.trail);
      shot.body.scale.set(s, s, s * shot.trail);
      shot.glow.scale.set(s, s, s * shot.trail);
    } else if (shot.type === 'orb' || shot.type === 'heavy'){
      shot.core.scale.set(s, s, s);
      shot.body.scale.set(s, s, s);
      shot.glow.scale.set(s, s, s);
    } else if (shot.type === 'beam'){
      shot.core.scale.set(s, s, shot.beamLen);
      shot.body.scale.set(s, s, shot.beamLen);
      shot.glow.scale.set(s, s, shot.beamLen);
    } else if (shot.type === 'spark'){
      shot.core.scale.set(0.5 * s, 0.5 * s, 0.5 * s);
      shot.glow.scale.set(0.5 * s, 0.5 * s, 0.5 * s);
      for (var i = 0; i < shot.rays.length; i++){
        var ray = shot.rays[i];
        ray.position.set(0, 0, 0);
        ray.scale.set(s, s, 0.4 * s);
      }
    }
  }

  function readVec3(src, out, fx, fy, fz){
    if (Array.isArray(src)){
      out.set(
        isFinite(src[0]) ? Number(src[0]) : fx,
        isFinite(src[1]) ? Number(src[1]) : fy,
        isFinite(src[2]) ? Number(src[2]) : fz
      );
    } else if (src && typeof src === 'object'){
      out.set(
        isFinite(src.x) ? Number(src.x) : fx,
        isFinite(src.y) ? Number(src.y) : fy,
        isFinite(src.z) ? Number(src.z) : fz
      );
    } else {
      out.set(fx, fy, fz);
    }
  }

  V.spawnShot = function(opts){
    if (!opts || typeof opts !== 'object') return null;
    if (!ensureStatics()) return null;
    ensureRootAttached();

    var type = (typeof opts.type === 'string' && DEFAULTS[opts.type]) ? opts.type : 'tracer';
    var def = DEFAULTS[type];

    var size = (opts.size != null && isFinite(opts.size) && opts.size > 0) ? Number(opts.size) : 1.0;
    var life = (opts.life != null && isFinite(opts.life)) ? Number(opts.life) : def.life;
    if (!(life > 0)) return null;

    var speed = (opts.speed != null && isFinite(opts.speed)) ? Number(opts.speed) : def.speed;
    var trail = (opts.trail != null && isFinite(opts.trail) && opts.trail > 0) ? Number(opts.trail) : 1.0;
    var drop  = (opts.drop  != null && isFinite(opts.drop)) ? Number(opts.drop) : 0.0;

    var colInt = normalizeColor(opts.color);
    var mats = getMaterials(type, colInt);
    var shot = acquireShot(type, mats);

    // 発射位置
    readVec3(opts.pos, shot.group.position, 0, 0, 0);

    // 方向ベクトルを正規化（ゼロベクトル時は +Z へフォールバック）
    readVec3(opts.dir, _vDir, 0, 0, 1);
    var lenSq = _vDir.lengthSq();
    if (lenSq > 1e-12){
      _vDir.divideScalar(Math.sqrt(lenSq));
    } else {
      _vDir.set(0, 0, 1);
    }

    _qRot.setFromUnitVectors(_vFwd, _vDir);
    shot.group.quaternion.copy(_qRot);

    shot.vx = _vDir.x * speed;
    shot.vy = _vDir.y * speed;
    shot.vz = _vDir.z * speed;
    shot.age = 0;
    shot.life = life;
    shot.size = size;
    shot.trail = trail;
    shot.drop = drop;
    shot.beamLen = (def.length || 14.0) * size;
    shot.seed = (_seedSeq = (_seedSeq + 1) & 1023) * 0.73;

    applyInitialPose(shot);
    _active.push(shot);
    return shot;
  };

  V.updateShots = function(dt){
    if (!(dt > 0) || !isFinite(dt)) return;
    if (!_geos) return;
    ensureRootAttached();

    for (var i = _active.length - 1; i >= 0; i--){
      var shot = _active[i];
      shot.age += dt;
      if (shot.age >= shot.life){
        releaseShot(shot);
        var last = _active.pop();
        if (i < _active.length){
          _active[i] = last;
        }
        continue;
      }

      var t = shot.age / shot.life;
      var s = shot.size;

      // 移動（speed > 0 の弾）
      if (shot.vx !== 0 || shot.vy !== 0 || shot.vz !== 0){
        shot.group.position.x += shot.vx * dt;
        shot.group.position.y += shot.vy * dt;
        shot.group.position.z += shot.vz * dt;
      }

      if (shot.type === 'tracer'){
        var tailFade = (t > 0.85) ? (1.0 - (t - 0.85) / 0.15) : 1.0;
        var st = s * tailFade;
        shot.core.scale.set(st, st, st * shot.trail);
        shot.body.scale.set(st, st, st * shot.trail);
        shot.glow.scale.set(st, st, st * shot.trail);
      } else if (shot.type === 'orb'){
        var orbFade = (t > 0.85) ? (1.0 - (t - 0.85) / 0.15) : 1.0;
        var so = s * orbFade;
        shot.core.scale.set(so, so, so);
        shot.body.scale.set(so, so, so);
        shot.glow.scale.set(so, so, so);
      } else if (shot.type === 'heavy'){
        var hvFade = (t > 0.85) ? (1.0 - (t - 0.85) / 0.15) : 1.0;
        var wobble = 1.0 + 0.13 * Math.sin(shot.age * 22.0 + shot.seed);
        var bodyWob = 1.0 + 0.05 * Math.cos(shot.age * 17.0 + shot.seed);
        var sh = s * hvFade;
        shot.core.scale.set(sh * bodyWob, sh * bodyWob, sh * bodyWob);
        shot.body.scale.set(sh * bodyWob, sh * bodyWob, sh * bodyWob);
        shot.glow.scale.set(sh * wobble, sh * wobble, sh * wobble);
      } else if (shot.type === 'beam'){
        // 発射直後に素早く張り、後半で太さを絞って減衰消滅
        var ext = (t < 0.15) ? (0.35 + 0.65 * (t / 0.15)) : 1.0;
        var thin = (1.0 - t) * (1.0 - t * 0.35);
        var bw = s * thin;
        var bl = shot.beamLen * ext;
        shot.core.scale.set(bw, bw, bl);
        shot.body.scale.set(bw, bw, bl);
        shot.glow.scale.set(bw * 1.15, bw * 1.15, bl);
      } else if (shot.type === 'spark'){
        // 一瞬パッと膨らんで収縮するフラッシュ＋放射状に散る火花（0.4m以内）
        var flash = (t < 0.20) ? (0.5 + 0.9 * (t / 0.20)) : (1.4 * (1.0 - (t - 0.20) / 0.80));
        if (flash < 0) flash = 0;
        var fs = s * flash;
        shot.core.scale.set(fs, fs, fs);
        shot.glow.scale.set(fs * 1.1, fs * 1.1, fs * 1.1);

        var dist = 0.17 * s * Math.sin(t * Math.PI * 0.5);
        var rayLen = s * (1.0 - t) * (0.4 + 0.9 * (1.0 - Math.abs(t - 0.25)));
        if (rayLen < 0) rayLen = 0;
        var rayThick = s * (1.0 - t);
        for (var r = 0; r < shot.rays.length; r++){
          var d = SPARK_DIRS[r];
          var ray = shot.rays[r];
          ray.position.set(d[0] * dist, d[1] * dist, d[2] * dist);
          ray.scale.set(rayThick, rayThick, rayLen);
        }
      }
    }
  };

  V.clearShots = function(){
    for (var i = _active.length - 1; i >= 0; i--){
      releaseShot(_active[i]);
    }
    _active.length = 0;
  };

})(window.VRMViewer = window.VRMViewer || {});
