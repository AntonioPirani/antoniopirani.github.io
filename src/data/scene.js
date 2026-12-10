/** Size of the pixel art scene in pixels */
export const SCENE_WIDTH = 560;
export const SCENE_HEIGHT = 270;


/**
 * Static layers of the room, drawn in this order (first = furthest back)
 * x, y: top-left corner on the scene; w: image width; height is auto
 */
export const layers = [
  { id: 'room', src: '/sprites/room.png', x: 0, y: 0, w: 560 },
  { id: 'sky', src: '/sprites/window/sky_day_clear.png', x: 56, y: 30, w: 160 },
  { id: 'mountains', src: '/sprites/window/mountain_day_clear.png', x: 56, y: 30, w: 160 },
  { id: 'frame', src: '/sprites/window/window_frame.png', x: 43, y: 20, w: 188 },
  { id: 'desk', src: '/sprites/desk.png', x: 252, y: 172, w: 308 },
  { id: 'monitor', src: '/sprites/monitor.png', x: 327, y: 45, w: 162 },
  { id: 'keyboard', src: '/sprites/keyboard.png', x: 305, y: 200, w: 142 },
  { id: 'mouse', src: '/sprites/mouse.png', x: 455, y: 212, w: 26 },
  { id: 'wallpaper', src: '/sprites/screens/wallpaper.png', x: 327, y: 45, w: 162 },
];

/** Position of the screen overlays */
export const screenArea = { x: 327, y: 45, w: 162 };