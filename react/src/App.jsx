import "./App.css";
import TabFormPage from "./features/TabForm/page";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Routes>
        <Route path="/tab-form" element={<TabFormPage />} />
      </Routes>
    </>
  );
}

export default App;