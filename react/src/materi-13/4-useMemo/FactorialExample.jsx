import { useMemo, useState } from 'react';

const factorial = (n) => (n <= 1 ? 1 : n * factorial(n - 1));

function FactorialExample() {
  const [n, setN] = useState(10);
  const [text, setText] = useState('');

  const fact = useMemo(() => factorial(n), [n]);

  return (
    <div>
      <input type="number" value={n} onChange={(e) => setN(e.target.value)} />
      <p>Factorial : {fact}</p>
      <input
        type="text"
        onChange={(e) => setText(e.target.value)}
        placeholder="type..."
      />
    </div>
  );
}

export default FactorialExample;
