import './MainMenu.css';

/**
 * Vertical menu on the left side of the start screen.
 * @param {object} props
 * @param {{ id: string, label: string }[]} props.items - Menu entries to show.
 * @param {number} props.selected - Index of the highlighted entry.
 * @param {(index: number) => void} props.onSelect  - Called when an entry is hovered.
 * @param {(index: number) => void} props.onOpen    - Called when an entry is clicked.
 * @param {boolean} props.hidden - Slides the menu out of view when true.
 * @param {string} props.time - Time for menu colour change.
 */
function MainMenu({ items, selected, onSelect, onOpen, hidden, time }) {
  return (
    <ul className={`main-menu ${time}${hidden ? ' hidden' : ''}`}>
      {items.map((item, i) => (
        <li
          key={item.id}
          className={i === selected ? 'menu-item selected' : 'menu-item'}
          onMouseEnter={() => onSelect(i)}
          onClick={() => onOpen(i)}
        >
          <span className="cursor">&gt;</span>
          {item.label}
        </li>
      ))}
    </ul>
  );
}

export default MainMenu;