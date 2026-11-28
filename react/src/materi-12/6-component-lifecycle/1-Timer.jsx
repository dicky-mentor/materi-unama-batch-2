import { useState, useEffect } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log('Mounting (Birth)');
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);

    return () => {
      console.log('Unmounting (Death)');
      clearInterval(id);
    };
  }, []);

  useEffect(() => {
    console.log('Updated (Growth) : ', seconds);
  }, [seconds]);
  return <p>Time : {seconds}</p>;
}

export default Timer;
