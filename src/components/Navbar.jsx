import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white fixed w-full top-0 shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="font-bold text-xl">CryptoTracker</h1>
        <div className="flex space-x-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-green-400 font-semibold" : "hover:text-green-400"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/analysis"
            className={({ isActive }) =>
              isActive ? "text-green-400 font-semibold" : "hover:text-green-400"
            }
          >
            Analysis
          </NavLink>
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              isActive ? "text-green-400 font-semibold" : "hover:text-green-400"
            }
          >
            Settings
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export { Navbar };
export default Navbar;