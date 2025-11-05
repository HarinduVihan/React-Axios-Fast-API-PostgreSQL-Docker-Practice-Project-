import View from "./pages/View";
import Add from "./pages/Add";
import { Routes, Route } from "react-router-dom";

import "./App.css";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<View />}></Route>
        <Route path="/add" element={<Add />}></Route>
      </Routes>
    </>
  );
}

export default App;
