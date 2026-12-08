import { useState, useEffect } from 'react';
import Stage from './components/Stage';
import MainMenu from './components/MainMenu';
import Computer from './components/Computer';
import { menuItems } from './data/menuItems';

function App() {
  const [selected, setSelected] = useState(0);

  function openItem(i) {
    console.log('Open:', menuItems[i].label);
  }

  useEffect(() => {
    function handleKey(e) {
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
  }, [selected]);

  return (
    <Stage>
      <MainMenu
        items={menuItems}
        selected={selected}
        onSelect={setSelected}
        onOpen={openItem}
      />
      <Computer item={menuItems[selected]} />
    </Stage>
  );
}

export default App;