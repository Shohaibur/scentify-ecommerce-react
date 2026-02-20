function Button({text}) {
  return (
    <button>{text}</button>
  );
}
function App() {
  return (
    <div className="app">
      <Button text="Add to Cart" />
      <Button text="Buy Now" />
      <Button text="Remove" />
    </div>
  );
}
export default App;