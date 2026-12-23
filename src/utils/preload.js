import { menuItems } from '../data/menuItems';

const DIR = '/sprites/window/';
const TIMES = ['day', 'sunset', 'night'];

/**
 * Lists every image the window and the room lighting can show.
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
      `${DIR}lighting/dark_${time}.png`,
      `${DIR}lighting/covered_${time}.png`,
      `${DIR}lighting/light_${time}.png`,
      `${DIR}lighting/lamp_${time}.png`,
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
    `${DIR}lighting/glow_monitor.png`,
  );
  return list;
}

/**
 * Lists the room images that aren't visible on load: the switch's "on" state,
 * the switched-off monitor, and the sprite sheets used during the zoom.
 * @returns {string[]} Image paths.
 */
function roomImages() {
  return [
    '/sprites/switch_on.png',
    '/sprites/monitor_off.png',
    '/sprites/screens/animation/monitor_turn.png',
    '/sprites/screens/animation/screen_turn.png',
  ];
}

/**
 * Downloads the screen previews, the turning windows, and all room and window images
 * in the background, so they show instantly the first time they are needed.
 */
export function preloadImages() {
  const all = [
    ...menuItems.map((item) => item.preview),
    ...menuItems.map((item) => item.previewDark),
    ...menuItems.map((item) => item.turn),
    ...menuItems.map((item) => item.turnDark),
    ...roomImages(),
    ...windowImages(),
  ];
  for (const src of all) {
    const img = new Image();
    img.src = src;
  }
}