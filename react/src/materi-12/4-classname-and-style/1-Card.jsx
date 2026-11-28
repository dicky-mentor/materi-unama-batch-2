import { clsx } from 'clsx';
import { useState } from 'react';

function Card({ title, description }) {
  const [dark, setDark] = useState(false);

  return (
    <div className="bg-blue-500 text-white h-80 m-5 flex flex-col items-start justify-between p-5">
      <h2 className="w-full text-center">{title}</h2>
      <p>{description}</p>

      <div className="w-full">
        <button className="bg-red-500 w-[80%] p-2 rounded-full">Beli</button>
        <div
          className={clsx('p-6 rounded-lg shadow-md transition-colors', {
            'bg-slate-900 text-white border-slate-700': dark,
            'bg-white text-slate-900 border-slate-200': !dark,
          })}
        >
          Kotak
        </div>
      </div>
    </div>
  );
}

export default Card;
