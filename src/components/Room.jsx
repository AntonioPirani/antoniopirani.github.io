import './Room.css';
import { SCENE_WIDTH, SCENE_HEIGHT, layers, screenArea } from '../data/scene';

/**
 * Converts a position in art pixels to CSS percentages of the scene.
 * @param {{ x: number, y: number, w: number }} item - Position and width in art pixels.
 * @returns {object} Inline style with left, top and width.
 */
function toStyle(item) {
  return {
    left: `${(item.x / SCENE_WIDTH) * 100}%`,
    top: `${(item.y / SCENE_HEIGHT) * 100}%`,
    width: `${(item.w / SCENE_WIDTH) * 100}%`,
  };
}

/**
 * The pixel art room: stacks the static layers and shows the current screen preview.
 * @param {object} props
 * @param {string} props.preview - Path of the image shown on the monitor screen.
 */
function Room({ preview }) {
  return (
    <div className="scene">
      {layers.map((layer) => (
        <img key={layer.id} className="layer" src={layer.src} alt="" style={toStyle(layer)} />
      ))}
      <img key={preview} className="layer screen-preview" src={preview} alt="" style={toStyle(screenArea)} />
    </div>
  );
}

export default Room;