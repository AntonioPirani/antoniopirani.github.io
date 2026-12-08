import './Computer.css';

/**
 * Monitor on the right side of the start screen.
 * Shows a preview of the selected entry or its full content when open.
 * @param {object} props
 * @param {{ id: string, label: string }} props.item - Currently selected menu entry.
 * @param {boolean} props.isOpen - Zooms the screen to full page when true.
 * @param {() => void} props.onClose - Called when the Back button is clicked.
 */
function Computer({ item, isOpen, onClose }) {
  return (
    <div className={isOpen ? 'computer zoomed' : 'computer'}>
      <div className="screen">
        {isOpen ? (
          <div className="screen-content">
            <button className="back-button" onClick={onClose}>&lt; Back</button>
            <h1>{item.label}</h1>
            <p>Content coming soon.</p>
          </div>
        ) : (
          <p>{item.label}</p>
        )}
      </div>
    </div>
  );
}

export default Computer;