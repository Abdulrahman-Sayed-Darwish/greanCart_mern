import { useAppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";
import { Link, NavLink, Outlet } from "react-router-dom";
import toast from "react-hot-toast";

const SellerLayout = () => {
  const { setIsSeller, axios, navigate } = useAppContext();

  const sidebarLinks = [
    { name: "Add Product", path: "/seller", icon: assets.add_icon },
    {
      name: "Product List",
      path: "/seller/product-list",
      icon: assets.product_list_icon,
    },
    { name: "Orders", path: "/seller/orders", icon: assets.order_icon },
  ];

  const logout = async () => {
    try {
      const { data } = await axios.post("/api/seller/logout");
      if (data.success) {
        setIsSeller(false);
        toast.success(data.message);
        navigate("/seller");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Navbar */}
      <div className="flex items-center justify-between px-4 md:px-8 border-b border-gray-200 py-3 bg-white sticky top-0 z-30 shadow-sm">
        <Link to="/seller">
          <img src={assets.logo} alt="logo" className="h-8 object-contain" />
        </Link>
        <div className="flex items-center gap-5 text-gray-700">
          <p className="font-medium text-sm md:text-base">Hi! Admin</p>
          <button
            onClick={logout}
            className="border border-gray-300 hover:bg-gray-100 rounded-full text-sm px-4 py-1.5 transition cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Sidebar + Content: لازم الـ wrapper ده */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="md:w-64 w-16 shrink-0 bg-white border-r border-gray-200 text-base pt-4 flex flex-col transition-all duration-300">
          {sidebarLinks.map((item) => (
            <NavLink
              to={item.path}
              key={item.name}
              end={item.path === "/seller"}
              className={({ isActive }) =>
                `flex items-center py-3.5 px-4 gap-3.5 transition-colors ${
                  isActive
                    ? "border-r-4 md:border-r-[6px] bg-primary/10 border-primary text-primary font-medium"
                    : "hover:bg-gray-100/80 border-transparent text-gray-600"
                }`
              }
            >
              <img src={item.icon} alt="" className="w-5 h-5 shrink-0" />
              <p className="md:block hidden text-sm">{item.name}</p>
            </NavLink>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 p-6 md:p-10 max-w-5xl">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default SellerLayout;
