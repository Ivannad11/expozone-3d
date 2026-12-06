import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { Lang, LightingMode, ZONE_SPECS, ZoneId } from '../data/standData';
import { createStandMaterials } from '../three/materials';
import { createTaifStandScene, StandSceneHandle } from '../three/models/standBuilder';

interface StandViewportProps {
  activeZone: ZoneId;
  lang: Lang;
  lightingMode: LightingMode;
  autoOrbit: boolean;
  utilityCutaway: boolean;
  zoneOverlay: boolean;
  onSelectZone: (zone: ZoneId) => void;
  onUserInteract: () => void;
}

// Pre-allocated math helpers outside render loop (Zero GC)
const _camPosTarget = new THREE.Vector3();
const _camLookTarget = new THREE.Vector3();
const _pointerNdc = new THREE.Vector2();

export function StandViewport({
  activeZone,
  lang,
  lightingMode,
  autoOrbit,
  utilityCutaway,
  zoneOverlay,
  onSelectZone,
  onUserInteract,
}: StandViewportProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  const langRef = useRef<Lang>(lang);
  const lightingRef = useRef<LightingMode>(lightingMode);
  const autoOrbitRef = useRef<boolean>(autoOrbit);
  const standHandleRef = useRef<StandSceneHandle | null>(null);
  const cameraGoalRef = useRef<{
    active: boolean;
    pos: [number, number, number];
    target: [number, number, number];
  }>({
    active: false,
    pos: ZONE_SPECS.overview.cameraPos,
    target: ZONE_SPECS.overview.cameraTarget,
  });

  const callbacksRef = useRef({ onSelectZone, onUserInteract });
  callbacksRef.current = { onSelectZone, onUserInteract };

  const lightsRef = useRef<{
    scene: THREE.Scene;
    hemi: THREE.HemisphereLight;
    key: THREE.DirectionalLight;
    rim: THREE.DirectionalLight;
    renderer: THREE.WebGLRenderer;
  } | null>(null);

  useEffect(() => {
    langRef.current = lang;
    standHandleRef.current?.setLang(lang);
  }, [lang]);

  useEffect(() => {
    lightingRef.current = lightingMode;
    const l = lightsRef.current;
    if (!l) return;
    if (lightingMode === 'expo') {
      l.scene.background = new THREE.Color('#111916');
      (l.scene.fog as THREE.FogExp2).color.set('#111916');
      l.scene.environmentIntensity = 0.48;
      l.hemi.intensity = 0.42;
      l.key.intensity = 1.08;
      l.rim.intensity = 0.42;
      l.renderer.toneMappingExposure = 0.86;
    } else if (lightingMode === 'evening') {
      l.scene.background = new THREE.Color('#090E0C');
      (l.scene.fog as THREE.FogExp2).color.set('#090E0C');
      l.scene.environmentIntensity = 0.28;
      l.hemi.intensity = 0.24;
      l.key.intensity = 0.62;
      l.rim.intensity = 0.62;
      l.renderer.toneMappingExposure = 0.74;
    } else {
      l.scene.background = new THREE.Color('#0C1311');
      (l.scene.fog as THREE.FogExp2).color.set('#0C1311');
      l.scene.environmentIntensity = 0.4;
      l.hemi.intensity = 0.34;
      l.key.intensity = 0.92;
      l.rim.intensity = 0.56;
      l.renderer.toneMappingExposure = 0.88;
    }
  }, [lightingMode]);

  useEffect(() => {
    autoOrbitRef.current = autoOrbit;
  }, [autoOrbit]);

  useEffect(() => {
    standHandleRef.current?.setUtilityCutaway(utilityCutaway);
  }, [utilityCutaway]);

  useEffect(() => {
    standHandleRef.current?.setZoneOverlayVisible(zoneOverlay);
  }, [zoneOverlay]);

  useEffect(() => {
    const spec = ZONE_SPECS[activeZone];
    cameraGoalRef.current = {
      active: true,
      pos: spec.cameraPos,
      target: spec.cameraTarget,
    };
    standHandleRef.current?.setActiveZone(activeZone === 'overview' ? null : activeZone);
  }, [activeZone]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.86;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#111916');
    scene.fog = new THREE.FogExp2('#111916', 0.018);

    // Calibrated Studio Environment Map (restrained intensity so white walls don't clip)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.48;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const getResponsiveFov = (aspect: number) =>
      aspect < 0.85 ? THREE.MathUtils.clamp(44 + (0.85 - aspect) * 32, 44, 56) : 44;

    const getPortraitPullback = (aspect: number) =>
      aspect < 0.9 ? THREE.MathUtils.clamp(0.92 / Math.max(aspect, 0.42), 1.0, 1.42) : 1.0;

    let currentAspect = Math.max(width / Math.max(height, 1), 0.35);
    const camera = new THREE.PerspectiveCamera(getResponsiveFov(currentAspect), currentAspect, 0.1, 120);
    {
      const initPull = getPortraitPullback(currentAspect);
      const [px, py, pz] = ZONE_SPECS.overview.cameraPos;
      const [tx, ty, tz] = ZONE_SPECS.overview.cameraTarget;
      camera.position.set(
        tx + (px - tx) * initPull,
        ty + (py - ty) * initPull,
        tz + (pz - tz) * initPull,
      );
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...ZONE_SPECS.overview.cameraTarget);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minPolarAngle = 0.12;
    controls.minDistance = 1.3;
    controls.maxDistance = 30;
    controls.panSpeed = 0.85;
    controls.rotateSpeed = 0.85;
    controls.zoomSpeed = 0.9;
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_PAN,
    };

    controls.addEventListener('start', () => {
      cameraGoalRef.current.active = false;
      callbacksRef.current.onUserInteract();
    });

    // Balanced 3-Point Architectural Lighting Rig (crisp shadows, zero overexposure)
    const hemi = new THREE.HemisphereLight('#C9DDD6', '#2E251D', 0.42);
    hemi.position.set(0, 18, 0);
    scene.add(hemi);

    const key = new THREE.DirectionalLight('#FFF1DA', 1.08);
    key.position.set(8, 12, 9);
    key.castShadow = !isSoftwareGl;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 36;
    const d = 9;
    key.shadow.camera.left = -d;
    key.shadow.camera.right = d;
    key.shadow.camera.top = d;
    key.shadow.camera.bottom = -d;
    key.shadow.bias = -0.0005;
    key.shadow.normalBias = 0.02;
    scene.add(key);

    const rim = new THREE.DirectionalLight('#86D1BF', 0.42);
    rim.position.set(-9, 8, -9);
    scene.add(rim);

    // Subtle overhead studio softboxes (calibrated to prevent glare)
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox1 = new THREE.RectAreaLight('#FFF4E0', 1.15, 5.5, 2.2);
      softbox1.position.set(0.2, 4.95, 0.2);
      softbox1.lookAt(0.2, 0, 0.2);
      scene.add(softbox1);

      const softbox2 = new THREE.RectAreaLight('#D8F7EE', 0.65, 4.5, 1.5);
      softbox2.position.set(0.5, 3.8, -1.8);
      softbox2.lookAt(0.5, 1.5, -2.8);
      scene.add(softbox2);
    }

    lightsRef.current = { scene, hemi, key, rim, renderer };

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const materials = createStandMaterials(isSoftwareGl, maxAnisotropy);
    const standHandle = createTaifStandScene(materials, maxAnisotropy);
    standHandleRef.current = standHandle;
    scene.add(standHandle.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    let downX = 0;
    let downY = 0;
    let lastHoverCheck = 0;

    const updatePointerNdc = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const now = performance.now();
      if (now - lastHoverCheck < 50) return;
      lastHoverCheck = now;

      updatePointerNdc(e.clientX, e.clientY);
      raycaster.setFromCamera(_pointerNdc, camera);
      const hits = raycaster.intersectObjects(standHandle.clickables, false);
      if (hits.length > 0) {
        const zId = hits[0].object.userData.zoneId as ZoneId;
        standHandle.setHoveredZone(zId);
        renderer.domElement.style.cursor = 'pointer';
      } else {
        standHandle.setHoveredZone(null);
        renderer.domElement.style.cursor = 'grab';
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 10) return;

      updatePointerNdc(e.clientX, e.clientY);
      raycaster.setFromCamera(_pointerNdc, camera);
      const hits = raycaster.intersectObjects(standHandle.clickables, false);
      if (hits.length > 0) {
        const zId = hits[0].object.userData.zoneId as ZoneId;
        callbacksRef.current.onSelectZone(zId);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    let viewW = width;
    let viewH = height;

    const onResize = () => {
      if (!container) return;
      viewW = container.clientWidth || window.innerWidth;
      viewH = container.clientHeight || window.innerHeight;
      currentAspect = Math.max(viewW / Math.max(viewH, 1), 0.35);
      camera.aspect = currentAspect;
      camera.fov = getResponsiveFov(currentAspect);
      camera.updateProjectionMatrix();
      renderer.setSize(viewW, viewH);
    };
    window.addEventListener('resize', onResize);
    window.visualViewport?.addEventListener('resize', onResize);
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    resizeObserver?.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      const goal = cameraGoalRef.current;
      if (goal.active) {
        const pull = getPortraitPullback(currentAspect);
        _camLookTarget.set(goal.target[0], goal.target[1], goal.target[2]);
        _camPosTarget.set(
          goal.target[0] + (goal.pos[0] - goal.target[0]) * pull,
          goal.target[1] + (goal.pos[1] - goal.target[1]) * pull,
          goal.target[2] + (goal.pos[2] - goal.target[2]) * pull,
        );

        const dampAlpha = 4.6;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _camPosTarget.x, dampAlpha, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _camPosTarget.y, dampAlpha, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _camPosTarget.z, dampAlpha, delta);

        controls.target.x = THREE.MathUtils.damp(controls.target.x, _camLookTarget.x, dampAlpha, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _camLookTarget.y, dampAlpha, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _camLookTarget.z, dampAlpha, delta);

        if (
          camera.position.distanceTo(_camPosTarget) < 0.04 &&
          controls.target.distanceTo(_camLookTarget) < 0.04
        ) {
          goal.active = false;
        }
      }

      controls.autoRotate = autoOrbitRef.current && !isSoftwareGl;
      controls.autoRotateSpeed = 0.65;
      controls.update();

      standHandle.update(elapsed, langRef.current, lightingRef.current === 'dynamic');

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      window.visualViewport?.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      standHandle.dispose();
      materials.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0B1210]">
      <div ref={mountRef} className="absolute inset-0 touch-pan-none" />

      {contextLost && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#0B1210]/95 p-6 text-center">
          <div className="max-w-md rounded-2xl border border-[#C5A267]/40 bg-[#121C19] p-6">
            <h2 className="font-display text-lg font-bold text-[#F4F3EE]">
              {lang === 'ru' ? 'Восстановление 3D-рендеринга' : 'Restoring 3D Viewport'}
            </h2>
            <p className="mt-2 text-sm text-[#B8C4BF]">
              {lang === 'ru'
                ? 'Контекст WebGL был временно приостановлен устройством. Перезагрузите страницу при необходимости.'
                : 'WebGL context was temporarily suspended by the device. Refresh the page if needed.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
