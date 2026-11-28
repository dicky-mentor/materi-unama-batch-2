import { useState, useRef, useEffect } from 'react';

function CounterRef() {
  const [counter, setCounter] = useState(0);
  const prevCount = useRef(counter);

  useEffect(() => {
    prevCount.current = counter;
  }, [counter]);

  return (
    <div>
      <p>Current :{counter} </p>
      <p>Previous : {prevCount.current}</p>

      <button onClick={() => setCounter((prev) => prev + 1)}>Tambah</button>
    </div>
  );
}
export default CounterRef;
