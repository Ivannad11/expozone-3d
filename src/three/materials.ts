import * as THREE from 'three';
import { BRAND_COLORS } from '../data/standData';
import { createPodiumFloorTexture, createWoodSlatTexture } from './textures';

export interface StandMaterials {
  galleryWhite: THREE.MeshStandardMaterial;
  glossyWhite: THREE.MeshPhysicalMaterial;
  emeraldBrand: THREE.MeshStandardMaterial;
  emeraldVelvet: THREE.MeshPhysicalMaterial;
  taupeFabric: THREE.MeshPhysicalMaterial;
  brushedGold: THREE.MeshPhysicalMaterial;
  darkSteel: THREE.MeshStandardMaterial;
  stainlessSteel: THREE.MeshStandardMaterial;
  copperPipe: THREE.MeshStandardMaterial;
  warmOakSlat: THREE.MeshStandardMaterial;
  darkWalnut: THREE.MeshStandardMaterial;
  podiumTop: THREE.MeshStandardMaterial;
  hallConcrete: THREE.MeshStandardMaterial;
  warmLed: THREE.MeshStandardMaterial;
  emeraldLed: THREE.MeshStandardMaterial;
  glassCase: THREE.MeshPhysicalMaterial;
  utilityWall: THREE.MeshStandardMaterial;
  dispose: () => void;
}

export function createStandMaterials(
  isSoftwareGl: boolean,
  maxAnisotropy: number,
): StandMaterials {
  const oakTex = createWoodSlatTexture('#C69966', '#694626', 28, maxAnisotropy);
  const walnutTex = createWoodSlatTexture('#493226', '#261811', 20, maxAnisotropy);
  const podiumTex = createPodiumFloorTexture(maxAnisotropy);

  const galleryWhite = new THREE.MeshStandardMaterial({
    color: '#DDD9D0',
    roughness: 0.62,
    metalness: 0.04,
  });

  const glossyWhite = new THREE.MeshPhysicalMaterial({
    color: '#E6E3DA',
    roughness: 0.28,
    metalness: 0.05,
    clearcoat: 0.55,
    clearcoatRoughness: 0.2,
  });

  const emeraldBrand = new THREE.MeshStandardMaterial({
    color: BRAND_COLORS.emerald,
    roughness: 0.42,
    metalness: 0.12,
  });

  const emeraldVelvet = new THREE.MeshPhysicalMaterial({
    color: '#0B5D4A',
    roughness: 0.88,
    metalness: 0.0,
    sheen: 0.75,
    sheenRoughness: 0.7,
    sheenColor: new THREE.Color('#35947E'),
  });

  const taupeFabric = new THREE.MeshPhysicalMaterial({
    color: '#9D8F7F',
    roughness: 0.88,
    metalness: 0.0,
    sheen: 0.5,
    sheenRoughness: 0.75,
    sheenColor: new THREE.Color('#C8BEB0'),
  });

  const brushedGold = new THREE.MeshPhysicalMaterial({
    color: '#B89356',
    roughness: 0.28,
    metalness: 0.88,
    anisotropy: isSoftwareGl ? 0 : 0.7,
    clearcoat: 0.2,
  });

  const darkSteel = new THREE.MeshStandardMaterial({
    color: '#222827',
    roughness: 0.46,
    metalness: 0.72,
  });

  const stainlessSteel = new THREE.MeshPhysicalMaterial({
    color: '#BFC6CC',
    roughness: 0.26,
    metalness: 0.9,
    anisotropy: isSoftwareGl ? 0 : 0.6,
  });

  const copperPipe = new THREE.MeshStandardMaterial({
    color: '#A96E42',
    roughness: 0.32,
    metalness: 0.85,
  });

  const warmOakSlat = new THREE.MeshStandardMaterial({
    map: oakTex,
    roughness: 0.72,
    metalness: 0.04,
  });

  const darkWalnut = new THREE.MeshStandardMaterial({
    map: walnutTex,
    roughness: 0.62,
    metalness: 0.06,
  });

  const podiumTop = new THREE.MeshStandardMaterial({
    map: podiumTex,
    color: '#D6D1C7',
    roughness: 0.42,
    metalness: 0.05,
  });

  const hallConcrete = new THREE.MeshStandardMaterial({
    color: '#141A18',
    roughness: 0.82,
    metalness: 0.06,
  });

  const warmLed = new THREE.MeshStandardMaterial({
    color: '#F6DFB6',
    emissive: new THREE.Color('#E8B96B'),
    emissiveIntensity: 0.78,
    roughness: 0.3,
    metalness: 0.0,
  });

  const emeraldLed = new THREE.MeshStandardMaterial({
    color: '#2BB594',
    emissive: new THREE.Color('#00856A'),
    emissiveIntensity: 0.75,
    roughness: 0.3,
    metalness: 0.0,
  });

  const glassCase = new THREE.MeshPhysicalMaterial({
    color: '#D6EBE5',
    roughness: 0.08,
    metalness: 0.0,
    transmission: isSoftwareGl ? 0 : 0.85,
    transparent: true,
    opacity: isSoftwareGl ? 0.18 : 1.0,
    ior: 1.48,
    thickness: 0.05,
    depthWrite: false,
    clearcoat: 0.7,
  });

  const utilityWall = new THREE.MeshStandardMaterial({
    color: '#E4E2DC',
    roughness: 0.6,
    metalness: 0.04,
  });

  const allMaterials = [
    galleryWhite,
    glossyWhite,
    emeraldBrand,
    emeraldVelvet,
    taupeFabric,
    brushedGold,
    darkSteel,
    stainlessSteel,
    copperPipe,
    warmOakSlat,
    darkWalnut,
    podiumTop,
    hallConcrete,
    warmLed,
    emeraldLed,
    glassCase,
    utilityWall,
  ];

  return {
    galleryWhite,
    glossyWhite,
    emeraldBrand,
    emeraldVelvet,
    taupeFabric,
    brushedGold,
    darkSteel,
    stainlessSteel,
    copperPipe,
    warmOakSlat,
    darkWalnut,
    podiumTop,
    hallConcrete,
    warmLed,
    emeraldLed,
    glassCase,
    utilityWall,
    dispose: () => {
      oakTex.dispose();
      walnutTex.dispose();
      podiumTex.dispose();
      allMaterials.forEach((m) => m.dispose());
    },
  };
}
