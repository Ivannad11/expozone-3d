import * as THREE from 'three';
import { StandMaterials } from '../materials';
import {
  createCrestAndLogoTexture,
  createTouchTableBezelTexture,
} from '../textures';
import { Lang } from '../../data/standData';

export interface PowerPlantModelHandle {
  group: THREE.Group;
  update: (time: number) => void;
  setLang: (lang: Lang) => void;
  dispose: () => void;
}

/**
 * Builds the sleek angled Interactive Touch-Screen Stand ("экран на стойке")
 * presenting the Kazan CHP-3 (Казанская ТЭЦ-3) scale model digitally for АО «ТГК-16».
 */
export function createPowerPlantModel(
  mats: StandMaterials,
  maxAnisotropy: number,
): PowerPlantModelHandle {
  const group = new THREE.Group();
  group.name = 'TGC_16_Kazan_CHP3_TouchStand';

  const disposables: Array<{ dispose: () => void }> = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    disposables.push(g);
    return g;
  };

  const pedH = 0.92;
  const screenW = 1.32;
  const screenD = 0.82;

  // 1. Warm LED Base Plinth
  const plinthMesh = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.9, 0.036, 0.54)),
    mats.warmLed,
  );
  plinthMesh.position.y = 0.018;
  group.add(plinthMesh);

  // 2. Clean Gallery-White Architectural Pedestal Column
  const pedestal = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.82, pedH, 0.46)),
    mats.glossyWhite,
  );
  pedestal.position.y = pedH / 2 + 0.03;
  pedestal.castShadow = true;
  pedestal.receiveShadow = true;
  group.add(pedestal);

  const sideTrimL = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.03, pedH + 0.02, 0.48)),
    mats.brushedGold,
  );
  sideTrimL.position.set(-0.42, pedH / 2 + 0.03, 0);
  const sideTrimR = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.03, pedH + 0.02, 0.48)),
    mats.brushedGold,
  );
  sideTrimR.position.set(0.42, pedH / 2 + 0.03, 0);
  group.add(sideTrimL, sideTrimR);

  // Front Nameplate
  let nameplateTex = createCrestAndLogoTexture({
    width: 1024,
    height: 256,
    bg: '#ECE9E0',
    crestColor: '#B89763',
    wordmarkColor: '#682B1F',
    subColor: '#4A433D',
    title: 'АО «ТГК-16»',
    subtitle: 'ИНТЕРАКТИВНЫЙ МАКЕТ ТЭЦ-3',
    maxAnisotropy,
  });
  const nameplateMat = new THREE.MeshStandardMaterial({
    map: nameplateTex,
    roughness: 0.35,
    metalness: 0.08,
  });
  const nameplateMesh = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(0.74, 0.18)),
    nameplateMat,
  );
  nameplateMesh.position.set(0, 0.48, 0.235);
  group.add(nameplateMesh);
  disposables.push(nameplateMat, nameplateTex);

  // 3. Angled Capacitive Touch-Screen Display Housing ("экран на стойке")
  const displayPivot = new THREE.Group();
  displayPivot.position.set(0, pedH + 0.06, 0.02);
  displayPivot.rotation.x = 0.56; // ~32 deg visitor-facing ergonomic tilt
  group.add(displayPivot);

  const bezelMesh = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(screenW + 0.06, 0.052, screenD + 0.06)),
    mats.darkSteel,
  );
  bezelMesh.castShadow = true;
  bezelMesh.receiveShadow = true;
  displayPivot.add(bezelMesh);

  const goldBezelTrim = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(screenW + 0.075, 0.016, screenD + 0.075)),
    mats.brushedGold,
  );
  goldBezelTrim.position.y = -0.02;
  displayPivot.add(goldBezelTrim);

  let touchScreenTex = createTouchTableBezelTexture('chp3', 'ru', maxAnisotropy);
  const touchScreenMat = new THREE.MeshStandardMaterial({
    map: touchScreenTex,
    emissive: new THREE.Color('#CBE8DF'),
    emissiveMap: touchScreenTex,
    emissiveIntensity: 0.34,
    roughness: 0.14,
    metalness: 0.06,
  });
  const screenMesh = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(screenW, screenD)),
    touchScreenMat,
  );
  screenMesh.rotation.x = -Math.PI / 2;
  screenMesh.position.y = 0.028;
  displayPivot.add(screenMesh);
  disposables.push(touchScreenMat, touchScreenTex);

  return {
    group,
    update: (_time: number) => {
      // Interactive display stays crisp without unnecessary per-frame allocations
    },
    setLang: (lang: Lang) => {
      nameplateTex.dispose();
      nameplateTex = createCrestAndLogoTexture({
        width: 1024,
        height: 256,
        bg: '#ECE9E0',
        crestColor: '#B89763',
        wordmarkColor: '#682B1F',
        subColor: '#4A433D',
        title: lang === 'ru' ? 'АО «ТГК-16»' : 'TGC-16',
        subtitle: lang === 'ru' ? 'ИНТЕРАКТИВНЫЙ МАКЕТ ТЭЦ-3' : 'INTERACTIVE CHP-3 SCREEN',
        maxAnisotropy,
      });
      nameplateMat.map = nameplateTex;
      nameplateMat.needsUpdate = true;

      touchScreenTex.dispose();
      touchScreenTex = createTouchTableBezelTexture('chp3', lang, maxAnisotropy);
      touchScreenMat.map = touchScreenTex;
      touchScreenMat.emissiveMap = touchScreenTex;
      touchScreenMat.needsUpdate = true;
    },
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
