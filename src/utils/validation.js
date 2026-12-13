import * as Yup from "yup";

const email = Yup.string().email("Enter a valid email").required("Work email is required");

export const loginSchema = Yup.object({
  email,
  password: Yup.string().required("Password is required"),
});

export const registerSchema = Yup.object({
  fullName: Yup.string().min(2, "Too short").required("Full name is required"),
  email,
  organizationName: Yup.string().required("Organization name is required"),
  workspaceSlug: Yup.string()
    .matches(/^[a-z0-9-]+$/, "Use lowercase letters, numbers and hyphens only")
    .required("Workspace slug is required"),
  password: Yup.string().min(8, "Minimum 8 characters").required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords do not match")
    .required("Confirm your password"),
  acceptTerms: Yup.boolean().oneOf([true], "You must accept the terms"),
});