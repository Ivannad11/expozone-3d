import * as THREE from 'three';
import { StandMaterials } from '../materials';
import {
  createCrestAndLogoTexture,
  createTouchTableBezelTexture,
} from '../textures';
import { Lang } from '../../data/standData';

export interface RefineryModelHandle {
  group: THREE.Group;
  update: (time: number, dynamicLight: boolean) => void;
  setLang: (lang: Lang) => void;
  dispose: () => void;
}

/**
 * Builds the sleek angled Interactive Touch-Screen Stand ("экран на стойке")
 * presenting the 1150 x 800 mm TAIF-NK Oil Refinery model digitally without a glass hood.
 */
export function createRefineryModel(
  mats: StandMaterials,
  maxAnisotropy: number,
): RefineryModelHandle {
  const group = new THREE.Group();
  group.name = 'TAIF_NK_Refinery_TouchStand';

  const disposables: Array<{ dispose: () => void }> = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    disposables.push(g);
    return g;
  };

  const pedH = 0.92;
  const screenW = 1.24;
  const screenD = 0.78;

  // 1. Warm LED Ground Plinth
  const plinthMesh = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.84, 0.036, 0.54)),
    mats.warmLed,
  );
  plinthMesh.position.y = 0.018;
  group.add(plinthMesh);

  // 2. Sculptural Pedestal Column (emerald core + gallery white side blades)
  const pedestal = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.76, pedH, 0.46)),
    mats.emeraldBrand,
  );
  pedestal.position.y = pedH / 2 + 0.03;
  pedestal.castShadow = true;
  pedestal.receiveShadow = true;
  group.add(pedestal);

  const sideTrimL = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.03, pedH + 0.02, 0.48)),
    mats.brushedGold,
  );
  sideTrimL.position.set(-0.39, pedH / 2 + 0.03, 0);
  const sideTrimR = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.03, pedH + 0.02, 0.48)),
    mats.brushedGold,
  );
  sideTrimR.position.set(0.39, pedH / 2 + 0.03, 0);
  group.add(sideTrimL, sideTrimR);

  // Front Nameplate on Pedestal
  let nameplateTex = createCrestAndLogoTexture({
    width: 1024,
    height: 256,
    bg: '#004E3E',
    crestColor: '#D4B37A',
    wordmarkColor: '#FFFFFF',
    subColor: '#D4B37A',
    title: 'АО «ТАИФ-НК»',
    subtitle: 'ИНТЕРАКТИВНЫЙ МАКЕТ НПЗ',
    maxAnisotropy,
  });
  const nameplateMat = new THREE.MeshStandardMaterial({
    map: nameplateTex,
    roughness: 0.35,
    metalness: 0.1,
  });
  const nameplateMesh = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(0.68, 0.17)),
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

  let touchScreenTex = createTouchTableBezelTexture('refinery', 'ru', maxAnisotropy);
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
    update: (time: number, dynamicLight: boolean) => {
      if (dynamicLight) {
        touchScreenMat.emissiveIntensity = 0.34 + Math.sin(time * 2.2) * 0.06;
      } else {
        touchScreenMat.emissiveIntensity = 0.34;
      }
    },
    setLang: (lang: Lang) => {
      nameplateTex.dispose();
      nameplateTex = createCrestAndLogoTexture({
        width: 1024,
        height: 256,
        bg: '#004E3E',
        crestColor: '#D4B37A',
        wordmarkColor: '#FFFFFF',
        subColor: '#D4B37A',
        title: lang === 'ru' ? 'АО «ТАИФ-НК»' : 'TAIF-NK',
        subtitle: lang === 'ru' ? 'ИНТЕРАКТИВНЫЙ МАКЕТ НПЗ' : 'INTERACTIVE REFINERY SCREEN',
        maxAnisotropy,
      });
      nameplateMat.map = nameplateTex;
      nameplateMat.needsUpdate = true;

      touchScreenTex.dispose();
      touchScreenTex = createTouchTableBezelTexture('refinery', lang, maxAnisotropy);
      touchScreenMat.map = touchScreenTex;
      touchScreenMat.emissiveMap = touchScreenTex;
      touchScreenMat.needsUpdate = true;
    },
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
