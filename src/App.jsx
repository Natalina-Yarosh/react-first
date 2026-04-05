import "./App.css";
import MyComp from "./MyComp";
import MyComp1 from "./MyComp1";
import MyComp2 from "./MyComp2";
import MyComp3 from "./MyComp3";

function App() {
  return <>
  <MyComp title='Задание 1' />
  <MyComp1 title='Задание 2' text="Секретная информация=)"/>
  <MyComp2 title='Задание 3' />
  <MyComp3 title='Задание 4' />
  </>;
}

export default App;
