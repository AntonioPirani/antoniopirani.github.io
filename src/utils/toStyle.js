import { SCENE_WIDTH, SCENE_HEIGHT } from '../data/scene';

/**
 * Converts a position in art pixels to CSS percentages of the scene.
 * @param {{ x: number, y: number, w: number, h?: number }} item - Position and size in art pixels.
 * @returns {object} Inline style with left, top, width and (if given) height.
 */
export function toStyle(item) {
  const style = {
    left: `${(item.x / SCENE_WIDTH) * 100}%`,
    top: `${(item.y / SCENE_HEIGHT) * 100}%`,
    width: `${(item.w / SCENE_WIDTH) * 100}%`,
  };
  if (item.h) {
    style.height = `${(item.h / SCENE_HEIGHT) * 100}%`;
  }
  return style;
}