import React from "react";
import { Link } from "react-router-dom";
import { images } from "../../images";

const ConfirmEmail = () => {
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
              <Link
                to="/forgot-password"
                className="text-blue-500 hover:underline"
              >
                re-enter email address
              </Link>
              <span className="text-gray-600">.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmEmail;
