import { BrowserRouter, Routes, Route } from "react-router-dom";
//import de las paginas
import Login from "../pages/auth/Login";
import LayoutDashboard from "../layouts/LayoutDashboard";
import Home from "../pages/Home/Home";
import PrivateRoute from "./PrivateRoute";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        //rutas publicas
        <Route path="/" element={<Login />} />
        //rutas privadas
        {/* RUTAS DEL DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <LayoutDashboard />
            </PrivateRoute>
          }
        >
          <Route index element={<Home />} />
          <Route path="users" element={<Home />} />
          <Route path="products" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
