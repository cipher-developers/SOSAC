import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Button from "../../components/Button";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthenticationService } from "../../../generated/services/AuthenticationService";
import { ForgetPasswordDTO } from "../../../generated/models/ForgetPasswordDTO";
import { toast } from "react-toastify";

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-sm">
        <div className="flex flex-col items-center justify-center">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-blue-100">
            <div className="relative h-16 w-16">
              {/* <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-bWev5t9SVgvujEOqWCMk7mfHL5NOvL.png"
              alt="Security icon"
              fill
              className="object-contain"
            /> */}
            </div>
          </div>

          <h1 className="mb-2 text-center text-2xl font-bold text-blue-500">
            Forgot Password?
          </h1>
          <p className="mb-6 text-center text-sm text-gray-600">
            Enter your email, and we will send you a link to reset your
            password.
          </p>
        </div>

        {isSuccess ? (
          <div className="rounded-md bg-green-50 p-4 text-center">
            <p className="text-sm text-green-800">
              Password reset link sent! Please check your email.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label
                htmlFor="email"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="Your email address"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mt-6 flex gap-4">
              <Link
                to="/"
                className="flex-1 rounded-md border border-gray-300 px-4 py-2 text-center text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
              >
                Back
              </Link>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 rounded-md bg-blue-500 px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-blue-600 disabled:opacity-70"
              >
                {isSubmitting ? "Sending..." : "Send Email"}
              </button>
            </div>
          </form>
        )}

        <div className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            to="/"
            className="font-medium text-blue-500 hover:text-blue-600"
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
