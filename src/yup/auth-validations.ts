import * as Yup from "yup";
import { LoginDTO } from "../../generated/models/LoginDTO";
import { ForgetPasswordDTO } from "../../generated/models/ForgetPasswordDTO";
import { SignupDTO } from "../../generated/models/SignupDTO";
export const userProfileInitialValues = {
  address: "",
  name: "",
  phoneNumber: "",
  pointsOfContact: [{ name: "pointsOfContact1", phone: "" }], // Dynamic fields
  organizationName: "",
  organizationLogo: "",
  numberOfLocations: 0,
  websiteURL: "",
};

export const userProfileValidationSchema = Yup.object({
  address: Yup.string()
    .trim()
    .required("User address is required")
    .min(5, "Address must be at least 5 characters"),
  name: Yup.string().required("Name are required"),
  phoneNumber: Yup.string()
    .matches(/^\+?\d{10,15}$/, "Invalid phone number format")
    .required("Phone number is required"),

  pointsOfContact: Yup.array().of(
    Yup.object({
      name: Yup.string(),
      phone: Yup.string().matches(
        /^[0-9]{10,15}$/,
        "Invalid phone number format"
      ),
    })
  ),
  organizationName: Yup.string()
    .trim()
    .required("Organization name is required")
    .min(3, "Organization name must be at least 3 characters"),

  organizationLogo: Yup.string()
    // .url("Invalid URL format")
    .nullable()
    .required("Organization logo required"),

  numberOfLocations: Yup.number()
    .typeError("Must be a number")
    .integer("Must be an integer")
    .min(1, "At least one location is required")
    .required("Number of locations is required"),

  websiteURL: Yup.string()
    .url("Invalid URL format")
    .required("Website URL required"),
});

export const loginInitialValues: LoginDTO = {
  email: "",
  password: "",
  provider: LoginDTO.provider.EMAIL,
};
export const loginValidationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Sorry, this email can't be registered"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Sorry, this password is incorrect"),
  provider: Yup.mixed<LoginDTO.provider>()
    .oneOf(Object.values(LoginDTO.provider))
    .optional(),
  // confirmPassword: Yup.string()
  //   .oneOf([Yup.ref("password"), undefined], "Passwords must match")
  //   .required("Confirm password is required"),
});

export interface SignUpDTO extends SignupDTO {
  email: string;
  password: string;
  confirmPassword: string;
  provider?: LoginDTO.provider;
  termAndCondition: boolean;
}
export const signinValidationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Sorry, this email can't be registered"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Sorry, this password is incorrect"),
  provider: Yup.mixed<LoginDTO.provider>()
    .oneOf(Object.values(LoginDTO.provider))
    .optional(),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), undefined], "Passwords must match")
    .required("Confirm password is required"),
  termAndCondition: Yup.bool()
    .oneOf([true], "Term and Condition must be checked to proceed")
    .required("Term and Condition Must be checked to proceed"),
});

export const signinInitialValues: SignUpDTO = {
  email: "",
  password: "",
  confirmPassword: "",
  provider: LoginDTO.provider.EMAIL,
  termAndCondition: false,
};

export const forgetPasswordValidationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
});

export const forgetPasswordInitialValues: ForgetPasswordDTO = {
  email: "",
};

export interface FirebaseError {
  code: string; // Short error code (e.g., "auth/invalid-api-key")
  message: string; // Human-readable description
  name: string; // Always "FirebaseError"
  stack?: string; // Error stack trace (development only)
  customData?: {
    appName?: string;
    email?: string;
    phoneNumber?: string;
  };
}
