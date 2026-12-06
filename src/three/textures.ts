import * as THREE from 'three';
import { BRAND_COLORS, Lang } from '../data/standData';

/**
 * Draws the stylized TAIF Winged Snow Leopard / Zilant crest accurately
 * matching the corporate brandbook (Pantone 465 C gold / white).
 */
export function drawTaifCrest(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  color: string,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Left Wing (raised forward-upward, 4 distinct sharp feathers)
  ctx.beginPath();
  ctx.moveTo(-10, -14);
  ctx.quadraticCurveTo(-34, -46, -42, -92);
  ctx.lineTo(-30, -68);
  ctx.quadraticCurveTo(-24, -84, -22, -98);
  ctx.lineTo(-14, -68);
  ctx.quadraticCurveTo(-8, -82, -6, -90);
  ctx.lineTo(0, -56);
  ctx.quadraticCurveTo(-4, -30, -10, -14);
  ctx.closePath();
  ctx.fill();

  // Right Wing (swept back-upward, layered dynamic feathers)
  ctx.beginPath();
  ctx.moveTo(14, -18);
  ctx.quadraticCurveTo(36, -54, 62, -96);
  ctx.lineTo(54, -70);
  ctx.quadraticCurveTo(64, -76, 70, -82);
  ctx.lineTo(54, -56);
  ctx.quadraticCurveTo(64, -58, 70, -62);
  ctx.lineTo(50, -40);
  ctx.quadraticCurveTo(60, -40, 64, -42);
  ctx.lineTo(42, -24);
  ctx.quadraticCurveTo(26, -14, 14, -18);
  ctx.closePath();
  ctx.fill();

  // Leopard Head, Ears, Neck & Chest
  ctx.beginPath();
  ctx.moveTo(-24, -30); // snout tip
  ctx.quadraticCurveTo(-28, -36, -24, -42);
  ctx.lineTo(-22, -48); // brow
  ctx.lineTo(-18, -58); // ear tip
  ctx.lineTo(-10, -50); // back of ear
  ctx.quadraticCurveTo(-2, -52, 4, -42); // neck
  ctx.quadraticCurveTo(10, -28, 22, -18); // shoulder/back
  ctx.quadraticCurveTo(44, -12, 54, 4); // haunch
  ctx.quadraticCurveTo(60, 18, 52, 34); // rear leg upper
  ctx.lineTo(68, 42); // rear paw
  ctx.lineTo(58, 46);
  ctx.lineTo(40, 38); // rear lower leg
  ctx.quadraticCurveTo(42, 22, 34, 14);
  ctx.quadraticCurveTo(18, 8, 2, 10); // belly
  ctx.quadraticCurveTo(-8, 12, -16, 22);
  ctx.lineTo(-34, 42); // front extended leg
  ctx.lineTo(-48, 44); // front paw
  ctx.lineTo(-44, 38);
  ctx.lineTo(-28, 18); // front forearm
  ctx.quadraticCurveTo(-24, 4, -18, -6); // chest
  ctx.quadraticCurveTo(-18, -16, -22, -22);
  ctx.lineTo(-24, -30);
  ctx.closePath();
  ctx.fill();

  // Second striding front leg (bent)
  ctx.beginPath();
  ctx.moveTo(-2, 8);
  ctx.lineTo(8, 26);
  ctx.lineTo(2, 44);
  ctx.lineTo(-14, 46);
  ctx.lineTo(-10, 40);
  ctx.lineTo(-2, 36);
  ctx.lineTo(-6, 22);
  ctx.closePath();
  ctx.fill();

  // Arched Tail
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.moveTo(52, 2);
  ctx.bezierCurveTo(72, 2, 78, 26, 66, 36);
  ctx.bezierCurveTo(60, 40, 56, 36, 60, 32);
  ctx.stroke();

  // Ground support bar under paws
  ctx.fillRect(-54, 47, 130, 5);
  ctx.restore();
}

/**
 * Draws the geometric ТАИФ / TAIF wordmark with corporate proportions.
 */
export function drawTaifWordmark(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  fontSize: number,
  wordmarkColor: string,
  subColor: string,
  lang: Lang,
  subtitleText?: string,
) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = wordmarkColor;
  ctx.font = `800 ${fontSize}px "Plus Jakarta Sans", "Manrope", sans-serif`;
  const mainText = lang === 'ru' ? 'ТАИФ' : 'TAIF';
  ctx.fillText(mainText, cx, cy);

  if (subtitleText !== '') {
    const sub =
      subtitleText ??
      (lang === 'ru' ? 'ГРУППА КОМПАНИЙ' : 'GROUP OF COMPANIES');
    ctx.fillStyle = subColor;
    ctx.font = `700 ${Math.round(fontSize * 0.25)}px "Manrope", sans-serif`;
    ctx.fillText(sub, cx, cy + fontSize * 0.62);
  }
  ctx.restore();
}

export function createCrestAndLogoTexture(options: {
  width?: number;
  height?: number;
  bg: string;
  crestColor: string;
  wordmarkColor: string;
  subColor?: string;
  title: string;
  subtitle?: string;
  showCrest?: boolean;
  crestRight?: boolean;
  maxAnisotropy?: number;
}): THREE.CanvasTexture {
  const width = options.width ?? 1024;
  const height = options.height ?? 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = options.bg;
  ctx.fillRect(0, 0, width, height);

  if (options.showCrest !== false) {
    if (options.crestRight) {
      drawTaifCrest(ctx, width * 0.82, height * 0.25, height / 460, options.crestColor);
    } else {
      drawTaifCrest(ctx, width * 0.23, height * 0.5, height / 260, options.crestColor);
    }
  }

  ctx.textAlign = options.crestRight ? 'left' : options.showCrest === false ? 'center' : 'left';
  ctx.textBaseline = 'middle';
  const textX = options.crestRight ? width * 0.08 : options.showCrest === false ? width * 0.5 : width * 0.4;
  ctx.fillStyle = options.wordmarkColor;
  ctx.font = `800 ${Math.round(height * 0.24)}px "Plus Jakarta Sans", "Manrope", sans-serif`;
  ctx.fillText(options.title, textX, options.subtitle ? height * 0.44 : height * 0.5);

  if (options.subtitle) {
    ctx.fillStyle = options.subColor ?? options.crestColor;
    ctx.font = `600 ${Math.round(height * 0.095)}px "Manrope", sans-serif`;
    ctx.fillText(options.subtitle, textX, height * 0.68);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (options.maxAnisotropy) tex.anisotropy = options.maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates the unified main reception front panel featuring:
 * TAIF Group centerpiece flanked cleanly by ТАИФ-НК, ТГК-16, and ТАИФ-НК АЗС.
 */
export function createMainReceptionTexture(lang: Lang, maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Clean warm gallery white glossy front
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#FFFFFF');
  grad.addColorStop(0.85, '#F2F0EA');
  grad.addColorStop(1, '#E5DFD2');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 2048, 512);

  // Subtle gold architectural hairline divider top & bottom
  ctx.fillStyle = BRAND_COLORS.gold;
  ctx.fillRect(48, 28, 1952, 4);
  ctx.fillRect(48, 480, 1952, 6);

  // 1. Centerpiece: TAIF Group (bigger, dominant)
  drawTaifCrest(ctx, 1024, 155, 1.35, BRAND_COLORS.gold);
  drawTaifWordmark(
    ctx,
    1024,
    295,
    84,
    BRAND_COLORS.burgundy,
    BRAND_COLORS.burgundy,
    lang,
    lang === 'ru' ? 'ГРУППА КОМПАНИЙ' : 'GROUP OF COMPANIES',
  );

  // Vertical hairlines separating central TAIF Group from the 3 subsidiaries
  ctx.fillStyle = 'rgba(184, 151, 99, 0.38)';
  ctx.fillRect(630, 95, 2, 320);
  ctx.fillRect(1420, 95, 2, 320);

  // 2. Left: АО «ТАИФ-НК»
  drawTaifCrest(ctx, 210, 195, 0.72, BRAND_COLORS.gold);
  ctx.textAlign = 'left';
  ctx.fillStyle = BRAND_COLORS.burgundy;
  ctx.font = '800 50px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(lang === 'ru' ? 'ТАИФ-НК' : 'TAIF-NK', 300, 195);
  ctx.fillStyle = '#4A433D';
  ctx.font = '600 25px "Manrope", sans-serif';
  ctx.fillText(lang === 'ru' ? 'нефтепереработка' : 'oil refining', 300, 245);

  // 3. Far Left/Inner or Right Top? Let's place ТГК-16 cleanly on right-inner & ТАИФ-НК АЗС on far-right?
  // Wait: better symmetry:
  // Left slot: ТАИФ-НК + ТГК-16? No, 3 companies + 1 main Group = 4 slots, or Group centered & 3 evenly around!
  // Let's make 4 clean columns: [ТАИФ-НК] | [ТГК-16] | [ГК ТАИФ (Hero Center)] -> wait 4 columns:
  // Column 1 (x=280): ТГК-16 (matches left wing!)
  // Column 2 (x=760): ГК ТАИФ (Central Anchor)
  // Column 3 (x=1280): ТАИФ-НК (matches center-right wing!)
  // Column 4 (x=1760): ТАИФ-НК АЗС (matches right wing!)
  // Let's re-render cleanly with that exact spatial correspondence!
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 2048, 512);
  ctx.fillStyle = BRAND_COLORS.gold;
  ctx.fillRect(48, 28, 1952, 4);
  ctx.fillRect(48, 480, 1952, 6);

  // Spatial correspondence across the 3.4m reception front:
  // Zone Left: ТГК-16
  ctx.fillStyle = BRAND_COLORS.gold;
  drawTaifCrest(ctx, 250, 165, 0.75, BRAND_COLORS.gold);
  ctx.textAlign = 'center';
  ctx.fillStyle = BRAND_COLORS.burgundy;
  ctx.font = '800 44px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(lang === 'ru' ? 'ТГК-16' : 'TGC-16', 250, 265);
  ctx.fillStyle = '#4E4740';
  ctx.font = '600 23px "Manrope", sans-serif';
  ctx.fillText(lang === 'ru' ? 'энергетика' : 'power generation', 250, 310);

  // Center-Left Hero: Группа компаний ТАИФ (elevated gold frame accent)
  ctx.fillStyle = 'rgba(0, 104, 84, 0.06)';
  ctx.fillRect(495, 58, 520, 396);
  ctx.strokeStyle = BRAND_COLORS.gold;
  ctx.lineWidth = 2;
  ctx.strokeRect(495, 58, 520, 396);
  drawTaifCrest(ctx, 755, 165, 1.12, BRAND_COLORS.gold);
  drawTaifWordmark(
    ctx,
    755,
    288,
    72,
    BRAND_COLORS.burgundy,
    BRAND_COLORS.emerald,
    lang,
    lang === 'ru' ? 'ГРУППА КОМПАНИЙ' : 'GROUP OF COMPANIES',
  );

  // Center-Right: ТАИФ-НК
  drawTaifCrest(ctx, 1280, 165, 0.75, BRAND_COLORS.gold);
  ctx.textAlign = 'center';
  ctx.fillStyle = BRAND_COLORS.burgundy;
  ctx.font = '800 44px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(lang === 'ru' ? 'ТАИФ-НК' : 'TAIF-NK', 1280, 265);
  ctx.fillStyle = '#4E4740';
  ctx.font = '600 23px "Manrope", sans-serif';
  ctx.fillText(lang === 'ru' ? 'нефтепереработка' : 'oil refining', 1280, 310);

  // Far Right: ТАИФ-НК АЗС
  drawTaifCrest(ctx, 1785, 165, 0.75, BRAND_COLORS.emerald);
  ctx.textAlign = 'center';
  ctx.fillStyle = BRAND_COLORS.burgundy;
  ctx.font = '800 40px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(lang === 'ru' ? 'ТАИФ-НК АЗС' : 'TAIF-NK AZS', 1785, 265);
  ctx.fillStyle = '#4E4740';
  ctx.font = '600 22px "Manrope", sans-serif';
  ctx.fillText(lang === 'ru' ? 'автозаправочная сеть' : 'fuel station network', 1785, 310);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates the TGC-16 White Wall Texture per ТЗ p.4:
 * White background, golden logo in top-right corner, centered "энергетика".
 */
export function createTgc16WallTexture(lang: Lang, maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1400;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 1400);
  grad.addColorStop(0, '#FFFFFF');
  grad.addColorStop(1, '#F2EFE8');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1400);

  // Golden logo strictly in TOP RIGHT corner per ТЗ p.4
  drawTaifCrest(ctx, 835, 145, 0.92, BRAND_COLORS.gold);
  ctx.textAlign = 'center';
  ctx.fillStyle = BRAND_COLORS.gold;
  ctx.font = '800 46px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(lang === 'ru' ? 'ТГК-16' : 'TGC-16', 835, 232);

  // Subtle architectural geometric gold wave watermark-free accent lines
  ctx.strokeStyle = 'rgba(184, 151, 99, 0.22)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(70, 440 + i * 18);
    ctx.bezierCurveTo(320, 390 + i * 12, 680, 490 + i * 10, 954, 420 + i * 16);
    ctx.stroke();
  }

  // Centered title "энергетика" in middle of wall per ТЗ p.4
  ctx.fillStyle = '#36322E';
  ctx.font = '700 84px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(lang === 'ru' ? 'энергетика' : 'power generation', 512, 565);

  ctx.fillStyle = BRAND_COLORS.gold;
  ctx.fillRect(392, 635, 240, 4);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates the Central Overhead Canopy Banner Texture.
 */
export function createCanopyTexture(lang: Lang, maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 2048, 0);
  grad.addColorStop(0, '#004E3E');
  grad.addColorStop(0.5, BRAND_COLORS.emerald);
  grad.addColorStop(1, '#004E3E');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 2048, 512);

  // Top & Bottom Champagne Gold Borders
  ctx.fillStyle = BRAND_COLORS.goldBright;
  ctx.fillRect(0, 0, 2048, 16);
  ctx.fillRect(0, 496, 2048, 16);

  // Subtle geometric curved wave lines
  ctx.strokeStyle = 'rgba(212, 179, 122, 0.25)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 460 - i * 24);
    ctx.bezierCurveTo(640, 120 + i * 18, 1400, 400 - i * 18, 2048, 90 + i * 22);
    ctx.stroke();
  }

  // Crest + Wordmark centered
  drawTaifCrest(ctx, 640, 245, 2.05, BRAND_COLORS.goldBright);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 148px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(lang === 'ru' ? 'ТАИФ' : 'TAIF', 840, 225);

  ctx.fillStyle = BRAND_COLORS.goldBright;
  ctx.font = '700 44px "Manrope", sans-serif';
  ctx.fillText(
    lang === 'ru' ? 'ГРУППА КОМПАНИЙ' : 'GROUP OF COMPANIES',
    846,
    330,
  );

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates an animated CanvasTexture for the 5.2m x 3.1m Central LED Video Wall.
 */
export function createDynamicVideoWall(maxAnisotropy: number) {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 768;
  const ctx = canvas.getContext('2d')!;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;

  const drawFrame = (time: number, lang: Lang, dynamicMode: boolean) => {
    const bgGrad = ctx.createRadialGradient(640, 384, 80, 640, 384, 780);
    bgGrad.addColorStop(0, '#007C64');
    bgGrad.addColorStop(0.55, BRAND_COLORS.emerald);
    bgGrad.addColorStop(1, '#003E31');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1280, 768);

    // Sweeping gold Bezier mesh waves (like corporate visual identity)
    const phase = dynamicMode ? time * 0.65 : time * 0.22;
    for (let i = 0; i < 16; i++) {
      const alpha = 0.14 + 0.18 * Math.sin(phase + i * 0.35);
      ctx.strokeStyle = `rgba(212, 179, 122, ${alpha.toFixed(2)})`;
      ctx.lineWidth = i % 4 === 0 ? 2.4 : 1.2;
      ctx.beginPath();
      const yStart = 660 - i * 16 + Math.sin(phase + i * 0.2) * 14;
      const cp1y = 140 + i * 26 + Math.cos(phase * 0.8 + i * 0.3) * 28;
      const cp2y = 580 - i * 18 + Math.sin(phase * 0.7 + i * 0.25) * 24;
      const yEnd = 120 + i * 22;
      ctx.moveTo(0, yStart);
      ctx.bezierCurveTo(420, cp1y, 860, cp2y, 1280, yEnd);
      ctx.stroke();
    }

    // Center hero lockup: Winged Crest + ТАИФ / TAIF
    drawTaifCrest(ctx, 415, 340, 2.25, '#FFFFFF');

    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 132px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(lang === 'ru' ? 'ТАИФ' : 'TAIF', 590, 325);

    ctx.fillStyle = BRAND_COLORS.goldBright;
    ctx.font = '700 36px "Manrope", sans-serif';
    ctx.fillText(
      lang === 'ru' ? 'ГРУППА КОМПАНИЙ' : 'GROUP OF COMPANIES',
      596,
      410,
    );

    // Three pillars tagline
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.font = '500 30px "Manrope", sans-serif';
    ctx.fillText(
      lang === 'ru'
        ? 'стабильность   ·   устойчивость   ·   развитие'
        : 'stability   ·   sustainability   ·   growth',
      640,
      540,
    );

    // Bottom 3-company unified footer strip on the LED wall
    ctx.fillStyle = 'rgba(0, 35, 28, 0.55)';
    ctx.fillRect(140, 610, 1000, 96);
    ctx.strokeStyle = 'rgba(212, 179, 122, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(140, 610, 1000, 96);

    const cols = [
      {
        title: lang === 'ru' ? 'АО «ТАИФ-НК»' : 'TAIF-NK',
        sub: lang === 'ru' ? 'нефтепереработка' : 'oil refining',
        x: 310,
      },
      {
        title: lang === 'ru' ? 'АО «ТГК-16»' : 'TGC-16',
        sub: lang === 'ru' ? 'энергетика' : 'power generation',
        x: 640,
      },
      {
        title: lang === 'ru' ? 'ООО «ТАИФ-НК АЗС»' : 'TAIF-NK AZS',
        sub: lang === 'ru' ? 'автозаправочная сеть' : 'fuel stations',
        x: 970,
      },
    ];

    cols.forEach((c) => {
      ctx.fillStyle = BRAND_COLORS.goldBright;
      ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(c.title, c.x, 648);
      ctx.fillStyle = 'rgba(244, 243, 238, 0.85)';
      ctx.font = '500 20px "Manrope", sans-serif';
      ctx.fillText(c.sub, c.x, 682);
    });

    texture.needsUpdate = true;
  };

  drawFrame(0, 'ru', false);
  return { texture, drawFrame };
}

/**
 * Generates crisp corporate TV presentation screens for each subsidiary zone.
 */
export function createZoneTvTexture(
  zone: 'taif_nk' | 'tgc_16' | 'taif_azs',
  lang: Lang,
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 432;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 768, 432);
  if (zone === 'taif_nk') {
    grad.addColorStop(0, '#0E2D26');
    grad.addColorStop(1, '#005644');
  } else if (zone === 'tgc_16') {
    grad.addColorStop(0, '#1C2523');
    grad.addColorStop(1, '#2D3C38');
  } else {
    grad.addColorStop(0, '#004E3E');
    grad.addColorStop(1, '#00735B');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 432);

  // Accent lines
  ctx.strokeStyle = 'rgba(212, 179, 122, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, 720, 384);

  drawTaifCrest(ctx, 130, 125, 0.85, BRAND_COLORS.goldBright);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 42px "Plus Jakarta Sans", sans-serif';
  const title =
    zone === 'taif_nk'
      ? lang === 'ru'
        ? 'АО «ТАИФ-НК»'
        : 'TAIF-NK'
      : zone === 'tgc_16'
        ? lang === 'ru'
          ? 'АО «ТГК-16»'
          : 'TGC-16'
        : lang === 'ru'
          ? 'ООО «ТАИФ-НК АЗС»'
          : 'TAIF-NK AZS';
  ctx.fillText(title, 215, 118);

  ctx.fillStyle = BRAND_COLORS.goldBright;
  ctx.font = '600 24px "Manrope", sans-serif';
  const sub =
    zone === 'taif_nk'
      ? lang === 'ru'
        ? 'Глубокая переработка нефти · Евро-6'
        : 'Deep Oil Refining · Euro-6 Standards'
      : zone === 'tgc_16'
        ? lang === 'ru'
          ? 'Надежное тепло и электроэнергия'
          : 'Reliable Heat & Power Generation'
        : lang === 'ru'
          ? 'Современная автозаправочная сеть'
          : 'Modern Retail Fuel Station Network';
  ctx.fillText(sub, 215, 160);

  // Infographic bars
  const bars =
    zone === 'taif_nk'
      ? [0.92, 0.84, 0.96, 0.78]
      : zone === 'tgc_16'
        ? [0.88, 0.94, 0.82, 0.91]
        : [0.86, 0.9, 0.95, 0.88];
  bars.forEach((v, idx) => {
    const bx = 76 + idx * 165;
    const bh = v * 120;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.fillRect(bx, 235, 110, 130);
    ctx.fillStyle = idx % 2 === 0 ? BRAND_COLORS.goldBright : '#2AB093';
    ctx.fillRect(bx, 365 - bh, 110, bh);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates realistic warm oak slat wood texture for the central feature wall.
 */
export function createWoodSlatTexture(
  baseHex: string,
  grooveHex: string,
  slatCount: number,
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 1024, 1024);

  const slatW = 1024 / slatCount;
  for (let i = 0; i < slatCount; i++) {
    const x = i * slatW;
    // Slight per-slat natural tone variation
    const shade = ((i * 37) % 14) - 7;
    ctx.fillStyle = `rgba(${shade > 0 ? 255 : 0}, ${shade > 0 ? 245 : 0}, ${shade > 0 ? 230 : 0}, ${Math.abs(shade) * 0.008})`;
    ctx.fillRect(x, 0, slatW, 1024);

    // Subtle vertical wood grain streaks
    ctx.fillStyle = 'rgba(40, 22, 10, 0.06)';
    for (let g = 0; g < 6; g++) {
      const gx = x + ((g * 17 + i * 7) % (slatW * 0.8));
      ctx.fillRect(gx, 0, 1.5, 1024);
    }

    // Shadow groove between slats
    ctx.fillStyle = grooveHex;
    ctx.fillRect(x, 0, slatW * 0.22, 1024);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates clean terrazzo/architectural exhibition floor texture.
 */
export function createPodiumFloorTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#EFECE5';
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle large-format porcelain slab grid
  ctx.strokeStyle = 'rgba(130, 122, 110, 0.14)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 4; i++) {
    const p = i * 256;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, 1024);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(1024, p);
    ctx.stroke();
  }

  // Fine mineral flecks
  for (let i = 0; i < 900; i++) {
    const x = (i * 197) % 1024;
    const y = (i * 313) % 1024;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(184, 151, 99, 0.12)' : 'rgba(110, 105, 98, 0.08)';
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates subtle radial contact shadow plane to ground the stand in the expo hall.
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(256, 256, 40, 256, 256, 250);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
  grad.addColorStop(0.65, 'rgba(0, 0, 0, 0.28)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates industrial ground markings texture for the 3D Refinery & CHP-3 scale models.
 */
export function createPlantBaseTexture(
  variant: 'refinery' | 'chp3',
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = variant === 'refinery' ? '#2B3130' : '#323937';
  ctx.fillRect(0, 0, 1024, 768);

  // Process zones / concrete pads
  ctx.fillStyle = '#404846';
  ctx.fillRect(48, 48, 928, 672);

  // Internal plant road grid
  ctx.fillStyle = '#252928';
  ctx.fillRect(36, 360, 952, 46);
  ctx.fillRect(485, 36, 46, 696);

  // Crisp road lane markings
  ctx.strokeStyle = 'rgba(212, 179, 122, 0.55)';
  ctx.lineWidth = 3;
  ctx.setLineDash([18, 14]);
  ctx.beginPath();
  ctx.moveTo(45, 383);
  ctx.lineTo(975, 383);
  ctx.moveTo(508, 45);
  ctx.lineTo(508, 720);
  ctx.stroke();
  ctx.setLineDash([]);

  // Concrete equipment foundations
  ctx.fillStyle = '#535C5A';
  ctx.fillRect(85, 80, 355, 240);
  ctx.fillRect(570, 80, 360, 240);
  ctx.fillRect(85, 445, 355, 240);
  ctx.fillRect(570, 445, 360, 240);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a high-contrast interactive touch-screen display texture for the
 * Refinery (ТАИФ-НК) and Kazan CHP-3 (ТГК-16) touchscreen stands ("экран на стойке").
 */
export function createTouchTableBezelTexture(
  variant: 'refinery' | 'chp3',
  lang: Lang,
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 800;
  const ctx = canvas.getContext('2d')!;

  // Deep obsidian-emerald glass interface background
  const grad = ctx.createLinearGradient(0, 0, 1280, 800);
  grad.addColorStop(0, '#07110F');
  grad.addColorStop(0.55, '#0D211C');
  grad.addColorStop(1, '#060D0B');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1280, 800);

  // Subtle architectural grid lines
  ctx.strokeStyle = 'rgba(42, 176, 147, 0.1)';
  ctx.lineWidth = 1;
  for (let gx = 40; gx < 1280; gx += 48) {
    ctx.beginPath();
    ctx.moveTo(gx, 110);
    ctx.lineTo(gx, 660);
    ctx.stroke();
  }
  for (let gy = 110; gy < 660; gy += 48) {
    ctx.beginPath();
    ctx.moveTo(40, gy);
    ctx.lineTo(900, gy);
    ctx.stroke();
  }

  // Outer gold bezel hairline
  ctx.strokeStyle = 'rgba(212, 179, 122, 0.5)';
  ctx.lineWidth = 3;
  ctx.strokeRect(20, 20, 1240, 760);

  // Top Header Bar
  ctx.fillStyle = 'rgba(0, 104, 84, 0.5)';
  ctx.fillRect(32, 32, 1216, 86);
  drawTaifCrest(ctx, 92, 75, 0.46, BRAND_COLORS.goldBright);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 30px "Plus Jakarta Sans", sans-serif';
  const title =
    variant === 'refinery'
      ? lang === 'ru'
        ? 'АО «ТАИФ-НК» · ИНТЕРАКТИВНЫЙ МАКЕТ НПЗ'
        : 'TAIF-NK · INTERACTIVE REFINERY MODEL'
      : lang === 'ru'
        ? 'АО «ТГК-16» · ИНТЕРАКТИВНЫЙ МАКЕТ КАЗАНСКОЙ ТЭЦ-3'
        : 'TGC-16 · INTERACTIVE KAZAN CHP-3 MODEL';
  ctx.fillText(title, 150, 75);

  ctx.textAlign = 'right';
  ctx.fillStyle = BRAND_COLORS.goldBright;
  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.fillText(variant === 'refinery' ? '1150 × 800 · TOUCH 3D' : '138.5 × 89 · TOUCH 3D', 1220, 75);

  // Central Interactive 3D Isometric Plant Viewport Frame
  ctx.fillStyle = 'rgba(4, 14, 12, 0.72)';
  ctx.fillRect(42, 140, 820, 490);
  ctx.strokeStyle = 'rgba(212, 179, 122, 0.4)';
  ctx.lineWidth = 2;
  ctx.strokeRect(42, 140, 820, 490);

  if (variant === 'refinery') {
    // Draw clean schematic 3D-isometric Refinery silhouettes on screen
    // Ground platform perspective grid
    ctx.strokeStyle = 'rgba(0, 168, 135, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(110, 510);
    ctx.lineTo(450, 355);
    ctx.lineTo(790, 510);
    ctx.lineTo(450, 610);
    ctx.closePath();
    ctx.stroke();

    // Distillation Towers (left-center)
    const towers = [
      { x: 250, y: 470, w: 32, h: 195 },
      { x: 305, y: 455, w: 40, h: 240 },
      { x: 365, y: 475, w: 28, h: 165 },
    ];
    towers.forEach((tw) => {
      const tGrad = ctx.createLinearGradient(tw.x, tw.y - tw.h, tw.x + tw.w, tw.y);
      tGrad.addColorStop(0, '#D4B37A');
      tGrad.addColorStop(1, '#7A6136');
      ctx.fillStyle = tGrad;
      ctx.fillRect(tw.x, tw.y - tw.h, tw.w, tw.h);
      ctx.strokeStyle = '#FFF4D8';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(tw.x, tw.y - tw.h, tw.w, tw.h);
      // Service ring lines
      for (let ry = tw.y - tw.h + 36; ry < tw.y - 20; ry += 42) {
        ctx.fillStyle = '#00A887';
        ctx.fillRect(tw.x - 6, ry, tw.w + 12, 5);
      }
    });

    // Hydrocracking Reactor Block + Truss
    ctx.fillStyle = 'rgba(0, 140, 114, 0.45)';
    ctx.fillRect(435, 340, 125, 135);
    ctx.strokeStyle = '#5EEAD4';
    ctx.lineWidth = 2;
    ctx.strokeRect(435, 340, 125, 135);
    [458, 495, 532].forEach((rx) => {
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(rx - 10, 355, 20, 112);
    });

    // Cylindrical Storage Tanks + LPG Spheres (right)
    [615, 690].forEach((tx) => {
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(tx - 26, 445, 52, 48);
      ctx.beginPath();
      ctx.ellipse(tx, 445, 26, 9, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#D4B37A';
      ctx.fill();
    });
    [605, 665, 725].forEach((sx) => {
      ctx.beginPath();
      ctx.arc(sx, 535, 20, 0, Math.PI * 2);
      ctx.fillStyle = '#94A3B8';
      ctx.fill();
      ctx.strokeStyle = '#D4B37A';
      ctx.stroke();
    });

    // Flare Stack & Flame
    ctx.strokeStyle = '#D4B37A';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(155, 495);
    ctx.lineTo(165, 235);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(165, 224, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#FB923C';
    ctx.fill();

    // Hotspots
    [
      { x: 325, y: 270, n: '01' },
      { x: 495, y: 390, n: '02' },
      { x: 660, y: 455, n: '03' },
    ].forEach((pt) => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 18, 0, Math.PI * 2);
      ctx.fillStyle = '#006854';
      ctx.fill();
      ctx.strokeStyle = '#D4B37A';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 15px "JetBrains Mono", monospace';
      ctx.fillText(pt.n, pt.x, pt.y + 1);
    });
  } else {
    // Draw clean schematic 3D-isometric Kazan CHP-3 Power Plant on screen
    ctx.strokeStyle = 'rgba(212, 179, 122, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(95, 515);
    ctx.lineTo(450, 355);
    ctx.lineTo(795, 515);
    ctx.lineTo(450, 610);
    ctx.closePath();
    ctx.stroke();

    // Twin Hyperbolic Cooling Towers
    [225, 345].forEach((cx) => {
      ctx.beginPath();
      ctx.moveTo(cx - 42, 485);
      ctx.quadraticCurveTo(cx - 20, 365, cx - 32, 265);
      ctx.lineTo(cx + 32, 265);
      ctx.quadraticCurveTo(cx + 20, 365, cx + 42, 485);
      ctx.closePath();
      const cGrad = ctx.createLinearGradient(cx - 40, 265, cx + 40, 485);
      cGrad.addColorStop(0, '#F1F5F9');
      cGrad.addColorStop(1, '#94A3B8');
      ctx.fillStyle = cGrad;
      ctx.fill();
      ctx.strokeStyle = '#D4B37A';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Steam mist ring
      ctx.beginPath();
      ctx.ellipse(cx, 240, 28, 12, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(226, 232, 240, 0.32)';
      ctx.fill();
    });

    // Main Turbine & CCGT Hall
    ctx.fillStyle = '#334155';
    ctx.fillRect(425, 380, 200, 115);
    ctx.strokeStyle = '#00A887';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(425, 380, 200, 115);
    ctx.fillStyle = '#006854';
    ctx.fillRect(425, 368, 200, 14);

    // Tall Striped Flue Chimneys
    [545, 610].forEach((sx, idx) => {
      const topY = idx === 0 ? 195 : 225;
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(sx - 9, topY, 18, 380 - topY);
      ctx.fillStyle = '#B91C1C';
      ctx.fillRect(sx - 9, topY + 18, 18, 14);
      ctx.fillRect(sx - 9, topY + 52, 18, 14);
    });

    // 220 kV Outdoor Switchyard (right)
    ctx.strokeStyle = '#5EEAD4';
    ctx.lineWidth = 2;
    for (let px = 665; px <= 755; px += 45) {
      ctx.strokeRect(px, 435, 32, 65);
    }

    // Hotspots
    [
      { x: 285, y: 345, n: '01' },
      { x: 525, y: 435, n: '02' },
      { x: 710, y: 465, n: '03' },
    ].forEach((pt) => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 18, 0, Math.PI * 2);
      ctx.fillStyle = '#006854';
      ctx.fill();
      ctx.strokeStyle = '#D4B37A';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 15px "JetBrains Mono", monospace';
      ctx.fillText(pt.n, pt.x, pt.y + 1);
    });
  }

  // Right Side Touch Navigation Cards (4 vertical modules)
  const buttons =
    variant === 'refinery'
      ? lang === 'ru'
        ? [
            { title: 'ЭЛОУ-АВТ', sub: 'Первичная переработка' },
            { title: 'КГПТО', sub: 'Глубокий крекинг' },
            { title: 'СУГ и Парк', sub: 'Резервуары и эстакада' },
            { title: '19 Образцов', sub: 'Каталог продукции' },
          ]
        : [
            { title: 'CDU / VDU', sub: 'Primary Distillation' },
            { title: 'Hydrocracking', sub: 'Deep Conversion' },
            { title: 'LPG & Tanks', sub: 'Storage & Racks' },
            { title: '19 Samples', sub: 'Product Lineup' },
          ]
      : lang === 'ru'
        ? [
            { title: 'Градирни', sub: 'Оборотное охлаждение' },
            { title: 'Турбинный цех', sub: 'Генерация тепла' },
            { title: 'ПГУ-блок', sub: 'Парогазовый цикл' },
            { title: 'ОРУ 220 кВ', sub: 'Выдача мощности' },
          ]
        : [
            { title: 'Cooling Towers', sub: 'Closed-Loop Water' },
            { title: 'Turbine Hall', sub: 'Combined Heat & Power' },
            { title: 'CCGT Unit', sub: 'Gas-Steam Cycle' },
            { title: '220 kV Grid', sub: 'Power Substation' },
          ];

  buttons.forEach((btn, i) => {
    const bx = 886;
    const by = 140 + i * 126;
    const bw = 352;
    const bh = 112;
    ctx.fillStyle = i === 0 ? 'rgba(0, 104, 84, 0.7)' : 'rgba(255, 255, 255, 0.06)';
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = i === 0 ? BRAND_COLORS.goldBright : 'rgba(212, 179, 122, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, by, bw, bh);

    ctx.textAlign = 'left';
    ctx.fillStyle = BRAND_COLORS.goldBright;
    ctx.font = '700 17px "JetBrains Mono", monospace';
    ctx.fillText(`0${i + 1}`, bx + 20, by + 32);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(btn.title, bx + 62, by + 33);

    ctx.fillStyle = '#B8C4BF';
    ctx.font = '500 18px "Manrope", sans-serif';
    ctx.fillText(btn.sub, bx + 20, by + 76);
  });

  // Bottom Interactive Prompt Strip
  ctx.fillStyle = 'rgba(0, 104, 84, 0.25)';
  ctx.fillRect(42, 654, 1196, 92);
  ctx.strokeStyle = 'rgba(212, 179, 122, 0.35)';
  ctx.strokeRect(42, 654, 1196, 92);

  ctx.textAlign = 'center';
  ctx.fillStyle = BRAND_COLORS.goldBright;
  ctx.font = '700 24px "Manrope", sans-serif';
  ctx.fillText(
    lang === 'ru'
      ? 'ИНТЕРАКТИВНЫЙ ТАЧ-ЭКРАН · КОСНИТЕСЬ ДЛЯ ПРОСМОТРА УЗЛОВ'
      : 'INTERACTIVE TOUCH DISPLAY · TAP TO EXPLORE PROCESS UNITS',
    640,
    700,
  );

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}


