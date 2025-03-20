import React, { useState } from "react";
import SignInUi from "./SigninUi";
import * as Yup from "yup";
import { SignupDTO } from "../../../generated/models/SignupDTO";
import { AuthenticationService } from "../../../generated/services/AuthenticationService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import SignUpUi from "./SignupUi";

enum PROVIDER {
  GOOGLE = "google",
  EMAIL = "email",
}

type SignUpDTO = {
  email: string;
  name: string;
  password: string;
  confirmPassword: string;
  provider?: PROVIDER;
  termAndCondition: boolean;
};

const SignIn = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email address")
      .required("Sorry, this email can't be registered"),
    name: Yup.string().required("Name are required"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("Sorry, this password is incorrect"),
    provider: Yup.mixed<PROVIDER>().oneOf(Object.values(PROVIDER)).optional(),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), undefined], "Passwords must match")
      .required("Confirm password is required"),
    termAndCondition: Yup.bool()
      .oneOf([true], "Term and Condition must be checked to proceed")
      .required("Term and Condition Must be checked to proceed"),
  });

  const initialValues: SignUpDTO = {
    email: "",
    name: "",
    password: "",
    confirmPassword: "",
    provider: PROVIDER.EMAIL,
    termAndCondition: false,
  };

  const handleSubmit = async (values: SignUpDTO, { setSubmitting }: any) => {
    console.log(values);
    setLoading(true);
    setSubmitting(true);
    try {
      const response = await AuthenticationService.authControllerSignup(values);
      console.log("response", response);
      if (response.status === 201) {
        // toast.success("Signup successful!");
        navigate(`/userprofile/${response.data.data.loginId}`);
      }
    } catch (error) {
      toast.error("Signup Failed!");
    } finally {
      setLoading(false);
      setSubmitting(false);
    }
  };

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: handleSubmit,
  });
  console.log("formik", formik.values);
  return <SignUpUi formik={formik} loading={loading} />;
};

export default SignIn;
