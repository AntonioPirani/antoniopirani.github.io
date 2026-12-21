import './Stage.css';

/**
 * Full-screen container for the whole scene.
 * Elements inside size themselves relative to the stage (using cqw/cqh units).
 * @param {object} props
 * @param {string} [props.className] - Extra classes, e.g. for motion settings.
 * @param {React.ReactNode} props.children - Elements to show inside the stage.
 */
function Stage({ className = '', children }) {
  return <div className={`stage ${className}`}>{children}</div>;
}

export default Stage;