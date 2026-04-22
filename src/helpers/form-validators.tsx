import { object, string, ref } from "yup";

export const signupFormSchema = object({
  firstname: string().required("First name is required"),
  lastname: string().required("Last name is required"),
  email: string().required("Email is required").email("Invalid email address"),
  password: string()
    .required("Password is required")
    .matches(/.{8,}/, "Password must be at least 8 characters long")
    .matches(/[0-9]/, "Password must contain a number")
    .matches(/[a-z]/, "Password must contain a lowercase letter")
    .matches(/[A-Z]/, "Password must contain an uppercase letter")
    .matches(/[!@#\$%\^&\*]/, "Password must contain a special character"),
  confirmPassword: string().oneOf(
    [ref("password")],
    "Passwords does not match",
  ),
});

export const signinFormSchema = object({
  email: string().required("Email is required").email("Invalid email address"),
  password: string().required("Password is required"),
});
