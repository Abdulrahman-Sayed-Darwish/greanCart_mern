import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppContext } from "../context/AppContext";
import { useLogin, useRegister } from "../hooks/useAuth";
import {
  loginSchema,
  registerSchema,
  authDefaultValues,
} from "../schemas/authSchema";

const inputClass = (error) =>
  `border rounded w-full p-2.5 mt-1 text-sm outline-none transition ${
    error ? "border-red-500" : "border-gray-300 focus:border-primary"
  }`;

const FieldError = ({ error }) =>
  error ? <p className="text-red-500 text-xs mt-1">{error.message}</p> : null;

const Login = () => {
  const [state, setState] = useState("login");
  const isRegister = state === "register";

  const { setShowUserLogin, navigate } = useAppContext();
  const login = useLogin();
  const registerMutation = useRegister();
  const mutation = isRegister ? registerMutation : login;

  const {
    register,
    handleSubmit,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(isRegister ? registerSchema : loginSchema),
    defaultValues: authDefaultValues,
  });

  const switchState = (next) => {
    clearErrors();
    setState(next);
  };

  const onSubmit = (data) => {
    const payload = isRegister
      ? { name: data.name, email: data.email, password: data.password }
      : { email: data.email, password: data.password };

    mutation.mutate(payload, {
      onSuccess: () => {
        setShowUserLogin(false);
        navigate("/");
      },
    });
  };

  return (
    <div
      onClick={() => setShowUserLogin(false)}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs"
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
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
          {isRegister ? "Sign Up" : "Login"}
        </p>

        {isRegister && (
          <div className="w-full">
            <p className="text-sm font-medium">Name</p>
            <input
              placeholder="type here"
              type="text"
              className={inputClass(errors.name)}
              {...register("name")}
            />
            <FieldError error={errors.name} />
          </div>
        )}

        <div className="w-full">
          <p className="text-sm font-medium">Email</p>
          <input
            placeholder="type here"
            type="email"
            className={inputClass(errors.email)}
            {...register("email")}
          />
          <FieldError error={errors.email} />
        </div>

        <div className="w-full">
          <p className="text-sm font-medium">Password</p>
          <input
            placeholder="type here"
            type="password"
            className={inputClass(errors.password)}
            {...register("password")}
          />
          <FieldError error={errors.password} />
        </div>

        {isRegister ? (
          <p className="text-sm">
            Already have an account?{" "}
            <span
              onClick={() => switchState("login")}
              className="text-primary cursor-pointer font-medium hover:underline"
            >
              click here
            </span>
          </p>
        ) : (
          <p className="text-sm">
            Create an account?{" "}
            <span
              onClick={() => switchState("register")}
              className="text-primary cursor-pointer font-medium hover:underline"
            >
              click here
            </span>
          </p>
        )}

        <button
          type="submit"
          disabled={mutation.isPending}
          className="bg-primary hover:bg-primary-dull transition-all text-white w-full py-2.5 rounded-md cursor-pointer font-medium shadow-md disabled:opacity-60"
        >
          {mutation.isPending
            ? "Please wait..."
            : isRegister
              ? "Create Account"
              : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
