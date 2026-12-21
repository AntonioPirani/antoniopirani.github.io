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
  { id: 'monitor', sheet: '/sprites/screens/animation/monitor_turn.png', x: 312, y: 30, w: 192, h: 187 },
  { id: 'keyboard', src: '/sprites/keyboard.png', x: 305, y: 200, w: 142 },
  { id: 'mouse', src: '/sprites/mouse.png', x: 455, y: 212, w: 26 },
];

/** Position of the screen overlays */
export const screenArea = { x: 327, y: 45, w: 162 };

/** The whole scene, for full-size layers
 * starts on top left of the screen
 */
export const sceneArea = { x: 0, y: 0, w: 560 };

/** One frame of the monitor/screen turn animation (all turn sheets have 8 frames). */
export const turnArea = { x: 312, y: 30, w: 192, h: 187 };

/** The screen (wallpaper) turning with the monitor. */
export const SCREEN_TURN = '/sprites/screens/animation/screen_turn.png';

/** The straight screen in the last frame: where the camera zooms to. */
export const zoomArea = { x: 330, y: 54, w: 155, h: 98 };

/** The light switch on the wall, both ON and OFF */
export const lightSwitch = {
  on: '/sprites/switch_on.png',
  off: '/sprites/switch_off.png',
  x: 513, y: 124, w: 34,
};

/** The monitor when switched off (dark screen). Same position as one frame of the turn sheets. */
export const monitorOff = { src: '/sprites/monitor_off.png', x: 327, y: 45, w: 162 };

/** Clickable area over the power button drawn on the monitor. */
export const powerButton = { x: 485, y: 149, w: 3, h: 6 };