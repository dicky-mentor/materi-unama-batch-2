import { useState } from 'react';

function CounterBatching() {
  const [counter, setCounter] = useState(0);
  const tambah = () => {
    setCounter((count) => count + 1);
    setCounter((count) => count + 1);
    setCounter((count) => count + 1);
  };
  return (
    <div>
      <h2>{counter}</h2>
      <button onClick={tambah}>+</button>
    </div>
  );
}

export default CounterBatching;
