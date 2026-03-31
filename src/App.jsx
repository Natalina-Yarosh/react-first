import "./App.css";
import MyNumber from "./components/Number";
import MyArray from "./components/Array";
import MyBoolean from "./components/Boolean";
import MyFunction from "./components/Function";
import MyObject from "./components/Object";
import MyString from "./components/String";

function App() {
  return (
    <>
      <MyNumber newNumber={10} />
      <MyArray newArray={[1, 2, 3]} />
      <MyBoolean newCondition={false} />
      <MyFunction newFunc={() => console.log("test func")} />
      <MyObject
        newObj={{
          name: "Natali",
          age: 100,
        }}
      />
      <MyString newString="I love react" />
    </>
  );
}

export default App;
