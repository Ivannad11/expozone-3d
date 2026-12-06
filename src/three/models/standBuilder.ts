import * as THREE from 'three';
import { BRAND_COLORS, Lang, PRODUCT_SAMPLES, ZoneId } from '../../data/standData';
import { StandMaterials } from '../materials';
import {
  createCanopyTexture,
  createContactShadowTexture,
  createCrestAndLogoTexture,
  createDynamicVideoWall,
  createMainReceptionTexture,
  createTgc16WallTexture,
  createZoneTvTexture,
} from '../textures';
import { createRefineryModel } from './refineryModel';
import { createPowerPlantModel } from './powerPlantModel';

export interface StandSceneHandle {
  root: THREE.Group;
  clickables: THREE.Object3D[];
  update: (time: number, lang: Lang, dynamicLight: boolean) => void;
  setLang: (lang: Lang) => void;
  setActiveZone: (zone: ZoneId | null) => void;
  setHoveredZone: (zone: ZoneId | null) => void;
  setUtilityCutaway: (open: boolean) => void;
  setZoneOverlayVisible: (visible: boolean) => void;
  dispose: () => void;
}

/**
 * Helper to create a rounded-rectangle Shape centered at (0, 0).
 */
function createRoundedRectShape(w: number, d: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hd = d / 2;
  s.moveTo(-hw + r, -hd);
  s.lineTo(hw - r, -hd);
  s.quadraticCurveTo(hw, -hd, hw, -hd + r);
  s.lineTo(hw, hd - r);
  s.quadraticCurveTo(hw, hd, hw - r, hd);
  s.lineTo(-hw + r, hd);
  s.quadraticCurveTo(-hw, hd, -hw, hd - r);
  s.lineTo(-hw, -hd + r);
  s.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  return s;
}

/**
 * Builds an ergonomic designer armchair (3+ parts: pedestal base, seat cushion, curved shell backrest).
 */
function createDesignerChair(
  mats: StandMaterials,
  fabricMat: THREE.Material,
  disposables: Array<{ dispose: () => void }>,
): THREE.Group {
  const chair = new THREE.Group();
  const legMat = mats.brushedGold;

  // 4 tapered legs
  const legGeo = new THREE.CylinderGeometry(0.012, 0.008, 0.4, 8);
  disposables.push(legGeo);
  [
    [-0.15, -0.15],
    [0.15, -0.15],
    [-0.15, 0.15],
    [0.15, 0.15],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(legGeo, legMat);
    leg.position.set(lx, 0.2, lz);
    leg.castShadow = true;
    chair.add(leg);
  });

  // Upholstered seat (sleek, airy silhouette)
  const seatGeo = new THREE.CylinderGeometry(0.22, 0.2, 0.085, 20);
  disposables.push(seatGeo);
  const seat = new THREE.Mesh(seatGeo, fabricMat);
  seat.position.y = 0.42;
  seat.castShadow = true;
  chair.add(seat);

  // Curved wraparound backrest
  const backGeo = new THREE.CylinderGeometry(0.23, 0.22, 0.3, 20, 1, true, Math.PI * 0.68, Math.PI * 0.64);
  disposables.push(backGeo);
  const backMat = (fabricMat as THREE.MeshPhysicalMaterial).clone();
  backMat.side = THREE.DoubleSide;
  disposables.push(backMat);
  const back = new THREE.Mesh(backGeo, backMat);
  back.position.y = 0.59;
  back.castShadow = true;
  chair.add(back);

  return chair;
}

/**
 * Builds a round European negotiation table (brass pedestal + glossy white top).
 */
function createMeetingTable(
  mats: StandMaterials,
  disposables: Array<{ dispose: () => void }>,
): THREE.Group {
  const t = new THREE.Group();
  const baseGeo = new THREE.CylinderGeometry(0.23, 0.26, 0.024, 24);
  const colGeo = new THREE.CylinderGeometry(0.028, 0.034, 0.71, 14);
  const topGeo = new THREE.CylinderGeometry(0.41, 0.4, 0.03, 28);
  disposables.push(baseGeo, colGeo, topGeo);

  const base = new THREE.Mesh(baseGeo, mats.brushedGold);
  base.position.y = 0.012;
  const col = new THREE.Mesh(colGeo, mats.brushedGold);
  col.position.y = 0.365;
  const top = new THREE.Mesh(topGeo, mats.glossyWhite);
  top.position.y = 0.73;
  top.castShadow = true;
  top.receiveShadow = true;

  t.add(base, col, top);
  return t;
}

/**
 * Builds a bar stool for reception staff.
 */
function createBarStool(
  mats: StandMaterials,
  disposables: Array<{ dispose: () => void }>,
): THREE.Group {
  const s = new THREE.Group();
  const baseGeo = new THREE.CylinderGeometry(0.18, 0.2, 0.02, 18);
  const stemGeo = new THREE.CylinderGeometry(0.022, 0.026, 0.68, 12);
  const footGeo = new THREE.TorusGeometry(0.14, 0.009, 8, 20);
  const seatGeo = new THREE.CylinderGeometry(0.19, 0.18, 0.07, 18);
  const backGeo = new THREE.BoxGeometry(0.3, 0.16, 0.04);
  disposables.push(baseGeo, stemGeo, footGeo, seatGeo, backGeo);

  const base = new THREE.Mesh(baseGeo, mats.brushedGold);
  base.position.y = 0.01;
  const stem = new THREE.Mesh(stemGeo, mats.brushedGold);
  stem.position.y = 0.35;
  const foot = new THREE.Mesh(footGeo, mats.brushedGold);
  foot.rotation.x = Math.PI / 2;
  foot.position.y = 0.26;
  const seat = new THREE.Mesh(seatGeo, mats.taupeFabric);
  seat.position.y = 0.71;
  const back = new THREE.Mesh(backGeo, mats.taupeFabric);
  back.position.set(0, 0.82, -0.15);

  s.add(base, stem, foot, seat, back);
  return s;
}

/**
 * Builds an ultra-slim angled bilingual brochure rack (буклетница RU/EN) for TZ-required zones.
 */
function createBrochureStand(
  mats: StandMaterials,
  disposables: Array<{ dispose: () => void }>,
): THREE.Group {
  const b = new THREE.Group();
  const baseGeo = new THREE.BoxGeometry(0.28, 0.018, 0.24);
  const poleGeo = new THREE.CylinderGeometry(0.014, 0.014, 1.18, 10);
  const trayGeo = new THREE.BoxGeometry(0.25, 0.31, 0.016);
  const leafletGeo = new THREE.BoxGeometry(0.19, 0.25, 0.012);
  disposables.push(baseGeo, poleGeo, trayGeo, leafletGeo);

  const base = new THREE.Mesh(baseGeo, mats.brushedGold);
  base.position.y = 0.009;
  const pole = new THREE.Mesh(poleGeo, mats.brushedGold);
  pole.position.set(0, 0.6, -0.04);

  [0.7, 1.02].forEach((ty) => {
    const tray = new THREE.Mesh(trayGeo, mats.glassCase);
    tray.position.set(0, ty, 0.02);
    tray.rotation.x = -0.35;
    tray.castShadow = true;
    b.add(tray);

    const leaflet = new THREE.Mesh(leafletGeo, mats.emeraldBrand);
    leaflet.position.set(0, ty + 0.015, 0.036);
    leaflet.rotation.x = -0.35;
    b.add(leaflet);
  });

  b.add(base, pole);
  return b;
}

export function createTaifStandScene(
  mats: StandMaterials,
  maxAnisotropy: number,
): StandSceneHandle {
  const root = new THREE.Group();
  root.name = 'TAIF_Exhibition_Stand_Root';

  const disposables: Array<{ dispose: () => void }> = [];
  const clickables: THREE.Object3D[] = [];
  const zoneHighlights: Partial<Record<ZoneId, THREE.Mesh>> = {};
  const langUpdaters: Array<(lang: Lang) => void> = [];

  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const registerClickable = (
    size: [number, number, number],
    pos: [number, number, number],
    zoneId: ZoneId,
    rotY = 0,
  ) => {
    const proxyGeo = track(new THREE.BoxGeometry(size[0], size[1], size[2]));
    const proxyMat = track(new THREE.MeshBasicMaterial({ visible: false }));
    const proxy = new THREE.Mesh(proxyGeo, proxyMat);
    proxy.position.set(pos[0], pos[1], pos[2]);
    proxy.rotation.y = rotY;
    proxy.layers.set(1);
    proxy.userData.zoneId = zoneId;
    root.add(proxy);
    clickables.push(proxy);
  };

  // =========================================================================
  // 1. EXHIBITION HALL ENVIRONMENT & CONTACT GROUNDING
  // =========================================================================
  const hallFloorGeo = track(new THREE.PlaneGeometry(76, 76));
  const hallFloor = new THREE.Mesh(hallFloorGeo, mats.hallConcrete);
  hallFloor.rotation.x = -Math.PI / 2;
  hallFloor.position.y = -0.02;
  hallFloor.receiveShadow = true;
  root.add(hallFloor);

  // Subtle floor grid markings (polygonOffset prevents z-fighting)
  const gridHelper = new THREE.GridHelper(48, 48, 0x2f3b37, 0x222b28);
  gridHelper.position.y = -0.012;
  const gridMat = gridHelper.material as THREE.Material;
  gridMat.transparent = true;
  gridMat.opacity = 0.35;
  root.add(gridHelper);

  // Radial Contact Shadow beneath stand
  const shadowTex = track(createContactShadowTexture());
  const shadowMat = track(
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    }),
  );
  const contactPlane = new THREE.Mesh(
    track(new THREE.PlaneGeometry(13.2, 9.6)),
    shadowMat,
  );
  contactPlane.rotation.x = -Math.PI / 2;
  contactPlane.position.y = -0.005;
  root.add(contactPlane);

  // Overhead Kazan Expo ceiling truss hint (Y = 7.4m)
  const trussMat = mats.darkSteel;
  [-3.8, 0, 3.8].forEach((tz) => {
    const beam = new THREE.Mesh(track(new THREE.BoxGeometry(16, 0.16, 0.16)), trussMat);
    beam.position.set(0, 7.5, tz);
    root.add(beam);
  });

  // =========================================================================
  // 2. ROUNDED-CORNER PODIUM (10m x 7m = 70 m², NO SHARP CORNERS) + LED RIM
  // =========================================================================
  const podiumW = 10.0;
  const podiumD = 7.0;
  const podiumH = 0.11;
  const cornerR = 0.65;

  const podiumShape = createRoundedRectShape(podiumW, podiumD, cornerR);
  const podiumGeo = track(
    new THREE.ExtrudeGeometry(podiumShape, {
      depth: podiumH,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 3,
      curveSegments: 20,
    }),
  );
  podiumGeo.rotateX(Math.PI / 2);
  podiumGeo.translate(0, podiumH, 0);

  const podiumMesh = new THREE.Mesh(podiumGeo, mats.podiumTop);
  podiumMesh.receiveShadow = true;
  podiumMesh.castShadow = true;
  root.add(podiumMesh);

  // Continuous warm LED strip running around the rounded floor perimeter
  const ledShape = createRoundedRectShape(podiumW + 0.04, podiumD + 0.04, cornerR + 0.02);
  const ledHole = createRoundedRectShape(podiumW - 0.12, podiumD - 0.12, cornerR - 0.05);
  ledShape.holes.push(ledHole);
  const ledGeo = track(
    new THREE.ExtrudeGeometry(ledShape, {
      depth: 0.032,
      bevelEnabled: false,
      curveSegments: 20,
    }),
  );
  ledGeo.rotateX(Math.PI / 2);
  ledGeo.translate(0, 0.038, 0);
  const podiumLedRim = new THREE.Mesh(ledGeo, mats.warmLed);
  root.add(podiumLedRim);

  const floorY = podiumH + 0.015;

  // =========================================================================
  // 3. CLOSED UTILITY ROOM (20% = 2.86m x 1.96m = 5.6 m², Back-Left, exact 4.0m height)
  // =========================================================================
  const utilityGroup = new THREE.Group();
  utilityGroup.position.set(-3.24, floorY, -1.97);
  root.add(utilityGroup);

  const uW = 2.86;
  const uD = 1.96;
  const uH = 4.0;
  const wallThick = 0.1;

  // Back wall + Left wall (dark walnut exterior, flush with central oak wall & TGC-16 wall)
  const uBack = new THREE.Mesh(
    track(new THREE.BoxGeometry(uW, uH, wallThick)),
    mats.darkWalnut,
  );
  uBack.position.set(0, uH / 2, -uD / 2 + wallThick / 2);
  uBack.castShadow = true;
  utilityGroup.add(uBack);

  const uLeft = new THREE.Mesh(
    track(new THREE.BoxGeometry(wallThick, uH, uD - wallThick * 2)),
    mats.darkWalnut,
  );
  uLeft.position.set(-uW / 2 + wallThick / 2, uH / 2, 0);
  uLeft.castShadow = true;
  utilityGroup.add(uLeft);

  // Front & Right walls (can fade/slide away in Cutaway Mode!)
  const uCutawayShell = new THREE.Group();
  const uFront = new THREE.Mesh(
    track(new THREE.BoxGeometry(uW, uH, wallThick)),
    mats.darkWalnut,
  );
  uFront.position.set(0, uH / 2, uD / 2 - wallThick / 2);
  uFront.castShadow = true;

  // Flush door handle accent on front wall
  const doorFrame = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.86, 2.15, 0.02)),
    mats.darkSteel,
  );
  doorFrame.position.set(-0.7, 1.08, uD / 2 + 0.005);
  const doorHandle = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.03, 0.22, 0.04)),
    mats.brushedGold,
  );
  doorHandle.position.set(-0.36, 1.05, uD / 2 + 0.025);

  const uRight = new THREE.Mesh(
    track(new THREE.BoxGeometry(wallThick, uH, uD - wallThick * 2)),
    mats.darkWalnut,
  );
  uRight.position.set(uW / 2 - wallThick / 2, uH / 2, 0);
  uRight.castShadow = true;

  // Inset roof strictly inside the 4 walls (no coplanar top/edge Z-fighting!)
  const uRoof = new THREE.Mesh(
    track(new THREE.BoxGeometry(uW - wallThick * 2, 0.08, uD - wallThick * 2)),
    mats.darkSteel,
  );
  uRoof.position.set(0, uH - 0.06, 0);

  uCutawayShell.add(uFront, doorFrame, doorHandle, uRight, uRoof);
  utilityGroup.add(uCutawayShell);

  // Furnished Utility Room Interior (Fridge, Cooler, Coffee Machine, Microwave, Mirror, Shelf, Table+Chair)
  const fridge = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.62, 1.75, 0.62)),
    mats.stainlessSteel,
  );
  fridge.position.set(-0.98, 0.875, -0.55);
  utilityGroup.add(fridge);

  // Water cooler with blue bottle
  const coolerBody = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.34, 0.98, 0.34)),
    mats.galleryWhite,
  );
  coolerBody.position.set(-0.42, 0.49, -0.65);
  const bottleMat = track(
    new THREE.MeshPhysicalMaterial({ color: '#7DD3FC', transparent: true, opacity: 0.72, roughness: 0.1 }),
  );
  const coolerJug = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.13, 0.13, 0.42, 16)),
    bottleMat,
  );
  coolerJug.position.set(-0.42, 1.19, -0.65);
  utilityGroup.add(coolerBody, coolerJug);

  // Kitchenette counter + Microwave + Coffee Machine
  const counter = new THREE.Mesh(
    track(new THREE.BoxGeometry(1.1, 0.88, 0.56)),
    mats.galleryWhite,
  );
  counter.position.set(0.45, 0.44, -0.59);
  const microwave = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.46, 0.28, 0.34)),
    mats.darkSteel,
  );
  microwave.position.set(0.22, 1.02, -0.59);
  const coffeeMachine = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.32, 0.38, 0.34)),
    mats.darkSteel,
  );
  coffeeMachine.position.set(0.74, 1.07, -0.59);
  utilityGroup.add(counter, microwave, coffeeMachine);

  // Shelving rack for materials
  const shelfFrame = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.44, 1.9, 1.0)),
    mats.darkSteel,
  );
  shelfFrame.position.set(1.06, 0.95, 0.26);
  utilityGroup.add(shelfFrame);

  // Full-length wall mirror
  const mirrorMat = track(
    new THREE.MeshPhysicalMaterial({ color: '#E2E8F0', metalness: 0.98, roughness: 0.04 }),
  );
  const mirror = new THREE.Mesh(track(new THREE.BoxGeometry(0.02, 1.75, 0.6)), mirrorMat);
  mirror.position.set(-1.26, 1.05, 0.25);
  utilityGroup.add(mirror);

  // Small break table + chair
  const breakTable = createMeetingTable(mats, disposables);
  breakTable.scale.setScalar(0.75);
  breakTable.position.set(-0.15, 0, 0.22);
  const breakChair1 = createDesignerChair(mats, mats.taupeFabric, disposables);
  breakChair1.scale.setScalar(0.8);
  breakChair1.position.set(-0.55, 0, 0.22);
  breakChair1.rotation.y = Math.PI / 2;
  utilityGroup.add(breakTable, breakChair1);

  registerClickable([uW, uH, uD], [-3.24, floorY + uH / 2, -1.97], 'utility_room');

  // =========================================================================
  // 4. CENTRAL MAIN ELEMENT — ГРУППА КОМПАНИЙ ТАИФ
  // =========================================================================
  const centralGroup = new THREE.Group();
  centralGroup.position.set(0, floorY, 0);
  root.add(centralGroup);

  // A. Central Warm Oak Slatted Feature Wall (6.26m wide x 4.0m total flush with side wings)
  const centerWallX = 1.32;
  const centerWallZ = -2.85;
  const centerWallW = 6.26;
  const centerWallH = 3.6;

  const oakWall = new THREE.Mesh(
    track(new THREE.BoxGeometry(centerWallW, centerWallH, 0.2)),
    mats.warmOakSlat,
  );
  oakWall.position.set(centerWallX, centerWallH / 2, centerWallZ);
  oakWall.castShadow = true;
  oakWall.receiveShadow = true;
  centralGroup.add(oakWall);

  // Flush top architectural frieze (Y = 3.60..4.00, exact 4.00m datum matching wings)
  const centralFrieze = new THREE.Mesh(
    track(new THREE.BoxGeometry(centerWallW, 0.4, 0.22)),
    mats.galleryWhite,
  );
  centralFrieze.position.set(centerWallX, 3.8, centerWallZ);
  centralGroup.add(centralFrieze);

  let centralFriezeTex = createCrestAndLogoTexture({
    width: 1536,
    height: 256,
    bg: '#F4F3EE',
    crestColor: '#B89763',
    wordmarkColor: '#682B1F',
    subColor: '#006854',
    title: 'ГРУППА КОМПАНИЙ ТАИФ',
    subtitle: 'СТАБИЛЬНОСТЬ · УСТОЙЧИВОСТЬ · РАЗВИТИЕ',
    maxAnisotropy,
  });
  const centralFriezeMat = track(
    new THREE.MeshStandardMaterial({
      map: centralFriezeTex,
      emissive: new THREE.Color('#E6D9BE'),
      emissiveMap: centralFriezeTex,
      emissiveIntensity: 0.18,
      roughness: 0.38,
    }),
  );
  const centralFriezeFace = new THREE.Mesh(
    track(new THREE.PlaneGeometry(4.4, 0.32)),
    centralFriezeMat,
  );
  centralFriezeFace.position.set(centerWallX, 3.8, centerWallZ + 0.115);
  centralGroup.add(centralFriezeFace);

  // B. Seamless LED Video Wall (5.2m x 3.1m — centered cleanly on the oak wall)
  const videoWallW = 5.2;
  const videoWallH = 3.1;
  const videoWall = createDynamicVideoWall(maxAnisotropy);
  track(videoWall.texture);
  const videoMat = track(
    new THREE.MeshStandardMaterial({
      map: videoWall.texture,
      emissive: new THREE.Color('#DFEAE6'),
      emissiveMap: videoWall.texture,
      emissiveIntensity: 0.34,
      roughness: 0.32,
      metalness: 0.04,
    }),
  );
  const videoBezel = new THREE.Mesh(
    track(new THREE.BoxGeometry(videoWallW + 0.08, videoWallH + 0.08, 0.08)),
    mats.darkSteel,
  );
  videoBezel.position.set(centerWallX, 1.85, centerWallZ + 0.12);
  centralGroup.add(videoBezel);

  const videoScreen = new THREE.Mesh(
    track(new THREE.PlaneGeometry(videoWallW, videoWallH)),
    videoMat,
  );
  videoScreen.position.set(centerWallX, 1.85, centerWallZ + 0.165);
  centralGroup.add(videoScreen);

  // C. High Suspended Overhead Canopy ("подвесная конструкция", Y = 5.0m–5.75m)
  const canopyGroup = new THREE.Group();
  canopyGroup.position.set(0.15, 5.38, -0.2);
  centralGroup.add(canopyGroup);

  const canopyW = 5.2;
  const canopyD = 2.6;
  const canopyH = 0.72;

  let canopyTex = createCanopyTexture('ru', maxAnisotropy);
  const canopyFaceMat = track(
    new THREE.MeshStandardMaterial({
      map: canopyTex,
      emissive: new THREE.Color('#DFEAE6'),
      emissiveMap: canopyTex,
      emissiveIntensity: 0.2,
      roughness: 0.38,
    }),
  );
  const canopyBody = new THREE.Mesh(
    track(new THREE.BoxGeometry(canopyW, canopyH, canopyD)),
    [
      canopyFaceMat,
      canopyFaceMat,
      mats.galleryWhite,
      mats.warmLed,
      canopyFaceMat,
      canopyFaceMat,
    ],
  );
  canopyBody.castShadow = true;
  canopyGroup.add(canopyBody);

  // Gold top & bottom rim moldings on canopy
  const canopyTrimGeo = track(new THREE.BoxGeometry(canopyW + 0.06, 0.035, canopyD + 0.06));
  const topTrim = new THREE.Mesh(canopyTrimGeo, mats.brushedGold);
  topTrim.position.y = canopyH / 2 + 0.015;
  const botTrim = new THREE.Mesh(canopyTrimGeo, mats.brushedGold);
  botTrim.position.y = -canopyH / 2 - 0.015;
  canopyGroup.add(topTrim, botTrim);

  // 4 suspension steel cables up to expo ceiling truss
  const cableGeo = track(new THREE.CylinderGeometry(0.012, 0.012, 2.2, 8));
  [
    [-2.2, -1.0],
    [2.2, -1.0],
    [-2.2, 1.0],
    [2.2, 1.0],
  ].forEach(([cx, cz]) => {
    const cable = new THREE.Mesh(cableGeo, mats.stainlessSteel);
    cable.position.set(cx, canopyH / 2 + 1.1, cz);
    canopyGroup.add(cable);
  });

  // D. Unified Glowing Main Reception Desk (closer to front edge for open plaza air)
  const recGroup = new THREE.Group();
  recGroup.position.set(-0.35, 0, 2.86);
  centralGroup.add(recGroup);

  const recW = 3.05;
  const recH = 1.06;
  const recD = 0.6;
  const recBody = new THREE.Mesh(
    track(new THREE.BoxGeometry(recW, recH, recD)),
    mats.glossyWhite,
  );
  recBody.position.y = recH / 2;
  recBody.castShadow = true;
  recBody.receiveShadow = true;
  recGroup.add(recBody);

  // Emerald glass transaction counter top + gold trim
  const recCounter = new THREE.Mesh(
    track(new THREE.BoxGeometry(recW + 0.1, 0.042, recD + 0.12)),
    mats.glossyWhite,
  );
  recCounter.position.y = recH + 0.021;
  recCounter.castShadow = true;
  const recEmeraldStrip = new THREE.Mesh(
    track(new THREE.BoxGeometry(recW + 0.04, 0.028, recD + 0.04)),
    mats.emeraldBrand,
  );
  recEmeraldStrip.position.y = recH - 0.02;
  const recLedBase = new THREE.Mesh(
    track(new THREE.BoxGeometry(recW - 0.08, 0.042, recD - 0.08)),
    mats.warmLed,
  );
  recLedBase.position.y = 0.021;
  recGroup.add(recCounter, recEmeraldStrip, recLedBase);

  // Unified front graphics with all 4 logos cleanly displayed
  let recFrontTex = createMainReceptionTexture('ru', maxAnisotropy);
  const recFrontMat = track(
    new THREE.MeshStandardMaterial({
      map: recFrontTex,
      roughness: 0.28,
      metalness: 0.05,
    }),
  );
  const recFrontPanel = new THREE.Mesh(
    track(new THREE.PlaneGeometry(recW - 0.1, recH - 0.12)),
    recFrontMat,
  );
  recFrontPanel.position.set(0, recH / 2 + 0.01, recD / 2 + 0.004);
  recGroup.add(recFrontPanel);

  // Interior lockable compartment doors (back side of reception)
  for (let i = 0; i < 4; i++) {
    const door = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.68, 0.84, 0.02)),
      mats.utilityWall,
    );
    door.position.set(-1.08 + i * 0.72, 0.47, -recD / 2 - 0.008);
    recGroup.add(door);
  }

  // 4 Bar Stools tucked cleanly behind the Reception Desk (facing +Z toward visitors)
  [-1.02, -0.34, 0.34, 1.02].forEach((sx) => {
    const stool = createBarStool(mats, disposables);
    stool.scale.setScalar(0.92);
    stool.position.set(sx, 0, -0.6);
    recGroup.add(stool);
  });

  // E. Open Central Negotiation Lounge (3 generously spaced tables, chairs facing INWARD)
  const loungePositions: Array<[number, number]> = [
    [-1.45, -0.4],
    [0.45, -1.05],
    [0.45, 0.72],
  ];
  loungePositions.forEach(([tx, tz], tIdx) => {
    const table = createMeetingTable(mats, disposables);
    table.position.set(tx, 0, tz);
    centralGroup.add(table);

    for (let c = 0; c < 3; c++) {
      const ang = (c * Math.PI * 2) / 3 + tIdx * 0.52;
      const cx = tx + Math.cos(ang) * 0.65;
      const cz = tz + Math.sin(ang) * 0.65;
      const chair = createDesignerChair(
        mats,
        c % 2 === 0 ? mats.emeraldVelvet : mats.taupeFabric,
        disposables,
      );
      chair.position.set(cx, 0, cz);
      chair.rotation.y = Math.atan2(tx - cx, tz - cz);
      centralGroup.add(chair);
    }
  });

  registerClickable([5.0, 3.8, 4.2], [-0.1, floorY + 2.0, -0.3], 'taif_group');

  // =========================================================================
  // 5. ZONE 1 (LEFT WING): АО «ТГК-16» — «энергетика» + КАЗАНСКАЯ ТЭЦ-3
  // =========================================================================
  const tgcGroup = new THREE.Group();
  tgcGroup.position.set(0, floorY, 0);
  root.add(tgcGroup);

  // White Feature Wall (strictly per ТЗ p.4, flush with utility room at Z=-0.99 & X=-4.67, exact 4.0m height)
  const tgcWallW = 3.1;
  const tgcWallH = 3.6;
  const tgcWall = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.22, tgcWallH, tgcWallW)),
    mats.galleryWhite,
  );
  tgcWall.position.set(-4.56, tgcWallH / 2, 0.56);
  tgcWall.castShadow = true;
  tgcWall.receiveShadow = true;
  tgcGroup.add(tgcWall);

  let tgcWallTex = createTgc16WallTexture('ru', maxAnisotropy);
  const tgcWallFaceMat = track(
    new THREE.MeshStandardMaterial({
      map: tgcWallTex,
      roughness: 0.32,
    }),
  );
  const tgcWallFace = new THREE.Mesh(
    track(new THREE.PlaneGeometry(tgcWallW - 0.08, tgcWallH - 0.16)),
    tgcWallFaceMat,
  );
  tgcWallFace.rotation.y = Math.PI / 2;
  tgcWallFace.position.set(-4.445, tgcWallH / 2, 0.56);
  tgcGroup.add(tgcWallFace);

  // Volumetric backlit frieze "ТГК-16" atop the left wall (Y = 3.60..4.00 matching central datum)
  const tgcFriezeBox = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.22, 0.4, tgcWallW)),
    mats.galleryWhite,
  );
  tgcFriezeBox.position.set(-4.56, 3.8, 0.56);
  tgcGroup.add(tgcFriezeBox);

  let tgcFriezeTex = createCrestAndLogoTexture({
    width: 1024,
    height: 256,
    bg: '#FAF9F5',
    crestColor: '#B89763',
    wordmarkColor: '#682B1F',
    subColor: '#B89763',
    title: 'АО «ТГК-16»',
    subtitle: 'ЭНЕРГЕТИКА',
    maxAnisotropy,
  });
  const tgcFriezeMat = track(
    new THREE.MeshStandardMaterial({
      map: tgcFriezeTex,
      emissive: new THREE.Color('#E6D9BE'),
      emissiveMap: tgcFriezeTex,
      emissiveIntensity: 0.18,
      roughness: 0.38,
    }),
  );
  const tgcFriezeFace = new THREE.Mesh(
    track(new THREE.PlaneGeometry(2.6, 0.32)),
    tgcFriezeMat,
  );
  tgcFriezeFace.rotation.y = Math.PI / 2;
  tgcFriezeFace.position.set(-4.445, 3.8, 0.56);
  tgcGroup.add(tgcFriezeFace);

  // Integrated TV Screen on TGC-16 wall
  let tgcTvTex = createZoneTvTexture('tgc_16', 'ru', maxAnisotropy);
  const tgcTvMat = track(
    new THREE.MeshStandardMaterial({
      map: tgcTvTex,
      emissive: new THREE.Color('#DFEAE6'),
      emissiveMap: tgcTvTex,
      emissiveIntensity: 0.32,
      roughness: 0.32,
    }),
  );
  const tgcTvFrame = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.06, 0.74, 1.24)),
    mats.darkSteel,
  );
  tgcTvFrame.position.set(-4.42, 1.48, 0.56);
  const tgcTvScreen = new THREE.Mesh(
    track(new THREE.PlaneGeometry(1.18, 0.68)),
    tgcTvMat,
  );
  tgcTvScreen.rotation.y = Math.PI / 2;
  tgcTvScreen.position.set(-4.385, 1.48, 0.56);
  tgcGroup.add(tgcTvFrame, tgcTvScreen);

  // Kazan CHP-3 Interactive Touch-Screen Stand ("экран на стойке", no glass, no unneeded info stands)
  const chp3Handle = createPowerPlantModel(mats, maxAnisotropy);
  chp3Handle.group.position.set(-3.22, 0, 1.32);
  chp3Handle.group.rotation.y = 0.55;
  tgcGroup.add(chp3Handle.group);

  registerClickable([2.2, 4.0, 3.6], [-3.6, floorY + 2.0, 0.85], 'tgc_16');
  registerClickable([1.45, 1.4, 0.95], [-3.22, floorY + 0.75, 1.32], 'chp3_model', 0.55);

  // =========================================================================
  // 6. ZONE 2 (RIGHT-BACK & EDGE): АО «ТАИФ-НК» — ТВ + 19 КОЛБ ПО КРАЮ + ТАЧ-МАКЕТ ЗАВОДА
  // =========================================================================
  const nkGroup = new THREE.Group();
  nkGroup.position.set(0, floorY, 0);
  root.add(nkGroup);

  // Architectural Showcase Pylon Wall flush with Central Oak Wall at X=+4.45 & Z=-2.95, exact 4.0m height
  const nkWallW = 1.95;
  const nkWallH = 3.6;
  const nkBackWall = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.22, nkWallH, nkWallW)),
    mats.galleryWhite,
  );
  nkBackWall.position.set(4.56, nkWallH / 2, -1.975);
  nkBackWall.castShadow = true;
  nkGroup.add(nkBackWall);

  // Matching top frieze band (Y = 3.60..4.00, exact 4.00m height aligned flush with Central frieze)
  const nkFriezeBox = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.22, 0.4, nkWallW)),
    mats.emeraldBrand,
  );
  nkFriezeBox.position.set(4.56, 3.8, -1.975);
  nkGroup.add(nkFriezeBox);

  // Volumetric backlit frieze "ТАИФ-НК"
  let nkFriezeTex = createCrestAndLogoTexture({
    width: 1024,
    height: 256,
    bg: '#005644',
    crestColor: '#D4B37A',
    wordmarkColor: '#FFFFFF',
    subColor: '#D4B37A',
    title: 'АО «ТАИФ-НК»',
    subtitle: 'НЕФТЕПЕРЕРАБОТКА',
    maxAnisotropy,
  });
  const nkFriezeMat = track(
    new THREE.MeshStandardMaterial({
      map: nkFriezeTex,
      emissive: new THREE.Color('#DFEAE6'),
      emissiveMap: nkFriezeTex,
      emissiveIntensity: 0.2,
      roughness: 0.35,
    }),
  );
  const nkFriezeFace = new THREE.Mesh(
    track(new THREE.PlaneGeometry(1.76, 0.32)),
    nkFriezeMat,
  );
  nkFriezeFace.rotation.y = -Math.PI / 2;
  nkFriezeFace.position.set(4.445, 3.8, -1.975);
  nkGroup.add(nkFriezeFace);

  // Integrated TV Screen (>60cm diagonal) on TAIF-NK edge pylon
  let nkTvTex = createZoneTvTexture('taif_nk', 'ru', maxAnisotropy);
  const nkTvMat = track(
    new THREE.MeshStandardMaterial({
      map: nkTvTex,
      emissive: new THREE.Color('#DFEAE6'),
      emissiveMap: nkTvTex,
      emissiveIntensity: 0.32,
      roughness: 0.32,
    }),
  );
  const nkTvGroup = new THREE.Group();
  nkTvGroup.position.set(4.42, 2.25, -1.975);
  nkTvGroup.rotation.y = -Math.PI / 2;
  const nkTvFrame = new THREE.Mesh(
    track(new THREE.BoxGeometry(1.26, 0.72, 0.05)),
    mats.darkSteel,
  );
  const nkTvScreen = new THREE.Mesh(
    track(new THREE.PlaneGeometry(1.18, 0.65)),
    nkTvMat,
  );
  nkTvScreen.position.z = 0.03;
  nkTvGroup.add(nkTvFrame, nkTvScreen);
  nkGroup.add(nkTvGroup);

  // 19 Illuminated Cylindrical Product Sample Vessels (0.5 L) ALONG THE RIGHT EDGE AFTER THE TV!
  const sampleDisplayGroup = new THREE.Group();
  sampleDisplayGroup.position.set(4.42, 0, 0.02);
  sampleDisplayGroup.rotation.y = -Math.PI / 2;
  nkGroup.add(sampleDisplayGroup);

  const showcaseBase = new THREE.Mesh(
    track(new THREE.BoxGeometry(1.98, 0.92, 0.48)),
    mats.glossyWhite,
  );
  showcaseBase.position.y = 0.46;
  showcaseBase.castShadow = true;
  sampleDisplayGroup.add(showcaseBase);

  const showcaseLedTop = new THREE.Mesh(
    track(new THREE.BoxGeometry(1.92, 0.025, 0.42)),
    mats.warmLed,
  );
  showcaseLedTop.position.y = 0.93;
  sampleDisplayGroup.add(showcaseLedTop);

  // Tier 2 step for back row (9 samples in front row + 10 samples in back row = 19 exact!)
  const tierStep = new THREE.Mesh(
    track(new THREE.BoxGeometry(1.88, 0.12, 0.18)),
    mats.glossyWhite,
  );
  tierStep.position.set(0, 0.99, -0.1);
  sampleDisplayGroup.add(tierStep);

  const cylGlassGeo = track(new THREE.CylinderGeometry(0.032, 0.032, 0.24, 16));
  const cylCapGeo = track(new THREE.CylinderGeometry(0.034, 0.034, 0.02, 16));
  const cylLiquidGeo = track(new THREE.CylinderGeometry(0.026, 0.026, 0.17, 14));
  const cardGeo = track(new THREE.BoxGeometry(0.072, 0.04, 0.01));

  PRODUCT_SAMPLES.forEach((sample, idx) => {
    const isBackRow = idx >= 9;
    const col = isBackRow ? idx - 9 : idx;
    const countInRow = isBackRow ? 10 : 9;
    const spacing = 0.172;
    const sx = (col - (countInRow - 1) / 2) * spacing;
    const sy = isBackRow ? 1.05 : 0.945;
    const sz = isBackRow ? -0.1 : 0.1;

    const glass = new THREE.Mesh(cylGlassGeo, mats.glassCase);
    glass.position.set(sx, sy + 0.12, sz);
    glass.renderOrder = 8;
    sampleDisplayGroup.add(glass);

    const cap = new THREE.Mesh(cylCapGeo, mats.brushedGold);
    cap.position.set(sx, sy + 0.245, sz);
    sampleDisplayGroup.add(cap);

    const liqMat = track(
      new THREE.MeshPhysicalMaterial({
        color: sample.colorHex,
        transparent: true,
        opacity: sample.opacity,
        roughness: 0.16,
        metalness: 0.02,
      }),
    );
    const liq = new THREE.Mesh(cylLiquidGeo, liqMat);
    liq.position.set(sx, sy + 0.09, sz);
    sampleDisplayGroup.add(liq);

    const card = new THREE.Mesh(cardGeo, mats.galleryWhite);
    card.position.set(sx, sy + 0.02, sz + 0.062);
    card.rotation.x = -0.45;
    sampleDisplayGroup.add(card);
  });

  // TAIF-NK Interactive Touch-Screen Stand ("экран на стойке")
  const refineryHandle = createRefineryModel(mats, maxAnisotropy);
  refineryHandle.group.position.set(2.62, 0, -0.78);
  refineryHandle.group.rotation.y = -0.52;
  nkGroup.add(refineryHandle.group);

  // TAIF-NK Slim Brochure Rack (1 pc required by TZ p.3, neatly tucked inside the joined corner)
  const nkBrochure = createBrochureStand(mats, disposables);
  nkBrochure.position.set(4.14, 0, -2.42);
  nkBrochure.rotation.y = -0.6;
  nkGroup.add(nkBrochure);

  registerClickable([2.6, 4.0, 3.8], [3.4, floorY + 1.8, -0.95], 'taif_nk');
  registerClickable([1.4, 1.35, 0.9], [2.62, floorY + 0.72, -0.78], 'refinery_model', -0.52);

  // =========================================================================
  // 7. ZONE 3 (FRONT-RIGHT WING): ООО «ТАИФ-НК АЗС» — «автозаправочная сеть»
  // =========================================================================
  const azsGroup = new THREE.Group();
  azsGroup.position.set(0, floorY, 0);
  root.add(azsGroup);

  // Sleek Architectural AZS Pylon Totem along front-right edge (flush joint with emeraldBlade, exact 4.0m height)
  const azsPylon = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.22, 4.0, 1.3)),
    mats.galleryWhite,
  );
  azsPylon.position.set(4.56, 2.0, 1.95);
  azsPylon.castShadow = true;
  azsGroup.add(azsPylon);

  const emeraldBlade = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.28, 4.0, 0.24)),
    mats.emeraldBrand,
  );
  emeraldBlade.position.set(4.56, 2.0, 1.18);
  azsGroup.add(emeraldBlade);

  const bladeLed = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.03, 3.76, 0.03)),
    mats.warmLed,
  );
  bladeLed.position.set(4.405, 1.94, 1.28);
  azsGroup.add(bladeLed);

  let azsFriezeTex = createCrestAndLogoTexture({
    width: 1024,
    height: 256,
    bg: '#006854',
    crestColor: '#D4B37A',
    wordmarkColor: '#FFFFFF',
    subColor: '#D4B37A',
    title: 'ТАИФ-НК АЗС',
    subtitle: 'АВТОЗАПРАВОЧНАЯ СЕТЬ',
    maxAnisotropy,
  });
  const azsFriezeMat = track(
    new THREE.MeshStandardMaterial({
      map: azsFriezeTex,
      emissive: new THREE.Color('#DFEAE6'),
      emissiveMap: azsFriezeTex,
      emissiveIntensity: 0.2,
      roughness: 0.35,
    }),
  );
  const azsFriezeFace = new THREE.Mesh(
    track(new THREE.PlaneGeometry(1.18, 0.32)),
    azsFriezeMat,
  );
  azsFriezeFace.rotation.y = -Math.PI / 2;
  azsFriezeFace.position.set(4.445, 3.8, 1.95);
  azsGroup.add(azsFriezeFace);

  let azsTvTex = createZoneTvTexture('taif_azs', 'ru', maxAnisotropy);
  const azsTvMat = track(
    new THREE.MeshStandardMaterial({
      map: azsTvTex,
      emissive: new THREE.Color('#DFEAE6'),
      emissiveMap: azsTvTex,
      emissiveIntensity: 0.32,
      roughness: 0.32,
    }),
  );
  const azsTvFrame = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.05, 0.68, 1.1)),
    mats.darkSteel,
  );
  azsTvFrame.position.set(4.42, 2.12, 1.95);
  const azsTvScreen = new THREE.Mesh(
    track(new THREE.PlaneGeometry(1.04, 0.62)),
    azsTvMat,
  );
  azsTvScreen.rotation.y = -Math.PI / 2;
  azsTvScreen.position.set(4.39, 2.12, 1.95);
  azsGroup.add(azsTvFrame, azsTvScreen);

  // Dedicated Glossy Backlit Reception Desk for TAIF-NK AZS (near front-right edge)
  const azsRecGroup = new THREE.Group();
  azsRecGroup.position.set(3.25, 0, 2.78);
  azsRecGroup.rotation.y = -0.28;
  azsGroup.add(azsRecGroup);

  const azsDesk = new THREE.Mesh(
    track(new THREE.BoxGeometry(1.38, 1.04, 0.54)),
    mats.glossyWhite,
  );
  azsDesk.position.y = 0.52;
  azsDesk.castShadow = true;
  const azsDeskLed = new THREE.Mesh(
    track(new THREE.BoxGeometry(1.32, 0.038, 0.48)),
    mats.emeraldLed,
  );
  azsDeskLed.position.y = 0.019;
  azsRecGroup.add(azsDesk, azsDeskLed);

  let azsDeskTex = createCrestAndLogoTexture({
    width: 1024,
    height: 384,
    bg: '#FAF9F5',
    crestColor: '#006854',
    wordmarkColor: '#682B1F',
    subColor: '#006854',
    title: 'ТАИФ-НК АЗС',
    subtitle: 'автозаправочная сеть',
    maxAnisotropy,
  });
  const azsDeskMat = track(
    new THREE.MeshStandardMaterial({ map: azsDeskTex, roughness: 0.25 }),
  );
  const azsDeskFront = new THREE.Mesh(
    track(new THREE.PlaneGeometry(1.26, 0.6)),
    azsDeskMat,
  );
  azsDeskFront.position.set(0, 0.54, 0.275);
  azsRecGroup.add(azsDeskFront);

  // 4 Comfortable Armchairs + 1 Table (chairs facing INWARD toward table center)
  const azsTable = createMeetingTable(mats, disposables);
  azsTable.position.set(2.92, 0, 1.38);
  azsGroup.add(azsTable);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const cx = 2.92 + Math.cos(a) * 0.64;
    const cz = 1.38 + Math.sin(a) * 0.64;
    const chair = createDesignerChair(mats, mats.taupeFabric, disposables);
    chair.position.set(cx, 0, cz);
    chair.rotation.y = Math.atan2(2.92 - cx, 1.38 - cz);
    azsGroup.add(chair);
  }

  // 2 Bilingual Brochure Stands in AZS zone (exact match to ТЗ p.4!)
  const azsBrochure1 = createBrochureStand(mats, disposables);
  azsBrochure1.position.set(4.15, 0, 1.05);
  azsBrochure1.rotation.y = -Math.PI / 2;
  const azsBrochure2 = createBrochureStand(mats, disposables);
  azsBrochure2.position.set(4.15, 0, 2.75);
  azsBrochure2.rotation.y = -Math.PI / 2.6;
  azsGroup.add(azsBrochure1, azsBrochure2);

  registerClickable([2.2, 3.8, 2.6], [3.55, floorY + 1.8, 1.85], 'taif_azs');

  // =========================================================================
  // 8. FLOOR ZONE HIGHLIGHT RINGS (FOR INTERACTIVE HOVER / SELECTION / PLAN)
  // =========================================================================
  const createHighlightRect = (
    w: number,
    d: number,
    x: number,
    z: number,
    colorHex: string,
    zoneId: ZoneId,
  ) => {
    const outer = createRoundedRectShape(w, d, 0.28);
    const inner = createRoundedRectShape(w - 0.14, d - 0.14, 0.22);
    outer.holes.push(inner);
    const geo = track(new THREE.ShapeGeometry(outer, 16));
    geo.rotateX(-Math.PI / 2);
    const mat = track(
      new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      }),
    );
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, floorY + 0.015, z);
    root.add(mesh);
    zoneHighlights[zoneId] = mesh;
  };

  createHighlightRect(4.8, 5.4, -0.2, 0.15, '#00A887', 'taif_group');
  createHighlightRect(2.7, 3.4, 3.3, -1.0, '#D4B37A', 'taif_nk');
  createHighlightRect(2.6, 3.8, -3.55, 0.85, '#E6C27A', 'tgc_16');
  createHighlightRect(2.4, 2.6, 3.5, 1.85, '#2DD4BF', 'taif_azs');
  createHighlightRect(2.96, 2.06, -3.24, -1.97, '#C5A267', 'utility_room');

  // =========================================================================
  // 9. LANGUAGE SYNCHRONIZATION ACROSS ALL 3D GRAPHICS
  // =========================================================================
  langUpdaters.push((lang: Lang) => {
    centralFriezeTex.dispose();
    centralFriezeTex = createCrestAndLogoTexture({
      width: 1536,
      height: 256,
      bg: '#F4F3EE',
      crestColor: '#B89763',
      wordmarkColor: '#682B1F',
      subColor: '#006854',
      title: lang === 'ru' ? 'ГРУППА КОМПАНИЙ ТАИФ' : 'TAIF GROUP OF COMPANIES',
      subtitle:
        lang === 'ru'
          ? 'СТАБИЛЬНОСТЬ · УСТОЙЧИВОСТЬ · РАЗВИТИЕ'
          : 'STABILITY · SUSTAINABILITY · GROWTH',
      maxAnisotropy,
    });
    centralFriezeMat.map = centralFriezeTex;
    centralFriezeMat.emissiveMap = centralFriezeTex;
    centralFriezeMat.needsUpdate = true;

    canopyTex.dispose();
    canopyTex = createCanopyTexture(lang, maxAnisotropy);
    canopyFaceMat.map = canopyTex;
    canopyFaceMat.emissiveMap = canopyTex;
    canopyFaceMat.needsUpdate = true;

    recFrontTex.dispose();
    recFrontTex = createMainReceptionTexture(lang, maxAnisotropy);
    recFrontMat.map = recFrontTex;
    recFrontMat.needsUpdate = true;

    tgcWallTex.dispose();
    tgcWallTex = createTgc16WallTexture(lang, maxAnisotropy);
    tgcWallFaceMat.map = tgcWallTex;
    tgcWallFaceMat.needsUpdate = true;

    tgcFriezeTex.dispose();
    tgcFriezeTex = createCrestAndLogoTexture({
      width: 1024,
      height: 256,
      bg: '#FAF9F5',
      crestColor: '#B89763',
      wordmarkColor: '#682B1F',
      subColor: '#B89763',
      title: lang === 'ru' ? 'АО «ТГК-16»' : 'TGC-16',
      subtitle: lang === 'ru' ? 'ЭНЕРГЕТИКА' : 'POWER GENERATION',
      maxAnisotropy,
    });
    tgcFriezeMat.map = tgcFriezeTex;
    tgcFriezeMat.emissiveMap = tgcFriezeTex;
    tgcFriezeMat.needsUpdate = true;

    nkFriezeTex.dispose();
    nkFriezeTex = createCrestAndLogoTexture({
      width: 1024,
      height: 256,
      bg: '#005644',
      crestColor: '#D4B37A',
      wordmarkColor: '#FFFFFF',
      subColor: '#D4B37A',
      title: lang === 'ru' ? 'АО «ТАИФ-НК»' : 'TAIF-NK',
      subtitle: lang === 'ru' ? 'НЕФТЕПЕРЕРАБОТКА' : 'OIL REFINING',
      maxAnisotropy,
    });
    nkFriezeMat.map = nkFriezeTex;
    nkFriezeMat.emissiveMap = nkFriezeTex;
    nkFriezeMat.needsUpdate = true;

    azsFriezeTex.dispose();
    azsFriezeTex = createCrestAndLogoTexture({
      width: 1024,
      height: 256,
      bg: '#006854',
      crestColor: '#D4B37A',
      wordmarkColor: '#FFFFFF',
      subColor: '#D4B37A',
      title: lang === 'ru' ? 'ТАИФ-НК АЗС' : 'TAIF-NK AZS',
      subtitle: lang === 'ru' ? 'АВТОЗАПРАВОЧНАЯ СЕТЬ' : 'FUEL STATION NETWORK',
      maxAnisotropy,
    });
    azsFriezeMat.map = azsFriezeTex;
    azsFriezeMat.emissiveMap = azsFriezeTex;
    azsFriezeMat.needsUpdate = true;

    azsDeskTex.dispose();
    azsDeskTex = createCrestAndLogoTexture({
      width: 1024,
      height: 384,
      bg: '#FAF9F5',
      crestColor: '#006854',
      wordmarkColor: '#682B1F',
      subColor: '#006854',
      title: lang === 'ru' ? 'ТАИФ-НК АЗС' : 'TAIF-NK AZS',
      subtitle: lang === 'ru' ? 'автозаправочная сеть' : 'fuel station network',
      maxAnisotropy,
    });
    azsDeskMat.map = azsDeskTex;
    azsDeskMat.needsUpdate = true;

    tgcTvTex.dispose();
    tgcTvTex = createZoneTvTexture('tgc_16', lang, maxAnisotropy);
    tgcTvMat.map = tgcTvTex;
    tgcTvMat.emissiveMap = tgcTvTex;
    tgcTvMat.needsUpdate = true;

    nkTvTex.dispose();
    nkTvTex = createZoneTvTexture('taif_nk', lang, maxAnisotropy);
    nkTvMat.map = nkTvTex;
    nkTvMat.emissiveMap = nkTvTex;
    nkTvMat.needsUpdate = true;

    azsTvTex.dispose();
    azsTvTex = createZoneTvTexture('taif_azs', lang, maxAnisotropy);
    azsTvMat.map = azsTvTex;
    azsTvMat.emissiveMap = azsTvTex;
    azsTvMat.needsUpdate = true;

    refineryHandle.setLang(lang);
    chp3Handle.setLang(lang);
  });

  let activeZone: ZoneId | null = null;
  let hoveredZone: ZoneId | null = null;
  let showZoneOverlay = false;

  const refreshHighlightTargets = () => {
    (Object.keys(zoneHighlights) as ZoneId[]).forEach((id) => {
      const mesh = zoneHighlights[id];
      if (!mesh) return;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      const isSelected = activeZone === id;
      const isHovered = hoveredZone === id;
      mat.opacity = isSelected ? 0.85 : isHovered ? 0.55 : showZoneOverlay ? 0.35 : 0.0;
    });
  };

  let lastVideoDraw = -1;

  return {
    root,
    clickables,
    update: (time: number, lang: Lang, dynamicLight: boolean) => {
      refineryHandle.update(time, dynamicLight);
      chp3Handle.update(time);

      // Update LED video wall animation smoothly (throttled ~18fps on CPU canvas for smooth perf)
      if (time - lastVideoDraw > 0.055) {
        lastVideoDraw = time;
        videoWall.drawFrame(time, lang, dynamicLight);
      }

      // Dynamic LED lighting pulse when in dynamic mode
      if (dynamicLight) {
        mats.warmLed.emissiveIntensity = 0.8 + Math.sin(time * 2.2) * 0.25;
        mats.emeraldLed.emissiveIntensity = 0.75 + Math.cos(time * 2.0) * 0.25;
      } else {
        mats.warmLed.emissiveIntensity = 0.78;
        mats.emeraldLed.emissiveIntensity = 0.75;
      }
    },
    setLang: (lang: Lang) => {
      langUpdaters.forEach((fn) => fn(lang));
      videoWall.drawFrame(0, lang, false);
    },
    setActiveZone: (zone: ZoneId | null) => {
      activeZone = zone;
      refreshHighlightTargets();
    },
    setHoveredZone: (zone: ZoneId | null) => {
      hoveredZone = zone;
      refreshHighlightTargets();
    },
    setUtilityCutaway: (open: boolean) => {
      uCutawayShell.visible = !open;
    },
    setZoneOverlayVisible: (visible: boolean) => {
      showZoneOverlay = visible;
      refreshHighlightTargets();
    },
    dispose: () => {
      refineryHandle.dispose();
      chp3Handle.dispose();
      disposables.forEach((d) => d.dispose());
    },
  };
}
