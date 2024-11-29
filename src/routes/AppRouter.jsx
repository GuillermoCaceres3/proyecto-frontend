import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../pages/Login/Login";
import Home from "../pages/Home/Home";
import Register from "../pages/Register/Register";
import MySlider from "../components/SliderPrueba/MySlider";
import Holiday from "../pages/Holiday/Holiday";

export default function AppRouter() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/prueba" element={<MySlider />} />
        <Route path="/holiday" element={<Holiday />} />
      </Routes>
    </Router>
  );
}
