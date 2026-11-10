import { z } from "zod";

export const productSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Product name must be at least 2 characters"),
    description: z
      .string()
      .trim()
      .min(10, "Description must be at least 10 characters"),
    category: z.string().min(1, "Please select a category"),
    price: z.coerce
      .number({ invalid_type_error: "Price is required" })
      .positive("Price must be greater than 0"),
    offerPrice: z.coerce
      .number({ invalid_type_error: "Offer price is required" })
      .positive("Offer price must be greater than 0"),
    images: z
      .array(z.instanceof(File).optional())
      .refine(
        (files) => files.some(Boolean),
        "Please select at least one image",
      ),
  })
  .refine((data) => data.offerPrice <= data.price, {
    message: "Offer price can't be higher than the price",
    path: ["offerPrice"],
  });

export const productDefaultValues = {
  name: "",
  description: "",
  category: "",
  price: "",
  offerPrice: "",
  images: [],
};
