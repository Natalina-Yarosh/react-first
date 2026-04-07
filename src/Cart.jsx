import "./App.css";
import { useState } from "react";

function Cart() {
  const [cart, setCart] = useState([
    { id: 1, title: "Футболка", count: 1 },
    { id: 2, title: "Кепка", count: 2 },
  ]);
  return (
    <>
      <div className="card">
        <h3>Корзина товаров</h3>

        <ul className="card__list">
          {cart.map((item) => (
            <li key={item.id}>
              <p className="card__text">
                {item.title} (Кол-во:{item.count})
              </p>

              <button
                onClick={() =>
                  setCart((oldState) =>
                    oldState.map((el) =>
                      el.id === item.id ? { ...el, count: el.count + 1 } : el,
                    ),
                  )
                }
              >
                +1
              </button>
              <button
                onClick={() =>
                  setCart((oldState) =>
                    oldState.filter((el) => el.id !== item.id),
                  )
                }
              >
                Удалить
              </button>
            </li>
          ))}
        </ul>
        {cart.length > 0 && (
          <button onClick={() => setCart([])}>Очистить корзину</button>
        )}

        {cart.length === 0 && <p>Корзина пуста</p>}
      </div>
    </>
  );
}

export default Cart;
