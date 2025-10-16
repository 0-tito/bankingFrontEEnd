import { z } from "zod";

export const createAccountSchema = z
  .object({
    userName: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .max(20, "Username cannot exceed 20 characters")
      .regex(/^[a-zA-Z0-9_]+$/, "Only letters, numbers, and underscores allowed"),

    email: z
      .string()
      .email("Please enter a valid Gmail address")
      .refine((val) => val.endsWith("@gmail.com"), {
        message: "Only Gmail addresses are allowed",
      }),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .regex(/[A-Z]/, "Must include at least one uppercase letter")
      .regex(/[a-z]/, "Must include at least one lowercase letter")
      .regex(/[0-9]/, "Must include at least one number")
      .regex(/[@$!%*?&#]/, "Must include at least one special character"),

    confirmPassword: z.string(),

    phoneNumber: z
      .string()
      .regex(/^\+?\d{10,15}$/, "Enter a valid phone number (10–15 digits)"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });
