import { Routes, Route } from "react-router-dom";

import "./App.css";
import EditDelete from "./pages/EditDelete";
import View from "./pages/View";
import Add from "./pages/Add";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<View />}></Route>
        <Route path="/add" element={<Add />}></Route>
        <Route path="/edit" element={<EditDelete />}></Route>
      </Routes>
    </>
  );
}

export default App;
