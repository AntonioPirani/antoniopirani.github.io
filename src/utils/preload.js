import { menuItems } from '../data/menuItems';

const DIR = '/sprites/window/';
const TIMES = ['day', 'sunset', 'night'];

/**
 * Lists every image the window can show.
 * @returns {string[]} Image paths.
 */
function windowImages() {
  const list = [];
  for (const time of TIMES) {
    list.push(
      `${DIR}sky_${time}_clear.png`,
      `${DIR}sky_${time}_gray.png`,
      `${DIR}mountain_${time}_clear.png`,
      `${DIR}mountain_${time}_gray.png`,
      `${DIR}clouds_${time}_small.png`,
      `${DIR}clouds_${time}_big.png`,
      `${DIR}clouds_${time}_covered.png`,
      `${DIR}fog_${time}.png`,
      `${DIR}effects/dark_${time}.png`,
      `${DIR}effects/light_${time}.png`,
    );
  }
  list.push(
    `${DIR}rain_a.png`,
    `${DIR}rain_b.png`,
    `${DIR}snow_a.png`,
    `${DIR}snow_b.png`,
    `${DIR}lightning_a.png`,
    `${DIR}lightning_b.png`,
    `${DIR}snow_sill.png`,
    `${DIR}effects/filter_covered.png`,
    `${DIR}effects/glow_monitor.png`,
    '/sprites/switch_on.png',
    `${DIR}effects/light_lamp.png`,
  );
  return list;
}

/**
 * Downloads the screen previews and all window images in the background,
 * so they show instantly the first time they are needed.
 */
export function preloadImages() {
  const all = [...menuItems.map((item) => item.preview), ...windowImages()];
  for (const src of all) {
    const img = new Image();
    img.src = src;
  }
}