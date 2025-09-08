import React, { useState } from "react";

const TodoListPage = () => {
  const [todos, setTodos] = useState([]);
  const [inputVal, setInputVal] = useState("");

  const addTodoHandler = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: inputVal,
      isCompleted: false,
    };

    setTodos((prev) => [...prev, newTodo]);
    setInputVal("");
  };

  const deleteTodoHandler = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleCompleted = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 text-black">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-2xl font-semibold text-center mb-6">Todo List</h1>

        {/* Input Form */}
        <form onSubmit={addTodoHandler} className="flex gap-2 mb-4">
          <input
            className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            type="text"
            placeholder="Enter a task..."
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
          />
          <button
            type="submit"
            className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition"
          >
            Add
          </button>
        </form>

        {/* Todo List */}
        <div className="space-y-3">
          {todos.length === 0 && (
            <p className="text-gray-400 text-center">No tasks yet ✨</p>
          )}
          {todos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={todo.isCompleted}
                  className="h-4 w-4 text-amber-500"
                  onChange={() => toggleCompleted(todo.id)}
                />
                <span
                  className={`${
                    todo.isCompleted ? "line-through text-gray-400" : ""
                  }`}
                >
                  {todo.text}
                </span>
              </div>
              <button
                onClick={() => deleteTodoHandler(todo.id)}
                className="text-red-500 hover:text-red-700 transition"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TodoListPage;
