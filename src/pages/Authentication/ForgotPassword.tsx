import { Formik, Form, Field, ErrorMessage, useFormik } from "formik";
import * as Yup from "yup";
import Button, { NewButton, TimeButton } from "../../components/Button";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthenticationService } from "../../../generated/services/AuthenticationService";
import { ForgetPasswordDTO } from "../../../generated/models/ForgetPasswordDTO";
import { toast } from "react-toastify";
import { images } from "../../images";
import Input from "../../components/Inputs";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState<boolean>(false);

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
  });

  const initialValues: ForgetPasswordDTO = {
    email: "",
  };

  // const handleSubmit = async (
  //   values: ForgetPasswordDTO,
  //   { setSubmitting }: any
  // ) => {
  //   setLoading(true);
  //   setSubmitting(true);

  //   try {
  //     const requestBody = {
  //       email: values.email,
  //     };

  //     await AuthenticationService.authControllerForgetPassword(
  //       "OTP",
  //       requestBody
  //     );

  //     toast.success("OTP Send Successfully!");
  //     navigate(`/verifyotp/${values.email}`);
  //   } catch (error) {
  //     toast.error("Failed!");
  //   } finally {
  //     setLoading(false);
  //     setSubmitting(false);
  //   }
  // };

  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const handleSubmit = async (e: ForgetPasswordDTO) => {
    // e.preventDefault();
    setLoading(true);
    setIsSubmitting(true);
    setCountdown(60); // Start the countdown from 60 seconds
    setIsSuccess(true);
    try {
      const response = await AuthenticationService.authControllerForgetPassword(
        "string",
        e
      );
      if (countdown > 0) {
        const timer = setInterval(() => {
          setCountdown((prev) => prev - 1);
        }, 1000);
        return () => clearInterval(timer); // Cleanup on unmount
      }
      console.log("response", response);

      if (response.status === 200) {
        toast.success(response?.data?.apiMessage || "Email sent to your email");
        navigate(`/sendconfirmemail`);
      }
    } catch (error) {
      console.log(error);
      toast.error(`Sending email failed due to : ${error}`);
    } finally {
      setLoading(false);
      setIsSubmitting(false);
    }
  };

  // Countdown logic
  useEffect(() => {
    if (countdown > 0) {
      const timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer); // Cleanup on unmount
    } else {
      // navigate(`/sendconfirmemail`);
    }
  }, [countdown]);

  const formik = useFormik<ForgetPasswordDTO>({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: (e: ForgetPasswordDTO) => {
      handleSubmit(e);
    },
  });

  return (
    <div className="flex h-screen items-center justify-center bg-gray-50 !p-10">
      <div className="relative w-[50%] h-[60%] rounded-lg flex items-center justify-center bg-white p-10 shadow-sm">
        <div className="flex flex-col items-center justify-center">
          <div className="absolute -top-20">
            <img
              src={isSuccess ? images.AuthImage2 : images.AuthImage3}
              alt="auth image"
              className="w-full h-full"
            />
          </div>
          <div className=" flex flex-col w-full h-full items-center justify-center ">
            <h1 className="mb-2 text-center text-2xl font-bold text-blue-500">
              Forgot Password ?
            </h1>
            <p className="mb-6 text-center text-sm text-gray-600">
              Enter your email, and we will send you a link to reset your
              password.
            </p>
          </div>

          <form className="w-full" onSubmit={formik.handleSubmit}>
            <div className="mb-4">
              <Input
                label="Email"
                id="email"
                type="email"
                placeholder="Your email address"
                className="w-[80%] rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                value={formik.values?.email}
                onChange={(e) =>
                  formik.setFieldValue(e.target.name, e.target.value)
                }
                name="email"
                error={formik.errors.email}
                touched={formik.touched.email}
              />
            </div>
            {loading ? (
              <TimeButton
                loading={true}
                // loadingText=""
                className="flex-1 rounded-md border-0 text-white  px-4 py-2 text-center text-sm font-medium  transition-colors "
              >
                0:{countdown && countdown} Second
              </TimeButton>
            ) : (
              <div className="mt-6 flex gap-4">
                <NewButton
                  outline={true}
                  onClick={() => navigate(-1)} // ⬅️ Go back one step
                  className="flex-1 rounded-md  px-4 py-2 text-center text-sm font-medium  transition-colors "
                >
                  Back
                </NewButton>
                <NewButton
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 rounded-md bg-blue-500 px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-blue-600 disabled:opacity-70"
                >
                  {isSubmitting ? "Sending..." : "Send Email"}
                </NewButton>
              </div>
            )}
          </form>
          {!isSuccess && (
            <div className="mt-6 text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                to="/"
                className="font-medium text-blue-500 hover:text-blue-600"
              >
                Sign in
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
