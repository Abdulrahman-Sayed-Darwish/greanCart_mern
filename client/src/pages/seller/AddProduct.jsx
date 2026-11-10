import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { assets, categories } from "../../assets/assets";
import { useNavigate } from "react-router-dom";
import { useAddProduct } from "../../hooks/useProducts";
import {
  productSchema,
  productDefaultValues,
} from "../../schemas/productSchema";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

const inputClass = (error) =>
  `outline-none md:py-2.5 py-2 px-3 rounded border transition ${
    error ? "border-red-500" : "border-gray-500/40 focus:border-primary"
  }`;

const FieldError = ({ error }) =>
  error ? <p className="text-red-500 text-xs">{error.message}</p> : null;

const AddProduct = () => {
  const { mutate: addProduct, isPending } = useAddProduct();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: productDefaultValues,
  });

  const onSubmit = (data) => {
    const productData = {
      name: data.name,
      description: data.description.split("\n"),
      category: data.category,
      price: data.price,
      offerPrice: data.offerPrice,
    };
    useDocumentTitle("Add Product");

    const formData = new FormData();
    formData.append("productData", JSON.stringify(productData));
    data.images.forEach((file) => file && formData.append("images", file));

    addProduct(formData, {
      onSuccess: () => {
        reset();
        navigate("/seller/product-list");
      },
    });
  };

  return (
    <div className="no-scrollbar! py-10 flex flex-col justify-between bg-white">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="md:p-10 p-4 space-y-5 max-w-lg"
      >
        {/* Product Images Upload */}
        <div>
          <p className="text-base font-medium">Product Image</p>
          <Controller
            name="images"
            control={control}
            render={({ field: { value, onChange } }) => (
              <div className="flex flex-wrap items-center gap-3 mt-2">
                {Array(4)
                  .fill("")
                  .map((_, index) => (
                    <label
                      key={index}
                      htmlFor={`image${index}`}
                      className="cursor-pointer"
                    >
                      <input
                        accept="image/*"
                        type="file"
                        id={`image${index}`}
                        onChange={(e) => {
                          const updated = [...value];
                          updated[index] = e.target.files[0];
                          onChange(updated);
                        }}
                        hidden
                      />
                      <img
                        className="max-w-24 h-24 object-cover border border-gray-300 rounded"
                        alt="uploadArea"
                        src={
                          value[index]
                            ? URL.createObjectURL(value[index])
                            : assets.upload_area
                        }
                        width={100}
                        height={100}
                      />
                    </label>
                  ))}
              </div>
            )}
          />
          <FieldError error={errors.images} />
        </div>

        {/* Product Name */}
        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium" htmlFor="product-name">
            Product Name
          </label>
          <input
            id="product-name"
            type="text"
            placeholder="Type here"
            className={inputClass(errors.name)}
            {...register("name")}
          />
          <FieldError error={errors.name} />
        </div>

        {/* Product Description */}
        <div className="flex flex-col gap-1 max-w-md">
          <label
            className="text-base font-medium"
            htmlFor="product-description"
          >
            Product Description
          </label>
          <textarea
            id="product-description"
            rows={4}
            placeholder="Type here"
            className={`${inputClass(errors.description)} resize-none`}
            {...register("description")}
          />
          <FieldError error={errors.description} />
        </div>

        {/* Category */}
        <div className="w-full flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium" htmlFor="category">
            Category
          </label>
          <select
            id="category"
            className={`${inputClass(errors.category)} bg-white cursor-pointer`}
            {...register("category")}
          >
            <option value="">Select Category</option>
            {categories.map((c, index) => (
              <option key={index} value={c.path}>
                {c.path}
              </option>
            ))}
          </select>
          <FieldError error={errors.category} />
        </div>

        {/* Prices */}
        <div className="flex items-start gap-5 flex-wrap max-w-md">
          <div className="flex-1 flex flex-col gap-1">
            <label className="text-base font-medium" htmlFor="product-price">
              Product Price
            </label>
            <input
              id="product-price"
              type="number"
              placeholder="0"
              className={inputClass(errors.price)}
              {...register("price")}
            />
            <FieldError error={errors.price} />
          </div>
          <div className="flex-1 flex flex-col gap-1">
            <label className="text-base font-medium" htmlFor="offer-price">
              Offer Price
            </label>
            <input
              id="offer-price"
              type="number"
              placeholder="0"
              className={inputClass(errors.offerPrice)}
              {...register("offerPrice")}
            />
            <FieldError error={errors.offerPrice} />
          </div>
        </div>

        <button
          disabled={isPending}
          type="submit"
          className="px-8 py-2.5 bg-primary hover:bg-primary-dull text-white font-medium rounded transition cursor-pointer shadow-md disabled:opacity-60"
        >
          {isPending ? "Adding..." : "Add"}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
