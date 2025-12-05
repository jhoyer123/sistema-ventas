import { useLogout } from "../../hooks/auth/useLogout";

const Sidebar = () => {
  const { mutate, isPending, isError } = useLogout();

  const handleLogout = () => {
    mutate();
  };

  return (
    <div className="bg-primary">
      <nav>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
          <li className="bg-red-500 cursor-pointer"> 
            <button onClick={handleLogout} className="bg-red-200 cursor-pointer">Cerrar Sesión</button>
          </li>
        </ul>
      </nav>

      {isPending && <p>Cerrando sesión...</p>}
      {isError && <p>Error al cerrar sesión</p>}
    </div>
  );
};

export default Sidebar;
{
  /* import { Link } from "react-router-dom";

<Link to="/dashboard/users">Usuarios</Link>
<Link to="/dashboard/products">Productos</Link> */
}
