import "./App.css";
import { useState } from "react";

function SiblingComponent() {
  const [text, setText] = useState("I love learning");
  return (
    <>
      <p>{text}</p>
      <button onClick={() => setText("Redev")}>Изменить текст</button>
    </>
  );
}

export default SiblingComponent;
