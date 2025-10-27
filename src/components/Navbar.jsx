import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";

const Navbar = () => {
  const { user, logout, loading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const navClasses = `sticky top-0 z-50 px-4 sm:px-6 py-3 sm:py-4 shadow-md backdrop-blur-md transition-all duration-300 ${
    isHomePage
      ? "bg-white/70 dark:bg-gray-900/70 border-b border-gray-200/20 text-gray-800"
      : "bg-green-600 text-white"
  }`;

  const baseLink =
    "block text-sm sm:text-base px-3 py-1 rounded transition-all duration-200 ease-in-out transform hover:scale-[1.05]";

  const activeLink = (isActive) =>
    isActive
      ? "relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-green-500"
      : isHomePage
      ? "text-gray-700 hover:bg-green-100 hover:text-green-700"
      : "text-white hover:bg-green-700";

  if (loading) {
    return (
      <nav className={navClasses}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img
              src="/dine-fit-logo.svg"
              alt="DineFit"
              className="h-10 w-10 sm:h-12 sm:w-12"
            />
            <span className="text-lg sm:text-xl font-semibold">DineFit</span>
          </div>
          <div className="text-sm">Loading...</div>
        </div>
      </nav>
    );
  }

  return (
    <nav className={navClasses}>
      <div className="flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center space-x-2 hover:scale-[1.03] transition-transform">
          <img
            src="/dine-fit-logo.svg"
            alt="DineFit"
            className="h-10 w-10 sm:h-12 sm:w-12"
          />
          <span className="text-lg sm:text-xl font-semibold tracking-wide">
            DineFit
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden sm:flex space-x-4 items-center">
          {user ? (
            <>
              <span
                className={`text-sm sm:text-base px-3 py-1 rounded ${
                  isHomePage
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "text-white"
                }`}
              >
                Welcome, {user.name || user.email}
              </span>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `${baseLink} ${activeLink(isActive)}`
                }
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/meal-planner"
                className={({ isActive }) =>
                  `${baseLink} ${activeLink(isActive)}`
                }
              >
                Meal Planner
              </NavLink>
              <button
                onClick={handleLogout}
                className={`${baseLink} ${
                  isHomePage
                    ? "text-red-600 hover:text-red-700"
                    : "text-white hover:bg-green-700"
                }`}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `${baseLink} ${activeLink(isActive)}`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `${baseLink} ${activeLink(isActive)}`
                }
              >
                About
              </NavLink>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `${baseLink} ${activeLink(isActive)}`
                }
              >
                Login
              </NavLink>
              {!isHomePage && (
                <NavLink
                  to="/signup"
                  className={({ isActive }) =>
                    `${baseLink} ${activeLink(isActive)}`
                  }
                >
                  Signup
                </NavLink>
              )}
            </>
          )}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-full hover:bg-green-100 dark:hover:bg-green-700 transition-colors"
          >
            {theme === "dark" ? "🌞" : "🌙"}
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="sm:hidden">
          <button
            onClick={() => setMenuOpen((s) => !s)}
            className="p-2"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <div
              className={`w-5 h-0.5 bg-current mb-1 transition-all ${
                menuOpen ? "rotate-45 translate-y-1.5" : ""
              }`}
            ></div>
            <div
              className={`w-5 h-0.5 bg-current mb-1 transition-all ${
                menuOpen ? "opacity-0" : ""
              }`}
            ></div>
            <div
              className={`w-5 h-0.5 bg-current transition-all ${
                menuOpen ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            ></div>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="sm:hidden mt-3 space-y-2 animate-slideDown"
        >
          {user ? (
            <>
              <div className="px-2 text-sm">
                Welcome, {user.name || user.email}
              </div>
              <NavLink
                to="/dashboard"
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `${baseLink} ${activeLink(isActive)}`
                }
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/meal-planner"
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `${baseLink} ${activeLink(isActive)}`
                }
              >
                Meal Planner
              </NavLink>
              <button
                onClick={handleLogout}
                className={`${baseLink} text-red-600 hover:text-red-700`}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/"
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `${baseLink} ${activeLink(isActive)}`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/login"
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `${baseLink} ${activeLink(isActive)}`
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `${baseLink} ${activeLink(isActive)}`
                }
              >
                Signup
              </NavLink>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
