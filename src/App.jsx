import { useState } from "react";
import { IoClose } from "react-icons/io5";
import "./App.css";

const App = () => {
  const [todo, setTodo] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleInputChange = (e) => {
    setTodo(e.target.value);
  };

  const handleAddTodo = () => {
    if (todo.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: todo,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTodo("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAddTodo();
    }
  };

  const handleToggleTodo = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="todo_wrapper">
      <div className="todo_card">
        <div className="todo_header">
          <h2 className="todo_title">Todo List</h2>
          <span className="todo_count">{tasks.length} tasks</span>
        </div>

        <div className="todo_form">
          <input
            type="text"
            className="todo_input"
            placeholder="What needs to be done?"
            value={todo}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
          />
          <button className="todo_add_btn" onClick={handleAddTodo}>
            Add
          </button>
        </div>

        <div className="todo_list">
          {tasks.map((task) => (
            <div key={task.id} className="todo_item" data-done={task.completed}>
              <div className="todo_item_left">
                <div
                  className="todo_check"
                  onClick={() => handleToggleTodo(task.id)}
                >
                  <span className="todo_check_mark">✓</span>
                </div>

                <span className="todo_text">{task.text}</span>
              </div>

              <button
                className="todo_delete_btn"
                onClick={() => handleDeleteTodo(task.id)}
              >
                <IoClose className="todo_delete_icon" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;