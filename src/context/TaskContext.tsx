import React, { useState } from "react";

type Todo = {
  id: number;
  task: string;
  completed: boolean;
};

type TaskContextType = {
  todos: Todo[];
  addTodo: () => void;
  editTodo: (todo: Todo) => void;
  saveEdit: (id: number) => void;
  cancelEdit: () => void;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
  newTask: string;
  setNewTask: React.Dispatch<React.SetStateAction<string>>;
  editingId: number | null;
  editingText: string;
  setEditingText: React.Dispatch<React.SetStateAction<string>>;
};

const TaskContext = React.createContext<TaskContextType | undefined>(undefined);


export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [todos, setTodos] = React.useState<Todo[]>([]);

  const [newTask, setNewTask] = useState<string>("");
  const [editingId, setEditingId] = useState<number | null>(null); //which todo is in “edit mode” (only one at a time).
  const [editingText, setEditingText] = useState<string>(""); //the draft text you’re typing for that todo.

  //the function does not return any value-> void
  const addTodo = (): void => {
    if (newTask.trim() !== "") {
      // a new object of type Todo is created with its properties
      //  when there is a value in the input
      const newTodo: Todo = {
        id: Date.now(),
        task: newTask,
        completed: false,
      };

      // when the newTask has a value from the input
      // we display it as an array with pervious values
      setTodos([...todos, newTodo]);
      setNewTask("");
    }
  };

  const editTodo = (todo: Todo) => {
    setEditingId(todo.id); // set the editingId to the current todo's id and enter edit mode line (76)
    setEditingText(todo.task); // pre-fill the input with the current task text
  };

  // :todo -> means to keep the original value of todo.
  function saveEdit(id: number) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, task: editingText } : todo
      )
    );
    setEditingId(null); // exit edit mode
    setEditingText("");
  }

  const cancelEdit = () => {
    setEditingId(null); // exit edit mode
    setEditingText("");
  };

  const toggleTodo = (id: number): void => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number): void => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  return (
    <TaskContext.Provider
      value={{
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
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};


export default TaskContext;