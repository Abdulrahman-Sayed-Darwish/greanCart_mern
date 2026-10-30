import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const SellerLogin = () => {
  const { isSeller, setIsSeller, navigate, axios, isSellerLoading } =
    useAppContext();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isSeller) {
      navigate("/seller");
    }
  }, [isSeller, navigate]);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const { data } = await axios.post("/api/seller/login", {
        email,
        password,
      });
      if (data.success) {
        setIsSeller(true);
        navigate("/seller");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  if (isSellerLoading) return <p>Loading...</p>;
  // if (!isSeller) return <Navigate to="/seller" replace />;
  return (
    !isSeller && (
      <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
        <form
          onSubmit={onSubmitHandler}
          className="bg-white border border-gray-200 rounded-2xl shadow-xl w-full max-w-md p-8 flex flex-col gap-6"
        >
          {/* Header */}
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
              Seller <span className="text-primary font-bold">Login</span>
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Access your dashboard to manage products and orders
            </p>
          </div>

          {/* Inputs Section */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-primary transition text-sm"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-primary transition text-sm"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            disabled={loading}
            type="submit"
            className="w-full py-3.5 bg-primary hover:bg-primary-dull text-white font-medium rounded-lg transition cursor-pointer shadow-md mt-2"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    )
  );
};

export default SellerLogin;
