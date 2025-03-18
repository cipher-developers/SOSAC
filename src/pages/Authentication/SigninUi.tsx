import React, { useState } from "react";
import { Link } from "react-router-dom";
import { NewButton } from "../../components/Button";
import Input, { Checkbox } from "../../components/Inputs";
import { images } from "../../images";

const SignInUi = ({ formik }: { formik: any }) => {
  const [agreedToTerms, setAgreedToTerms] = useState<boolean>(false);

  console.log("formik.error", formik);

  return (
    <div className="flex w-full flex-col items-center justify-center min-h-screen bg-white p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center">
          {/* <Image src="/cup-logo.svg" alt="Logo" width={40} height={40} /> */}
          <h2 className="mt-6 text-3xl font-bold text-blue-500 font-poppins">
            Welcome Back
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Enter your user name and password to sign in
          </p>
        </div>

        <button className="flex cursor-pointer  w-full items-center bg-[#F4F7FE] justify-center gap-2 rounded-md  px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-[#F4F7FE]/50">
          <images.Google className="w-6 h-6" />
          Sign in with Google
        </button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-gray-300"></span>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">or</span>
          </div>
        </div>

        <form onSubmit={formik.handleSubmit} className="mt-8 space-y-6">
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
                value={formik.values.email} // Use formik values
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
                to="/forgotPassword"
                className="font-medium text-red-600 hover:text-red-500"
              >
                Forgot Password
              </Link>
            </div>
          </div>

          <NewButton
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600"
          >
            Sign in
          </NewButton>
        </form>

        <p className="mt-2 text-center text-sm text-gray-600">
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

export default SignInUi;
