import "./App.css";
import { useState } from "react";

function UserProfile() {
  const [user, setUser] = useState({
    name: "Иван",
    age: 25,
    isActive: true,
  });
  return (
    <>
      <div className="card">
        <h3>Профиль пользователя</h3>
        <ul>
          <li>Имя: {user.name}</li>
          <li>Возраст: {user.age}</li>
          <li>Активен: {user.isActive ? "yes" : "no"}</li>
        </ul>
        <div>
          <button
            onClick={() =>
              setUser((oldState) => ({
                ...oldState,
                name: "master react",
              }))
            }
          >
            Сменить имя
          </button>
          <button
            onClick={() =>
              setUser((oldState) => ({
                ...oldState,
                age: oldState.age + 1,
              }))
            }
          >
            Увеличить возраст
          </button>
          <button
            onClick={() =>
              setUser((oldState) => ({
                ...oldState,
                isActive: !oldState.isActive,
              }))
            }
          >
            Переключить активность
          </button>
        </div>
      </div>
    </>
  );
}

export default UserProfile;
