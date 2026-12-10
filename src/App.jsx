import { useState, useEffect } from 'react';
import Stage from './components/Stage';
import MainMenu from './components/MainMenu';
import Computer from './components/Computer';
import Room from './components/Room';
import { menuItems } from './data/menuItems';

/**
 * Root component. Holds the menu state and handles keyboard navigation.
 */
function App() {
  const [selected, setSelected] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  /**
   * Selects a menu entry and zooms into the computer screen.
   * @param {number} i - Index of the entry to open.
   */
  function openItem(i) {
    setSelected(i);
    setIsOpen(true);
  }

  /**
   * Zooms back out to the start screen.
   */
  function closeItem() {
    setIsOpen(false);
  }

  useEffect(() => {
    /**
     * Handles arrow keys and Enter on the start screen, and Esc when open.
     * @param {KeyboardEvent} e - The key press event.
     */
    function handleKey(e) {
      if (isOpen) {
        if (e.key === 'Escape') closeItem();
        return;
      }
      if (e.key === 'ArrowDown') {
        setSelected((selected + 1) % menuItems.length);
      } else if (e.key === 'ArrowUp') {
        setSelected((selected - 1 + menuItems.length) % menuItems.length);
      } else if (e.key === 'Enter') {
        openItem(selected);
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selected, isOpen]);

  return (
    <Stage>
      <Room preview={menuItems[selected].preview} time="day" weather="clear" />
      <MainMenu
        items={menuItems}
        selected={selected}
        onSelect={setSelected}
        onOpen={openItem}
        hidden={isOpen}
      />
      {isOpen && <Computer item={menuItems[selected]} onClose={closeItem} />}
    </Stage>
  );
}

export default App;