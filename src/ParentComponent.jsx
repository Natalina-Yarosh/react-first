import "./App.css";
import { useState } from "react";
import ChildComponent from "./ChildComponent";
import SiblingComponent from "./SiblingComponent";

function ParentComponent() {
  const [counter, setCounter] = useState(0);

  const setRandomValue = () => {
    const randomValue = Math.floor(Math.random() * 10) + 1;
    setCounter(randomValue);
  };

  return (
    <>
      <h1>Значение счетчика: {counter}</h1>
      <div>
        <button onClick={() => setCounter((state) => state + 1)}>
          Увеличить
        </button>
        <button onClick={() => setCounter(0)}>Сбросить</button>
        <button onClick={setRandomValue}>Случайное значение</button>
        <button
          onClick={() => setCounter((state) => (state > 0 ? state - 1 : 0))}
        >
          Уменьшить
        </button>
      </div>

      <ChildComponent name="сенсей" counter={counter} />
      <SiblingComponent />
    </>
  );
}

export default ParentComponent;
