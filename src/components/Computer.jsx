import './Computer.css';

function Computer({ item }) {
  return (
    <div className="computer">
      <div className="screen">{item.label}</div>
    </div>
  );
}

export default Computer;