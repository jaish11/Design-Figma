import "./App.css";
import Navbar from "./components/navbar/Navbar";
import Fotter from "./components/fotter/Fotter";
import Home from "./components/home/Home";
import { Route, Routes } from "react-router-dom";
import Stepper from "./components/stepper/Stepper";
function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/step" element={<Stepper />} />
      </Routes>
      <Fotter />
    </div>
  );
}

export default App;
