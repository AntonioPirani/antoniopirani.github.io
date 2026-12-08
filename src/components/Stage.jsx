import './Stage.css';

/**
 * Full-screen container for the whole scene.
 * Children are positioned relative to it and sized with container queries units (no windows or pixel scaling).
 * @param {object} props
 * @param {React.ReactNode} props.children - Elements to show inside the stage.
 */
function Stage({ children }) {
  return <div className="stage">{children}</div>;
}

export default Stage;