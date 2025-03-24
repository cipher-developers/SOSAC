import { useFormik } from "formik";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { SignupDTO } from "../../../generated/models/SignupDTO";
import { AuthenticationService } from "../../../generated/services/AuthenticationService";
import { GlobalContext } from "../../Context/Context";
import {
  signinInitialValues,
  signinValidationSchema,
} from "../../yup/auth-validations";
import SignUpUi from "./SignupUi";

const SignIn = () => {
  const { loginUser } = useContext(GlobalContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (values: SignupDTO, { setSubmitting }: any) => {
    setLoading(true);
    setSubmitting(true);

    try {
      const response = await AuthenticationService.authControllerSignup(values);
      if (response.status === 201) {
        // toast.success("Signup successful!");
        loginUser(response);

        navigate(`/userprofile`);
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
  return <SignUpUi formik={formik} loading={loading} />;
};

export default SignIn;
