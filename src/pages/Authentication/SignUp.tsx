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
  password: string;
  confirmPassword: string;
  provider?: PROVIDER;
};

const SignIn = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email address")
      .required("Sorry, this email can't be registered"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("Sorry, this password is incorrect"),
    provider: Yup.mixed<PROVIDER>().oneOf(Object.values(PROVIDER)).optional(),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), undefined], "Passwords must match")
      .required("Confirm password is required"),
  });

  const initialValues: SignUpDTO = {
    email: "",
    password: "",
    confirmPassword: "",
    provider: PROVIDER.EMAIL,
  };

  const handleSubmit = async (values: SignUpDTO, { setSubmitting }: any) => {
    console.log(values);
    setLoading(true);
    setSubmitting(true);
    try {
      const response = values; // await AuthenticationService.authControllerLogin(values);

      if (response) {
        toast.success("Signup successful!");
        navigate("/login");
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

  return <SignUpUi formik={formik} />;
};

export default SignIn;
