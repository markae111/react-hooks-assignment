import React, { useState } from "react";

const TodoList = () => {
  const [todos, setTodo] = useState([]);
  const [task, setTask] = useState("");

  function addTask() {
    setTodo([...todos, task]);
    setTask("");
  }
  function deleteTask(index) {
    const newTodo = todos.filter((_, i) => i !== index);
    setTodo(newTodo);
  }
  return (
    <>
      <div>TodoList</div>
      <div>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{ padding: "11px", margin: "8px", fontSize: "15px" }}
        />
        <button onClick={addTask}>add</button>
      </div>

      <div>
        {todos.map((todo, index) => {
          return (
            <li key={index}>
              {todo}
              <button
                onClick={() => deleteTask(index)}
                style={{
                  padding: "11px",
                  margin: "20px",
                }}
              >
                DELETE
              </button>
            </li>
          );
        })}
      </div>
    </>
  );
};

export default TodoList;
