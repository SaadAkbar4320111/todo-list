// App.js
import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState(""); // current input
  const [todos, setTodos] = useState([]); // list of tasks

  // Add new task
  const addTask = () => {
    if (task.trim() !== "") {
      setTodos([...todos, task]);
      setTask(""); // clear input
    }
  };

  // Delete a task
  const deleteTask = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };
  //Clear All 
  const clearAll = () => {
    setTodos([])
  }

  return (
    <div className="todo-container">
      <h1>📝 To-Do List 📝</h1>

      {/* Input field */}
      <div className="input-container">
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task..."
      />

      {/* Add button */}
      <button onClick={addTask}>Add Task</button>
      </div>
      {/* Display tasks */}
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button className="delete-btn" onClick={() => deleteTask(index)}>
              ❌
            </button>
          </li>
        ))}
      </ul>
      <button className="clearAll-btn" onClick={clearAll}>Clear All</button>
    </div>
  );
}

export default App;
