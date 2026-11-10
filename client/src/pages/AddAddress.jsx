import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import { useAddAddress } from "../hooks/useAddresses";
import { addressSchema, addressDefaultValues } from "../schemas/addressSchema";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

// Reusable Input Field
const InputField = ({ type = "text", placeholder, name, register, errors }) => (
  <div className="w-full">
    <input
      type={type}
      placeholder={placeholder}
      {...register(name)}
      className={`w-full border rounded-lg px-4 py-3 outline-none transition text-sm ${
        errors[name]
          ? "border-red-500 focus:border-red-500"
          : "border-gray-300 focus:border-primary"
      }`}
    />
    {errors[name] && (
      <p className="text-red-500 text-xs mt-1">{errors[name].message}</p>
    )}
  </div>
);

const AddAddress = () => {
  const { navigate } = useAppContext();
  const { mutate: addAddress, isPending } = useAddAddress();
  useDocumentTitle("Add Address");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(addressSchema),
    defaultValues: addressDefaultValues,
  });

  const onSubmit = (data) => {
    addAddress(data, { onSuccess: () => navigate("/cart") });
  };

  const fieldProps = { register, errors };

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-2xl md:text-3xl font-medium text-gray-800 mb-8">
        Add Shipping <span className="text-primary font-semibold">Address</span>
      </h1>

      <div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-12">
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="w-full lg:max-w-xl space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              placeholder="First name"
              name="firstName"
              {...fieldProps}
            />
            <InputField
              placeholder="Last name"
              name="lastName"
              {...fieldProps}
            />
          </div>

          <InputField
            type="email"
            placeholder="Email address"
            name="email"
            {...fieldProps}
          />
          <InputField
            placeholder="Street address"
            name="street"
            {...fieldProps}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField placeholder="City" name="city" {...fieldProps} />
            <InputField
              placeholder="State / Province"
              name="state"
              {...fieldProps}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField placeholder="Zip code" name="zipcode" {...fieldProps} />
            <InputField placeholder="Country" name="country" {...fieldProps} />
          </div>

          <InputField
            type="tel"
            placeholder="Phone number"
            name="phone"
            {...fieldProps}
          />

          <button
            type="submit"
            disabled={isPending}
            className="w-full py-3.5 mt-4 bg-primary text-white font-medium rounded-lg hover:bg-primary-dull transition cursor-pointer shadow-md disabled:opacity-60"
          >
            {isPending ? "Saving..." : "Save address"}
          </button>
        </form>

        <div className="w-full lg:max-w-md flex justify-center">
          <img
            src={assets.add_address_iamge}
            alt="Add Address"
            className="w-full max-w-sm object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default AddAddress;
