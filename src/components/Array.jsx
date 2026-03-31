function MyArray({ newArray }) {
  return (
    <ul>
      {newArray.map((elem) => {
        return <li key={elem}>{elem}</li>;
      })}
    </ul>
  );
}
export default MyArray;
