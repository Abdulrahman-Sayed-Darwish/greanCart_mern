import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const Login = () => {
  const [state, setState] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { setShowUserLogin, axios, navigate, fetchUser } = useAppContext();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const url =
        state === "register" ? "/api/user/register" : "/api/user/login";
      const body =
        state === "register" ? { name, email, password } : { email, password };

      const { data } = await axios.post(url, body);

      if (data.success) {
        toast.success(data.message);

        await fetchUser();

        // setCartItems(data.user.cartItems || {});
        setShowUserLogin(false);
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={() => setShowUserLogin(false)}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs"
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={onSubmitHandler}
        className="flex flex-col gap-4 items-start p-8 py-12 w-80 sm:w-88 text-gray-500 rounded-xl shadow-2xl border border-gray-200 bg-white relative animate-fade-in"
      >
        <button
          type="button"
          onClick={() => setShowUserLogin(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-650 cursor-pointer"
        >
          ✕
        </button>

        <p className="text-2xl font-medium m-auto">
          <span className="text-primary">User</span>{" "}
          {state === "login" ? "Login" : "Sign Up"}
        </p>

        {state === "register" && (
          <div className="w-full">
            <p className="text-sm font-medium">Name</p>
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              placeholder="type here"
              className="border border-gray-300 rounded w-full p-2.5 mt-1 outline-primary text-sm"
              type="text"
              required
            />
          </div>
        )}

        <div className="w-full">
          <p className="text-sm font-medium">Email</p>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            placeholder="type here"
            className="border border-gray-300 rounded w-full p-2.5 mt-1 outline-primary text-sm"
            type="email"
            required
          />
        </div>

        <div className="w-full">
          <p className="text-sm font-medium">Password</p>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            placeholder="type here"
            className="border border-gray-300 rounded w-full p-2.5 mt-1 outline-primary text-sm"
            type="password"
            required
          />
        </div>

        {state === "register" ? (
          <p className="text-sm">
            Already have an account?{" "}
            <span
              onClick={() => setState("login")}
              className="text-primary cursor-pointer font-medium hover:underline"
            >
              click here
            </span>
          </p>
        ) : (
          <p className="text-sm">
            Create an account?{" "}
            <span
              onClick={() => setState("register")}
              className="text-primary cursor-pointer font-medium hover:underline"
            >
              click here
            </span>
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-primary hover:bg-primary-dull transition-all text-white w-full py-2.5 rounded-md cursor-pointer font-medium shadow-md"
        >
          {loading
            ? "Please wait..."
            : state === "register"
              ? "Create Account"
              : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
