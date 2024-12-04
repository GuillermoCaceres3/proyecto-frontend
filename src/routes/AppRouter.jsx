import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../pages/Login/Login";
import Home from "../pages/Home/Home";
import Register from "../pages/Register/Register";
import UserProfile from "../pages/User/UserProfile";
import CartShop from "../pages/CartShop/CartShop";
import Cultura from "../pages/Cultura/Cultura";
import Holiday from "../pages/Holiday/Holiday";
import Popular from "../pages/Popular/Popular"
import KitsPage from "../pages/Kits/KitsPage";
import TagsSearch from "../pages/TagsSearch/TagsSearch"
import Foro from "../pages/Forum/Forum";
import { GoogleOAuthProvider } from "@react-oauth/google"; 
import SubmitRecipe from "../pages/SubmitRecipe/SubmitRecipe";
//import Recipe from "../pages/Recipe/Recipe";
import AutoSubscription from "../components/AutoSubscription/AutoSubscription";
import ProtectedRoute from "./ProtectedRoute";
import { useContext } from "react";
import { AuthContext } from "./AuthContext";


export default function AppRouter() {


  const {token, isLoading} = useContext(AuthContext);
  if (isLoading) return <div>Loading...</div>;

  return (
<<<<<<< HEAD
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
          <Route path="/shop-cart" element={<CartShop />}/>
          <Route path="/forum" element={<Foro />} />
          <Route path="/recipe-form" element={<SubmitRecipe />} />
          <Route path="/paypalPrueba" element={<AutoSubscription />} />
          <Route path="/recetas/:tag" element={<TagsSearch />} />
          <Route path="/popular" element={<Popular />}/>
        </Routes>
      </Router>
    </GoogleOAuthProvider>
=======
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/holiday" element={<Holiday />} />
        <Route path="/cultura" element={<Cultura />} />
        <Route path="/kits" element={<KitsPage />} />
        <Route path="/forum" element={<Foro />} />
        <Route path="/recetas/:tag" element={<TagsSearch />} />
        <Route path="/popular" element={<Popular />} />
        <Route path="/search-recipe" element={<TagsSearch />} />

        <Route element={<ProtectedRoute canActive={!!token} redirectPath="/login" />}>
        <Route path="/profile" element={<UserProfile />} />
      </Route>
  
      <Route element={<ProtectedRoute canActive={!!token} redirectPath="/login" />}>
        <Route path="/shop" element={<CartShop/>} />
      </Route>

      <Route element={<ProtectedRoute canActive={!!token} redirectPath="/login" />}>
        <Route path="/recipe-form" element={<SubmitRecipe />} />
      </Route>
      
      <Route element={<ProtectedRoute canActive={!!token} redirectPath="/login" />}>
        <Route path="/paypal-prueba" element={<AutoSubscription />} />
      </Route>
      </Routes>
    </Router>
  </GoogleOAuthProvider>
>>>>>>> refs/remotes/origin/main
  );
}
