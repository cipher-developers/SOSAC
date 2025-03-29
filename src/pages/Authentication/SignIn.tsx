import { useFormik } from "formik";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { LoginDTO } from "../../../generated/models/LoginDTO";
import { AuthenticationService } from "../../../generated/services/AuthenticationService";
import { NewButton } from "../../components/Button";
import Input, { Checkbox } from "../../components/Inputs";
import { GlobalContext } from "../../Context/Context";
import { images } from "../../images";
import {
  AuthError,
  friendlyMessages,
  signInWithGoogle,
} from "../../utils/firebase";
import {
  loginInitialValues,
  loginValidationSchema,
} from "../../yup/auth-validations";
import VerifyOtp from "./VerifyOtp";
const SignIn = () => {
  const { loginUser } = useContext(GlobalContext);
  const [loading, setLoading] = useState<boolean>(false);

  const [tfaState, setTFAState] = useState<boolean>(false);

  const handleSubmit = async (values: LoginDTO, { setSubmitting }: any) => {
    setLoading(true);
    setSubmitting(true);
    try {
      const response = await AuthenticationService.authControllerLogin({
        ...values,
      });
      loginUser(response.data.user, response.data.accessToken);
    } catch (error: any) {
      if (error.body?.status === 422) {
        setTFAState(true);
      } else {
        toast.error(error?.body?.message || "Login failed.");
      }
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
      {tfaState && <VerifyOtp email={formik.values.email} />}
      <SignInUi formik={formik} loading={loading} />;
    </>
  );
};

const SignInUi = ({ formik, loading }: { formik: any; loading: boolean }) => {
  const [agreedToTerms, setAgreedToTerms] = useState<boolean>(false);
  const [authError, setAuthError] = useState<AuthError>({
    code: "",
    message: "",
    isError: false,
  });
  const [googleLoading, setGoogleLoading] = useState(false);
  const { loginUser } = useContext(GlobalContext);
  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    try {
      const user = await signInWithGoogle();
      if (!user.email || !user.getIdToken()) throw new Error("hello");
      const response = await AuthenticationService.authControllerGoogleLogin({
        email: user.email,
        token: await user.getIdToken(),
      });
      loginUser(response.data.user, response.data.accessToken);
    } catch (error: any) {
      toast.error(error?.body?.message);
      setAuthError({
        code: error.code,
        message: friendlyMessages[error.code] || friendlyMessages.default,
        isError: true,
      });
    }
    setGoogleLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // This prevents page refresh
    formik.handleSubmit();
  };

  return (
    <div className="flex w-full flex-col items-center justify-center min-h-screen bg-white p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center">
          <images.DarkLogo />
          <h2 className="mt-6 text-3xl font-bold text-blue-500 font-poppins">
            Welcome Back
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Enter your user name and password to sign in
          </p>
        </div>

        <button
          onClick={handleGoogleSignIn}
          disabled={googleLoading}
          className={`flex cursor-pointer  w-full items-center bg-[#F4F7FE] disabled:bg-gray-400 disabled:cursor-not-allowed justify-center gap-2 rounded-md  px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-[#F4F7FE]/50`}
        >
          <images.Google className="w-6 h-6" />
          {googleLoading ? "Processing..." : `Sign in with Google`}
        </button>
        <div className="w-full flex justify-center ">
          {authError.isError && (
            <span className="text-red-500 text-center">
              {authError.message}
            </span>
          )}
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-gray-300"></span>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">or</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="space-y-4">
            <div>
              <Input
                label="Email"
                id="email"
                name="email"
                type="email"
                placeholder="Your email address"
                required
                className="mt-1"
                value={formik.values.email} // Use formik values
                onChange={(e) => formik.setFieldValue("email", e.target.value)} // Automatically updates Formik state
                onBlur={formik.handleBlur} // Handles validation on blur
                error={formik.errors?.email}
                touched={formik.touched?.email}
              />
            </div>
            <div>
              <Input
                label="Password"
                id="password"
                name="password"
                type="password"
                placeholder="Your password"
                required
                className="mt-1"
                value={formik.values.password} // Use formik values
                onChange={(e) =>
                  formik.setFieldValue("password", e.target.value)
                } // Automatically updates Formik state
                onBlur={formik.handleBlur} // Handles validation on blur
                error={formik.errors?.password}
                touched={formik.touched?.password}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              {/* <Switch id="remember-me" /> */}
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="terms"
                  checked={agreedToTerms}
                  onCheckedChange={(checked) =>
                    setAgreedToTerms(checked as boolean)
                  }
                />
                <label
                  htmlFor="terms"
                  className="text-sm text-gray-700 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Remember me
                </label>
              </div>
              <label
                htmlFor="remember-me"
                className="ml-2 block text-sm text-gray-900"
              ></label>
            </div>
            <div className="text-sm">
              <Link
                to="/forgot-password"
                className="font-medium text-red-600 hover:text-red-500"
              >
                Forgot Password
              </Link>
            </div>
          </div>

          <NewButton
            loading={loading}
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600"
          >
            Sign in
          </NewButton>
        </form>

        <p className="mt-5 text-center !text-sm text-gray-600">
          Don't have an account?{" "}
          <Link
            to="signup"
            className="font-medium text-blue-600 hover:text-blue-500"
          >
            Sign up
          </Link>{" "}
          or{" "}
          <Link
            to="#"
            className="font-medium text-blue-600 hover:text-blue-500"
          >
            Need Help
          </Link>
        </p>
      </div>
    </div>
  );
};
export default SignIn;
