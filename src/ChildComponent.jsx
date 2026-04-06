import "./App.css";

function ChildComponent({ name, counter }) {
  return (
    <>
      <p className="text">
        Привет, {name}! Текущий счетчик дочернего компонента: {counter}
      </p>
    </>
  );
}

export default ChildComponent;
