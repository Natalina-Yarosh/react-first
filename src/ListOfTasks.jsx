import "./App.css";
import { useState } from "react";

function ListOfTasks() {
  const [tasks, setTasks] = useState(["Купить хлеб", "Погулять с собакой"]);

  function generateRandomString() {
    return Math.random().toString(36).substring(2, 10);
  }
  return (
    <>
      <div className="card">
        <h3>Список задач:</h3>
        <ul className="card__list-circle">
          {tasks.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <div>
          <button
            onClick={() =>
              setTasks((oldState) => [...oldState, generateRandomString()])
            }
          >
            Добавить задачу
          </button>
          {tasks.length > 0 && (
            <button
              onClick={() => setTasks((oldState) => oldState.slice(0, -1))}
            >
              Удалить последнюю задачу
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export default ListOfTasks;
