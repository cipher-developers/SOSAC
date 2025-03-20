import React, { useContext, useState } from "react";
import SignInUi from "./SigninUi";
import * as Yup from "yup";
import { SignupDTO } from "../../../generated/models/SignupDTO";
import { AuthenticationService } from "../../../generated/services/AuthenticationService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { LoginDTO } from "../../../generated/models/LoginDTO";
import { GlobalContext } from "../../Context/Context";

// enum PROVIDER {
//   GOOGLE = "google",
//   EMAIL = "email",
// }

// type LoginDTO = {
//   email: string;
//   password: string;
//   provider?: PROVIDER;
// };

const SignIn = () => {
  const { loginUser } = useContext(GlobalContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  const validationSchema = Yup.object({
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

  const initialValues: LoginDTO = {
    email: "",
    password: "",
    provider: LoginDTO.provider.EMAIL,
  };

  const handleSubmit = async (values: LoginDTO, { setSubmitting }: any) => {
    console.log("values", values);
    setLoading(true);
    setSubmitting(true);
    try {
      const response = await AuthenticationService.authControllerLogin(values);
      console.log("response", response);
      if (response.status === 200) {
        toast.success(response.message || "Login successful!");
        loginUser(response?.data);
        navigate("/dashboard");
      }
    } catch (error) {
      toast.error("Login Failed!");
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

  return <SignInUi formik={formik} />;
};

export default SignIn;
