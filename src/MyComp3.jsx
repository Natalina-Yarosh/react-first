import { useState } from 'react';

const MyComp3 = ({ title }) => {
  const [state, setState] = useState('#ffffff');

  function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
  }

  return (
    <>
      <h1>{title}</h1>
      <button
        style={{ backgroundColor: state }}
        onClick={() => setState(getRandomColor())}
      >
        изменить цвет
      </button>
    </>
  );
};

export default MyComp3;
