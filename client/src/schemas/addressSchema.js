import { z } from "zod";

export const addressSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "First name must be at least 2 characters"),
  lastName: z.string().trim().min(2, "Last name must be at least 2 characters"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Invalid email address"),
  street: z.string().trim().min(5, "Street address is too short"),
  city: z.string().trim().min(2, "City is required"),
  state: z.string().trim().min(2, "State / Province is required"),
  zipcode: z
    .string()
    .trim()
    .min(1, "Zip code is required")
    .regex(/^\d{4,10}$/, "Zip code must be 4-10 digits"),
  country: z.string().trim().min(2, "Country is required"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .regex(/^\+?\d{8,15}$/, "Invalid phone number"),
});

export const addressDefaultValues = {
  firstName: "",
  lastName: "",
  email: "",
  street: "",
  city: "",
  state: "",
  zipcode: "",
  country: "",
  phone: "",
};
