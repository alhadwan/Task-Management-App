import React, { useContext } from "react";
import TaskContext from "../context/TaskContext";
import "bootstrap/dist/css/bootstrap.min.css";

const TodoList: React.FC = () => {
  const {
    todos,
    addTodo,
    editTodo,
    saveEdit,
    cancelEdit,
    toggleTodo,
    deleteTodo,
    newTask,
    setNewTask,
    editingId,
    editingText,
    setEditingText,
  } = useContext(TaskContext);

  return (
    <div className="todo-list">
      <div className="input-group">
        <input
          type="text"
          value={newTask}
          placeholder="Enter a task...."
          onChange={(e) => {
            setNewTask(e.target.value);
          }}
          className="form-control me-2"
        />
        <button onClick={addTodo} className="btn btn-primary">
          Add Todo
        </button>
      </div>
      <div>
        <ul className="mt-3 border border-dark rounded p-3 d-flex flex-column gap-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="list-unstyled mb-2 border border-dark rounded p-2 d-flex"
            >
              <input
                className="me-2"
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
              />
              {/* if the editId matches the todo.id, show the edit input, save and cancel buttons */}
              {editingId === todo.id ? (
                <>
                  <input
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    className="form-control me-2"
                  />
                  <button
                    onClick={() => saveEdit(todo.id)}
                    className="btn btn-success btn-sm me-1"
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="btn btn-secondary btn-sm me-2"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <span
                    className="flex-grow-1"
                    style={{
                      textDecoration: todo.completed ? "line-through" : "none",
                      marginRight: "8px",
                    }}
                  >
                    {todo.task}
                  </span>
                  <button
                    onClick={() => editTodo(todo)}
                    className="btn btn-warning btn-sm me-1"
                  >
                    ✏️
                  </button>
                </>
              )}
              <button
                onClick={() => deleteTodo(todo.id)}
                className="btn btn-danger btn-sm ms-2"
              >
                🗑️
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TodoList;
