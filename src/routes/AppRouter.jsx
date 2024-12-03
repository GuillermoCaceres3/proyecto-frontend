import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../pages/Login/Login";
import Home from "../pages/Home/Home";
import Register from "../pages/Register/Register";
import UserProfile from "../pages/User/UserProfile";
import CartShop from "../pages/CartShop/CartShop";
import Cultura from "../pages/Cultura/Cultura";
import Holiday from "../pages/Holiday/Holiday";
import KitsPage from "../pages/Kits/KitsPage";
import TagsSearch from "../pages/TagsSearch/TagsSearch"
import Foro from "../pages/Forum/Forum";
import { GoogleOAuthProvider } from "@react-oauth/google"; 
import SubmitRecipe from "../pages/SubmitRecipe/SubmitRecipe";
import Recipe from "../pages/Recipe/Recipe";
import AutoSubscription from "../components/AutoSubscription/AutoSubscription";

export default function AppRouter() {
  return (
    <GoogleOAuthProvider clientId="456436810257-6t3nlnbqi1n1br8bcdpenknk0n9b9ubh.apps.googleusercontent.com">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/holiday" element={<Holiday />} />
          <Route path="/cultura" element={<Cultura />} />
          <Route path="/kits" element={<KitsPage />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/shop" element={<CartShop />}/>
          <Route path="/forum" element={<Foro />} />
          <Route path="/recipe-form" element={<SubmitRecipe />} />
          <Route path="/shop-cart" element={<CartShop />} />
          <Route path="/recipe" element={<Recipe />} />
          <Route path="/paypalPrueba" element={<AutoSubscription />} />
<<<<<<< HEAD
          <Route path="/search-recipe" element={<TagsSearch />} />
=======
          <Route path="/recetas/:tag" element={<TagsSearch />} />
>>>>>>> 5fae4568d0d86070eab8ee03b80310a653c0dd6a
        </Routes>
      </Router>
    </GoogleOAuthProvider>
  );
}
