import { useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

// Input Field Reusable Component
const InputField = ({
  type = "text",
  placeholder,
  name,
  handleChange,
  address,
}) => (
  <input
    type={type}
    placeholder={placeholder}
    onChange={handleChange}
    name={name}
    value={address[name] || ""}
    required
    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-primary transition text-sm"
  />
);

const AddAddress = () => {
  const { navigate, axios, user } = useAppContext();

  // Address Form State
  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddress((prev) => ({ ...prev, [name]: value }));
  };

  // Submit Handler
  const [loading, setLoading] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const { data } = await axios.post("/api/address/add", { address });
      if (data.success) {
        toast.success(data.message);
        // await getAddresses();  todo
        navigate("/cart");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (!user) {
      navigate("/cart");
    }
  }, []);
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-2xl md:text-3xl font-medium text-gray-800 mb-8">
        Add Shipping <span className="text-primary font-semibold">Address</span>
      </h1>

      <div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-12">
        {/* Form Section */}
        <form
          onSubmit={onSubmitHandler}
          className="w-full lg:max-w-xl space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              placeholder="First name"
              name="firstName"
              handleChange={handleChange}
              address={address}
            />
            <InputField
              placeholder="Last name"
              name="lastName"
              handleChange={handleChange}
              address={address}
            />
          </div>

          <InputField
            type="email"
            placeholder="Email address"
            name="email"
            handleChange={handleChange}
            address={address}
          />

          <InputField
            placeholder="Street address"
            name="street"
            handleChange={handleChange}
            address={address}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              placeholder="City"
              name="city"
              handleChange={handleChange}
              address={address}
            />
            <InputField
              placeholder="State / Province"
              name="state"
              handleChange={handleChange}
              address={address}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              type="number"
              placeholder="Zip code"
              name="zipcode"
              handleChange={handleChange}
              address={address}
            />
            <InputField
              placeholder="Country"
              name="country"
              handleChange={handleChange}
              address={address}
            />
          </div>

          <InputField
            type="tel"
            placeholder="Phone number"
            name="phone"
            handleChange={handleChange}
            address={address}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 mt-4 bg-primary text-white font-medium rounded-lg hover:bg-primary-dull transition cursor-pointer shadow-md"
          >
            {loading ? "Saving..." : "Save address"}
          </button>
        </form>

        {/* Image Section */}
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
