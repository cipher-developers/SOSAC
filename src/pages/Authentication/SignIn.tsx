import React, { useState } from "react";
import SignInUi from "./SigninUi";
import * as Yup from "yup";
import { SignupDTO } from "../../../generated/models/SignupDTO";
import { AuthenticationService } from "../../../generated/services/AuthenticationService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { LoginDTO } from "../../../generated/models/LoginDTO";
const SignIn = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), undefined], "Passwords must match")
      .required("Confirm password is required"),
  });

  const initialValues: LoginDTO = {
    email: "",
    password: "",
    provider: LoginDTO.provider.EMAIL,
  };

  const handleSubmit = async (values: LoginDTO, { setSubmitting }: any) => {
    console.log(values);
    setLoading(true);
    setSubmitting(true);
    try {
      const response = await AuthenticationService.authControllerLogin(values);

      if (response) {
        toast.success("Registration successful!");
        navigate("/login");
      }
    } catch (error) {
      toast.error("Registration Failed!");
    } finally {
      setLoading(false);
      setSubmitting(false);
    }
  };

  const formik = useFormik({
    initialValues: initialValues,
    validationSchem: validationSchema,
    onSubmit: handleSubmit,
  });

  return <SignInUi />;
};

export default SignIn;
