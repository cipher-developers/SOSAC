import { useFormik } from "formik";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { LoginDTO } from "../../../generated/models/LoginDTO";
import { AuthenticationService } from "../../../generated/services/AuthenticationService";
import { GlobalContext } from "../../Context/Context";
import {
  loginInitialValues,
  loginValidationSchema,
} from "../../yup/auth-validations";
import SignInUi from "./SigninUi";
import VerifyOtp from "./VerifyOtp";

const SignIn = () => {
  const { loginUser } = useContext(GlobalContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);

  const [tfaState, setTFAState] = useState<boolean>(false);
  const [tfaToken, setTFAToken] = useState<string>("");

  const [otp, setOtp] = useState<string[]>(["", "", "", ""]);

  const handleSubmit = async (values: LoginDTO, { setSubmitting }: any) => {
    setLoading(true);
    setSubmitting(true);
    try {
      const newOtp = [...otp];
      const response = await AuthenticationService.authControllerLogin({
        ...values,
        token: tfaToken,
        verifiyotp: newOtp.join(""),
      });
      if (response.status === 200) {
        toast.success(response.message || "Login successful!");
        if ("data" in response) {
          loginUser(response?.data);
        }
        navigate("/dashboard");
      } else if (response.status === 422) {
        setTFAState(true);
        if ("data" in response) {
          setTFAToken(response.data.token);
        }
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      toast.error(`Login Failed! : ${errorMessage}`);
    } finally {
      setLoading(false);
      setSubmitting(false);
    }
  };

  const formik = useFormik({
    initialValues: loginInitialValues,
    validationSchema: loginValidationSchema,
    onSubmit: handleSubmit,
  });

  return (
    <>
      {tfaState && <VerifyOtp setOtp={setOtp} otp={otp} formik={formik} />}
      <SignInUi formik={formik} loading={loading} />;
    </>
  );
};

export default SignIn;
