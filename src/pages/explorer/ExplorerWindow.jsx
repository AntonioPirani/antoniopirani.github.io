import './ExplorerWindow.css';
import { drives } from '../../data/links';

const ROOT = 'C:\\Users\\Antonio\\';
const ICONS = '/sprites/icons/';

/**
 * The shared file-explorer window used by every page:
 * title bar, navigation toolbar, sidebar, and a scrollable content area.
 * @param {object} props
 * @param {string} props.title - Text in the title bar.
 * @param {{ label: string, onClick?: () => void }[]} props.path - Address bar parts; parts with onClick are clickable.
 * @param {{ id: string, label: string, icon: string }[]} props.items - Pages listed in the sidebar.
 * @param {number} props.selected - Index of the current page.
 * @param {(index: number) => void} props.onNavigate - Called when a sidebar page is clicked.
 * @param {() => void} props.onClose - Called when the close button is clicked.
 * @param {() => void} [props.onBack] - Back arrow; disabled if missing.
 * @param {() => void} [props.onForward] - Forward arrow; disabled if missing.
 * @param {() => void} [props.onUp] - Up arrow; disabled if missing.
 * @param {string} [props.contentKey] - Changing it resets the content's scroll position.
 * @param {React.ReactNode} props.children - Page content.
 */
function ExplorerWindow({ title, path, items, selected, onNavigate, onClose, onBack, onForward, onUp, contentKey, children }) {
  return (
    <div className="explorer">
      <div className="explorer-titlebar">
        <span className="explorer-title">{title}</span>
        <div className="explorer-controls">
          <span className="explorer-control" aria-hidden="true">
            <img src={`${ICONS}minimise.svg`} alt="" />
          </span>
          <span className="explorer-control" aria-hidden="true">
            <img src={`${ICONS}maximise.svg`} alt="" />
          </span>
          <button className="explorer-control explorer-close" onClick={onClose} aria-label="Close" title='Close and go back to the room'>
            <img src={`${ICONS}close.svg`} alt="" />
          </button>
        </div>
      </div>

      <div className="explorer-toolbar">
        <div className="explorer-nav">
          <button onClick={onBack} disabled={!onBack} aria-label="Back" title="Back">←</button>
          <button onClick={onForward} disabled={!onForward} aria-label="Forward" title="Forward">→</button>
          <button onClick={onUp} disabled={!onUp} aria-label="Up one level" title="Up one level">↑</button>
        </div>
        <div className="explorer-address">
          {ROOT}
          {path.map((part, i) => (
            <span key={i}>
              {i > 0 && '\\'}
              {part.onClick ? (
                <button className="explorer-crumb" onClick={part.onClick} title={`Go to ${part.label}`}>{part.label}</button>
              ) : (
                part.label
              )}
            </span>
          ))}
        </div>
        <button className="explorer-filter" aria-label="Filter (coming soon)" title='Filter coming soon'>
          <img src={`${ICONS}filter.svg`} alt="" />
        </button>
        <input className="explorer-search" type="search" placeholder="Search" aria-label="Search (coming soon)" title='Search coming soon'/>
      </div>

      <div className="explorer-body">
        <nav className="explorer-sidebar">
          <p className="explorer-heading">Quick access</p>
          {items.map((item, i) => (
            <button
              key={item.id}
              className={i === selected ? 'explorer-link active' : 'explorer-link'}
              onClick={() => onNavigate(i)}
              title={`Open ${item.label}`}
            >
              <img className="explorer-link-icon" src={item.icon} alt="" />
              {item.label}
            </button>
          ))}

          <hr className="explorer-divider" />

          <p className="explorer-heading">Network</p>
          {drives.map((drive) => (
            <a key={drive.id} className="explorer-link" href={drive.url} target="_blank" rel="noreferrer">
              <img className="explorer-link-icon" src={drive.icon} alt="" />
              {drive.label}
            </a>
          ))}
        </nav>
        <main key={contentKey} className="explorer-content">{children}</main>
      </div>
    </div>
  );
}

export default ExplorerWindow;