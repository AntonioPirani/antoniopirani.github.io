import './MainMenu.css';

function MainMenu({ items, selected, onSelect, onOpen }) {
  return (
    <ul className="main-menu">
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