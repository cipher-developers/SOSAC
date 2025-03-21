import { useFormik } from "formik";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthenticationService } from "../../../generated/services/AuthenticationService";
import {
  signinInitialValues,
  signinValidationSchema,
  SignUpDTO,
} from "../../yup/auth-validations";
import SignUpUi from "./SignupUi";

const SignIn = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);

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
    initialValues: signinInitialValues,
    validationSchema: signinValidationSchema,
    onSubmit: handleSubmit,
  });
  console.log("formik", formik.values);
  return <SignUpUi formik={formik} loading={loading} />;
};

export default SignIn;
