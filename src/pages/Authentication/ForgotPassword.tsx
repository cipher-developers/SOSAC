import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ForgetPasswordDTO } from "../../../generated/models/ForgetPasswordDTO";
import { AuthenticationService } from "../../../generated/services/AuthenticationService";
import { NewButton, TimeButton } from "../../components/Button";
import Input from "../../components/Inputs";
import { images } from "../../images";
import {
  forgetPasswordInitialValues,
  forgetPasswordValidationSchema,
} from "../../yup/auth-validations";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [loading, _setLoading] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [showNextUi, setshowNextUi] = useState(false);

  const handleSubmit = async (e: ForgetPasswordDTO) => {
    // setLoading(true);
    // setCountdown(60); // Start the countdown from 60 seconds
    setIsSubmitting(true);
    try {
      await AuthenticationService.authControllerForgetPassword("string", e);
      setshowNextUi(true);
      return;
      if (countdown > 0) {
        const timer = setInterval(() => {
          setCountdown((prev) => prev - 1);
        }, 1000);
        return () => clearInterval(timer); // Cleanup on unmount
      }

      // navigate(`/confirm-password`);
    } catch (error) {
      console.log(error);
      toast.error(`Sending email failed due to : ${error}`);
    } finally {
      // setLoading(false);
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
    initialValues: forgetPasswordInitialValues,
    validationSchema: forgetPasswordValidationSchema,
    onSubmit: (e: ForgetPasswordDTO) => {
      handleSubmit(e);
    },
  });

  if (showNextUi) {
    return (
      <ConfirmEmail
        reEnter={() => {
          setshowNextUi(false);
          formik.values.email = "";
        }}
      />
    );
  }
  return (
    <div className="flex h-screen items-center justify-center bg-gray-50 !p-10">
      <div className="relative w-[50%] h-[60%] rounded-lg flex items-center justify-center bg-white p-10 shadow-sm">
        <div className="flex flex-col items-center justify-center">
          <div className="absolute -top-20">
            <img
              src={false ? images.AuthImage2 : images.AuthImage3}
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
        </div>
      </div>
    </div>
  );
};

const ConfirmEmail = ({ reEnter }: { reEnter: any }) => {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-xl h-[50%] rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col my-10 items-center space-y-6 gap-5 text-center">
          <h1 className="text-2xl font-semibold text-gray-900">
            Please check your inbox
          </h1>

          <div className="relative ">
            <img
              src={images.AuthImage4}
              alt="auth image"
              className="w-full h-full"
            />
          </div>

          <p className="text-gray-700">
            We sent a confirmation link to your email. Please check your inbox.
          </p>

          <div className="w-full space-y-4 pt-2">
            <p className="text-sm text-gray-600">
              Can&apos;t find the email? Check your spam folder!
            </p>

            <div className="pt-2 text-sm">
              <span className="text-gray-600">
                Wrong email address? Please{" "}
              </span>
              <div
                onClick={() => reEnter()}
                className="text-blue-500 hover:underline cursor-pointer"
              >
                re-enter email address
              </div>
              <span className="text-gray-600">.</span>
            </div>
          </div>
          <NewButton
            outline={true}
            onClick={() => navigate(-1)} // ⬅️ Go back one step
            className="flex-1 rounded-md  px-4 py-2 text-center text-sm font-medium  transition-colors "
          >
            Back
          </NewButton>
        </div>
      </div>
    </div>
  );
};
export default ForgotPassword;
