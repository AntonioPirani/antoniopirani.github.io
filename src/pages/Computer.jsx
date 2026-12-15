import './Computer.css';

/**
 * Full-page content of the opened menu entry, shown after the zoom.
 * @param {object} props
 * @param {{ id: string, label: string }} props.item - The opened menu entry.
 * @param {() => void} props.onClose - Called when the Back button is clicked.
 * @param {boolean} props.closing - Fades the content out when true.
 */
function Computer({ item, onClose, closing }) {
  return (
    <div className={closing ? 'computer closing' : 'computer'}>
      <div className="computer-screen">
        <button className="back-button" onClick={onClose}>&lt; Back</button>
        <h1>{item.label}</h1>
        <p>Content coming soon.</p>
      </div>
    </div>
  );
}

export default Computer;