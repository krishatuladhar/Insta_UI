import { z } from "zod";

export const registerSchema = z.object({
  fullname: z.string().min(2),
  username: z.string().min(2),
  phone: z.string().min(10),
  password: z
    .string()
    .min(6, "Password must be atleast 6 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,32}$/,
      "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character."
    ),
});

export const loginSchema = z.object({
  phone: z.string().min(10),
  password: z.string().min(1, "Password is required"),
});

export const ResetPasswordSchema = z.object({
  email: z.string().email().min(1, "Email is required"),
});
