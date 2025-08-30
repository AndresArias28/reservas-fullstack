import { BrowserRouter as Router, Routes, Route, Link, Outlet, Navigate } from "react-router-dom";
import './App.css'
import Home from './pages/Home';
import Vista from './pages/Vista';
import Login from './pages/Login';
import RegisterUser from "./pages/RegisterUser";
import Equipos from "./pages/Equipos";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import NavBarr from "./pages/NavBarr";

// Layout sin navbar (público)
function PublicLayout() {
  return <Outlet />;
}

// Layout con navbar + guard
function PrivateLayout() {
  const isAuth = !!localStorage.getItem("token"); // ajusta a tu lógica real
  if (!isAuth) return <Navigate to="/" replace />;
  return (
    <>
      <NavBarr />
      <Outlet />
    </>
  );
}

const App = () => (
  <Router>
    <ToastContainer position="top-right"
      autoClose={2500}
      newestOnTop
      closeOnClick
      pauseOnFocusLoss={false}
      theme="colored" />


    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Login />} />
        <Route path="/registro" element={<RegisterUser />} />
      </Route>

      <Route element={<PrivateLayout />}>
        <Route path="/inicio" element={<Home />} />
        <Route path="/reserva" element={<Vista />} />
        <Route path="/equipos" element={<Equipos />} />
      </Route>

    </Routes>
  </Router>
);

export default App