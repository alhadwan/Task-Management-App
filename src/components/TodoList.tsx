import React, { useContext } from "react";
import TaskContext from "../context/TaskContext";
import "bootstrap/dist/css/bootstrap.min.css";

// type Todo = {
//   id: number;
//   task: string;
//   completed: boolean;
// };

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


  // const [todos, setTodos] = useState<Todo[]>([
  //   // { id: 1, task: "buy milk", completed: false },
  //   // { id: 2, task: "buy eggs", completed: false },
  //   // { id: 3, task: "Finish Homework", completed: false },
  //   // { id: 4, task: "Finish Homework", completed: false },
  // ]);
  // const [newTask, setNewTask] = useState<string>("");
  // const [editingId, setEditingId] = useState<number | null>(null); //which todo is in “edit mode” (only one at a time).
  // const [editingText, setEditingText] = useState<string>(""); //the draft text you’re typing for that todo.

  // //the function does not return any value-> void
  // const addTodo = (): void => {
  //   if (newTask.trim() !== "") {
  //     // a new object of type Todo is created with its properties
  //     //  when there is a value in the input
  //     const newTodo: Todo = {
  //       id: Date.now(),
  //       task: newTask,
  //       completed: false,
  //     };

  //     // when the newTask has a value from the input
  //     // we display it as an array with pervious values
  //     setTodos([...todos, newTodo]);
  //     setNewTask("");
  //   }
  // };

  // function editTodo(todo: Todo) {
  //   setEditingId(todo.id); // set the editingId to the current todo's id and enter edit mode line (76)
  //   setEditingText(todo.task); // pre-fill the input with the current task text
  // }
  // // :todo -> means to keep the original value of todo.
  // function saveEdit(id: number) {
  //   setTodos((prevTodos) =>
  //     prevTodos.map((todo) =>
  //       todo.id === id ? { ...todo, task: editingText } : todo
  //     )
  //   );
  //   setEditingId(null); // exit edit mode
  //   setEditingText("");
  // }

  // function cancelEdit() {
  //   setEditingId(null); // exit edit mode
  //   setEditingText("");
  // }

  // const toggleTodo = (id: number): void => {
  //   setTodos((prevTodos) =>
  //     prevTodos.map((todo) =>
  //       todo.id === id ? { ...todo, completed: !todo.completed } : todo
  //     )
  //   );
  // };

  // const deleteTodo = (id: number): void => {
  //   setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  // };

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
