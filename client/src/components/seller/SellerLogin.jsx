import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppContext } from "../../context/AppContext";
import { useSellerLogin } from "../../hooks/useAuth";
import {
  sellerLoginSchema,
  sellerLoginDefaultValues,
} from "../../schemas/authSchema";

const inputClass = (error) =>
  `w-full border rounded-lg px-4 py-3 outline-none transition text-sm ${
    error ? "border-red-500" : "border-gray-300 focus:border-primary"
  }`;

const FieldError = ({ error }) =>
  error ? <p className="text-red-500 text-xs">{error.message}</p> : null;

const SellerLogin = () => {
  const { isSeller, navigate, isSellerLoading } = useAppContext();
  const { mutate: sellerLogin, isPending } = useSellerLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(sellerLoginSchema),
    defaultValues: sellerLoginDefaultValues,
  });

  useEffect(() => {
    if (isSeller) {
      navigate("/seller");
    }
  }, [isSeller, navigate]);

  const onSubmit = (data) => {
    sellerLogin(data, { onSuccess: () => navigate("/seller") });
  };

  if (isSellerLoading) return <p>Loading...</p>;
  if (isSeller) return null;

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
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
            <label
              htmlFor="seller-email"
              className="text-xs font-semibold text-gray-600 uppercase tracking-wider"
            >
              Email Address
            </label>
            <input
              id="seller-email"
              type="email"
              placeholder="Enter your email"
              className={inputClass(errors.email)}
              {...register("email")}
            />
            <FieldError error={errors.email} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="seller-password"
              className="text-xs font-semibold text-gray-600 uppercase tracking-wider"
            >
              Password
            </label>
            <input
              id="seller-password"
              type="password"
              placeholder="Enter your password"
              className={inputClass(errors.password)}
              {...register("password")}
            />
            <FieldError error={errors.password} />
          </div>
        </div>

        {/* Submit Button */}
        <button
          disabled={isPending}
          type="submit"
          className="w-full py-3.5 bg-primary hover:bg-primary-dull text-white font-medium rounded-lg transition cursor-pointer shadow-md mt-2 disabled:opacity-60"
        >
          {isPending ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default SellerLogin;
