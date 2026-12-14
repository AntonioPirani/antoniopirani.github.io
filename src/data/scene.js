/** Size of the pixel art scene in pixels */
export const SCENE_WIDTH = 560;
export const SCENE_HEIGHT = 270;


/** Position of the window images for sky and mountain. */
export const viewArea = { x: 56, y: 30, w: 160 };

/** Position of the window frame */
export const frameArea = { x: 43, y: 20, w: 188 };

/**
 * The visible opening inside the frame, in scene pixels.
 * Clouds, fog, rain and snow are clipped to this area.
 */
export const glassArea = { x: 57, y: 31, w: 159, h: 84 };

/** Widths of the strips and tiles, in art pixels. */
export const stripWidths = { big: 380, small: 330, covered: 380, fog: 380 };
export const TILE_SIZE = 32;

/** Layers drawn behind the window. */
export const backLayers = [
  { id: 'room', src: '/sprites/room.png', x: 0, y: 0, w: 560 },
];

/** Layers drawn in front of the window, in order. */
export const frontLayers = [
  { id: 'desk', src: '/sprites/desk.png', x: 252, y: 172, w: 308 },
  { id: 'monitor', src: '/sprites/monitor.png', x: 327, y: 45, w: 162 },
  { id: 'keyboard', src: '/sprites/keyboard.png', x: 305, y: 200, w: 142 },
  { id: 'mouse', src: '/sprites/mouse.png', x: 455, y: 212, w: 26 },
];

/** Position of the screen overlays */
export const screenArea = { x: 327, y: 45, w: 162 };

/** The whole scene, for full-size layers
 * starts on top left of the screen
 */
export const sceneArea = { x: 0, y: 0, w: 560 };

/** Default image shown on the monitor screen */
export const WALLPAPER = '/sprites/screens/wallpaper.png';

/** The light switch on the wall, both ON and OFF */
export const lightSwitch = {
  on: '/sprites/switch_on.png',
  off: '/sprites/switch_off.png',
  x: 513, y: 124, w: 34,
};