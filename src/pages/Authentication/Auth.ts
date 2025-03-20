import * as Yup from "yup";
export const initialValues = {
    address: "",
    phoneNumber: "",
    pointsOfContact: [{ name: "pointsOfContact1", phone: "" }], // Dynamic fields
    organizationName: "",
    organizationLogo: "",
    numberOfLocations: "",
    websiteURL: "",
};

export const validationSchema = Yup.object({
    address: Yup.string()
        .trim()
        .required("User address is required")
        .min(5, "Address must be at least 5 characters"),

    phoneNumber: Yup.string()
        .matches(/^\+?\d{10,15}$/, "Invalid phone number format")
        .required("Phone number is required"),

    pointsOfContact: Yup.array().of(
        Yup.object({
            name: Yup.string(),
            phone: Yup.string().matches(/^[0-9]{10,15}$/, "Invalid phone number format"),
        })),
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

    websiteURL: Yup.string().url("Invalid URL format").required("Website URL required"),
});