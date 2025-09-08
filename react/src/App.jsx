import "./App.css";
import TabFormPage from "./features/TabForm/page";
import { Routes, Route, Link } from "react-router-dom";
import TodoListPage from "./features/TodoList/page";

function App() {
  return (
    <>
      <header className="mb-5">
        <nav className="p-2.5 border-b border-amber-500">
          <ul>
            <li className="flex gap-x-5">
              <Link to={"/"}>Home</Link>
              <Link to={"/tab-form"}>Tab Form</Link>
              <Link to={"/todo-list"}>Todo List</Link>
            </li>
          </ul>
        </nav>
      </header>
      <Routes>
        <Route path="/tab-form" element={<TabFormPage />} />
        <Route path="/todo-list" element={<TodoListPage />} />
      </Routes>
    </>
  );
}

export default App;
