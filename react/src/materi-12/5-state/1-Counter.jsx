import { useState } from 'react';

const initialState = 0;

function Counter() {
  const [count, setCount] = useState(initialState);

  function addCount() {
    setCount((counter) => counter + 1);
  }
  function subtractCount() {
    setCount((counter) => counter - 1);
  }
  function reset() {
    setCount(initialState);
  }
  return (
    <div className="flex flex-col items-center ">
      <h2>Counter</h2>
      <p>{count}</p>
      <div className="flex justify-between w-[50%] items-center">
        <button
          onClick={addCount}
          className="bg-blue-500 w-20 text-white font-bold"
        >
          +
        </button>
        <button
          onClick={subtractCount}
          className="bg-red-500 w-20 text-white font-bold"
        >
          -
        </button>
        <button
          onClick={reset}
          className="bg-green-500 w-20 text-white font-bold"
        >
          reset
        </button>
      </div>
    </div>
  );
}
export default Counter;
