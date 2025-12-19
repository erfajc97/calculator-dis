import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Calc from "./pages/calc";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Calc />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
