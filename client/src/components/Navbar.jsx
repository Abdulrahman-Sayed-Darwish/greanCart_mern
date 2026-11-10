import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import { useLogout } from "../hooks/useAuth";

const Navbar = () => {
  const hadSession = localStorage.getItem("hasSession") === "1";
  const [open, setOpen] = useState(false);
  const { mutate: logout } = useLogout();
  const {
    user,
    userLoading,
    setShowUserLogin,
    navigate,
    setSearchQuery,
    searchQuery,
    getCartCount,
  } = useAppContext();

  useEffect(() => {
    if (searchQuery.length > 0) {
      navigate("/products");
    }
  }, [searchQuery, navigate]);

  const linkStyles = ({ isActive }) =>
    `transition-colors duration-200 ${
      isActive
        ? "text-primary font-semibold border-b-2 border-primary pb-0.5"
        : "text-gray-600 hover:text-primary"
    }`;

  return (
    <nav className="sticky top-0 z-40 flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white/95 backdrop-blur transition-all">
      <NavLink to="/">
        <img src={assets.logo} alt="Logo" />
      </NavLink>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-8">
        <NavLink to="/" className={linkStyles}>
          Home
        </NavLink>
        <NavLink to="/products" className={linkStyles}>
          All Product
        </NavLink>
        <NavLink to="/contact" className={linkStyles}>
          Contact
        </NavLink>

        <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
          <input
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
            type="text"
            placeholder="Search products"
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <img src={assets.search_icon} alt="search-icon" />
        </div>

        {/* Desktop Cart Icon */}
        <div
          className="relative cursor-pointer"
          onClick={() => navigate("/cart")}
        >
          <img
            src={assets.cart_icon}
            alt="cart-icon"
            className="w-[18px] h-[18px]"
          />
          <button className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[18px] h-[18px] rounded-full flex items-center justify-center">
            {user && hadSession && getCartCount}
          </button>
        </div>

        {/* Desktop Auth Button / Profile Dropdown */}
        {user ? (
          <div className="relative group cursor-pointer">
            <img
              src={assets.profile_icon}
              alt="Profile"
              className="w-9 h-9 rounded-full object-cover"
            />
            <div className="absolute right-0 top-10 hidden group-hover:block bg-white shadow-lg border border-gray-200 rounded-md py-2 w-36 z-50">
              <p
                onClick={() => navigate("/my-orders")}
                className="px-4 py-2 hover:bg-gray-100 text-sm text-gray-700 cursor-pointer"
              >
                My Orders
              </p>
              <p
                onClick={() => logout()}
                className="px-4 py-2 hover:bg-gray-100 text-sm text-red-600 cursor-pointer"
              >
                Logout
              </p>
            </div>
          </div>
        ) : userLoading && hadSession ? (
          <div className="w-9 h-9 rounded-full bg-gray-200 animate-pulse" />
        ) : (
          <button
            onClick={() => setShowUserLogin(true)}
            className="cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dull transition text-white rounded-full"
          >
            Login
          </button>
        )}
      </div>

      {/* Mobile Right Section (Cart & Menu Icon together) */}
      <div className="flex items-center gap-4 sm:hidden">
        <div
          className="relative cursor-pointer"
          onClick={() => navigate("/cart")}
        >
          <img
            src={assets.cart_icon}
            alt="cart-icon"
            className="w-[20px] h-[20px]"
          />
          <button className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[18px] h-[18px] rounded-full flex items-center justify-center">
            {getCartCount}
          </button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          className="cursor-pointer"
        >
          <img src={assets.menu_icon} alt="menu-icon" className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`${
          open ? "flex" : "hidden"
        } absolute top-16 left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden z-50`}
      >
        <NavLink
          to="/"
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            `block py-1 ${isActive ? "text-primary font-semibold" : "text-gray-600 hover:text-primary"}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/products"
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            `block py-1 ${isActive ? "text-primary font-semibold" : "text-gray-600 hover:text-primary"}`
          }
        >
          All Product
        </NavLink>
        {user && (
          <NavLink
            to="/my-orders"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `block py-1 ${isActive ? "text-primary font-semibold" : "text-gray-600 hover:text-primary"}`
            }
          >
            My Orders
          </NavLink>
        )}

        <NavLink
          to="/contact"
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            `block py-1 ${isActive ? "text-primary font-semibold" : "text-gray-600 hover:text-primary"}`
          }
        >
          Contact
        </NavLink>

        {user ? (
          <div className="flex flex-col items-start gap-2 w-full mt-2">
            <span className="text-sm font-medium text-gray-600">
              wellcome {user.name || "user"}
            </span>
            <button
              onClick={() => {
                setOpen(false);
                logout(undefined, { onSuccess: () => navigate("/") });
              }}
              className="cursor-pointer w-full px-6 py-2 bg-gray-200 hover:bg-gray-300 transition text-gray-700 rounded-full text-sm text-center"
            >
              Logout
            </button>
          </div>
        ) : userLoading && hadSession ? (
          <div className="w-full h-10 mt-2 rounded-full bg-gray-200 animate-pulse" />
        ) : (
          <button
            onClick={() => {
              setOpen(false);
              setShowUserLogin(true);
            }}
            className="cursor-pointer w-full px-6 py-2 mt-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm text-center"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
