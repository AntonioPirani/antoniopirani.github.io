import './Stage.css';

/**
 * Full-screen container for the whole scene.
 * Elements inside size themselves relative to the stage (using cqw/cqh units).
 * @param {object} props
 * @param {string} [props.className] - Extra classes, e.g. for motion settings.
 * @param {'light' | 'dark'} [props.theme] - Colour theme of the pages.
 * @param {React.ReactNode} props.children - Elements to show inside the stage.
 */
function Stage({ className = '', theme = 'light', children }) {
  return <div className={`stage ${className}`} data-theme={theme}>{children}</div>;
}

export default Stage;