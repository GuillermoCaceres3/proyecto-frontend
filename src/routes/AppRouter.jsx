import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../pages/Login/Login";
import Home from "../pages/Home/Home";
import Register from "../pages/Register/Register";
import UserProfile from "../pages/User/UserProfile";
import CartShop from "../pages/CartShop/CartShop";
import Holiday from "../pages/Holiday/Holiday";
import Foro from "../pages/Forum/Forum";
import { GoogleOAuthProvider } from "@react-oauth/google"; 
import SubmitRecipe from "../pages/SubmitRecipe/SubmitRecipe";

export default function AppRouter() {
  return (
    <GoogleOAuthProvider clientId="456436810257-6t3nlnbqi1n1br8bcdpenknk0n9b9ubh.apps.googleusercontent.com">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/holiday" element={<Holiday />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/shop" element={<CartShop />}/>
          <Route path="/forum" element={<Foro />} />
          <Route path="/recipe-form" element={<SubmitRecipe />} />
        </Routes>
      </Router>
    </GoogleOAuthProvider>
  );
}
