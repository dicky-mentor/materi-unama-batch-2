import {
  useState,
  useEffect,
  useCallback,
  useReducer,
  useMemo,
  useContext,
} from 'react';

export function GreetingWithFunction({ name = 'Renday' }) {
  const [age, setAge] = useState(42);

  function handleAgeChange() {
    setAge((prev) => prev + 1);
  }

  return (
    <>
      <h1>Hello, {name}</h1>
      <p>{age}</p>
      <button onClick={handleAgeChange}>Klik</button>
    </>
  );
}
