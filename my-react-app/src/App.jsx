import "./App.css";
import Counter from "./components/Counter";
import UserData from "./components/UserData";
import TodoList from "./components/TodoList";
function App() {
  return (
    <>
      <Counter />
      <br /> <br />
      <UserData /> <br />
      <TodoList />
    </>
  );
}

export default App;
