import { useState } from "react";
import "./App.css";

function App() {

  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {

    if (input.trim() === "") {
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false
    };

    setTodos([...todos, newTodo]);

    setInput("");
  };


  const deleteTodo = (idToDelete) => {

    const updatedTodos = todos.filter(
      (todo) => todo.id !== idToDelete
    );

    setTodos(updatedTodos);
  };


  const toggleTodo = (id) => {

    const updatedTodos = todos.map((todo) => {

      if (todo.id === id) {
        return {
          ...todo,
          completed: !todo.completed
        };
      }

      return todo;
    });

    setTodos(updatedTodos);
  };


  return (
    <div className="todo-container">

      <h1>Todo List</h1>

      <div className="input-section">

        <input
          type="text"
          placeholder="Enter a task"
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />

        <button onClick={addTodo}>
          Add
        </button>

      </div>


      <div className="todo-list">

        {todos.map((todo) => (

          <div className="todo-item" key={todo.id}>

            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />

            <span
              className={todo.completed ? "completed" : ""}
            >
              {todo.text}
            </span>

            <button
              onClick={() => deleteTodo(todo.id)}
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;