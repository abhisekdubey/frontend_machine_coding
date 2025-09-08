import "./App.css";
import TabFormPage from "./features/TabForm/page";
import { Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <>
      <header>
        <nav>
          <ul>
            <li className="flex gap-x-5">
              <Link to={"/"}>Home</Link>
              <Link to={"/tab-form"}>Tab Form</Link>
            </li>
          </ul>
        </nav>
      </header>
      <Routes>
        <Route path="/tab-form" element={<TabFormPage />} />
      </Routes>
    </>
  );
}

export default App;
