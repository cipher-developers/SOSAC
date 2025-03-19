import React, { useState } from "react";
import { Link } from "react-router-dom";
import Input, { Checkbox } from "../../components/Inputs";
import { NewButton } from "../../components/Button";
import { images } from "../../images";

// import { Coffee } from "lucide-react"
const SignUpUi = ({ formik, loading }: { formik: any; loading: boolean }) => {
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  return (
    <div className="w-full max-w-md space-y-8">
      <div className="flex flex-col items-center">
        <div className="mb-2 rounded-full bg-gray-100 p-3">
          {/* <Coffee className="h-6 w-6" /> */}
        </div>
        <h1 className="text-3xl font-bold  text-blue-500 font-poppins">
          Welcome
        </h1>
      </div>

      <div className="space-y-6">
        <button
          className="flex cursor-pointer  w-full items-center bg-[#F4F7FE] justify-center gap-2 rounded-md  px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-[#F4F7FE]/50"
          type="button"
        >
          <images.Google className="w-6 h-6" />
          Sign up with Google
        </button>

        <div className="relative flex items-center">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-4 flex-shrink text-sm text-gray-500">or</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <Input
              label="Name"
              id="name"
              type="name"
              name="name"
              placeholder="Your name"
              value={formik.values.name} // Use formik values
              onChange={(e) => formik.setFieldValue("name", e.target.value)} // Automatically updates Formik state
              onBlur={formik.handleBlur} // Handles validation on blur
              error={formik.errors?.name}
              touched={formik.touched?.name}
            />
          </div>
          <div className="space-y-1">
            <Input
              label="Email"
              id="email"
              type="email"
              name="name"
              placeholder="Your email address"
              value={formik.values.email} // Use formik values
              onChange={(e) => formik.setFieldValue("email", e.target.value)} // Automatically updates Formik state
              onBlur={formik.handleBlur} // Handles validation on blur
              error={formik.errors?.email}
              touched={formik.touched?.email}
            />
          </div>
          <div className="space-y-1">
            <Input
              label="Password"
              id="password"
              type="password"
              name="name"
              placeholder="Your password"
              value={formik.values.password} // Use formik values
              onChange={(e) => formik.setFieldValue("password", e.target.value)} // Automatically updates Formik state
              onBlur={formik.handleBlur} // Handles validation on blur
              error={formik.errors?.password}
              touched={formik.touched?.password}
            />
          </div>
          <div className="space-y-1">
            <Input
              label="Password Confirmation"
              id="confirm-password"
              type="password"
              name="confirm-password"
              placeholder="Enter your password again"
              value={formik.values.confirmPassword} // Use formik values
              onChange={(e) =>
                formik.setFieldValue("confirmPassword", e.target.value)
              } // Automatically updates Formik state
              onBlur={formik.handleBlur} // Handles validation on blur
              error={formik.errors?.confirmPassword}
              touched={formik.touched?.confirmPassword}
            />
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="terms"
              checked={formik.values.termAndCondition}
              onCheckedChange={(checked) =>
                formik.setFieldValue("termAndCondition", checked as boolean)
              }
            />
            <label
              htmlFor="terms"
              className={`text-sm ${
                formik.errors?.termAndCondition &&
                formik.touched?.termAndCondition &&
                "text-red-500 "
              } text-gray-700 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70`}
            >
              I agree to all the{" "}
              <Link
                to="#"
                className={`${
                  formik.errors?.termAndCondition &&
                  formik.touched?.termAndCondition &&
                  "text-red-500 "
                } text-blue-500 hover:underline`}
              >
                Terms
              </Link>{" "}
              and{" "}
              <Link
                to="#"
                className={`${
                  formik.errors?.termAndCondition &&
                  formik.touched?.termAndCondition &&
                  "text-red-500 "
                } text-blue-500 hover:underline`}
              >
                Privacy policy
              </Link>
            </label>
          </div>
          {formik.errors?.termAndCondition &&
            formik.touched?.termAndCondition && (
              <p className="text-red-500 text-xs mt-1">
                {formik.errors?.termAndCondition}
              </p>
            )}
          <NewButton
            loading={loading}
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600"
            // disabled={!agreedToTerms}
          >
            Sign Up
          </NewButton>
        </form>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/" className="text-blue-500 hover:underline">
            Sign in
          </Link>
        </p>
      </div>

      <p className="text-center text-xs text-gray-500">
        © 2025 Aloat. All rights reserved.
      </p>
    </div>
  );
};

export default SignUpUi;
