import React from "react";
import { Link } from "react-router-dom";

const PasswordReset = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white p-4">
      <div className="w-full max-w-md rounded-lg border border-gray-100 bg-white p-8 shadow-sm">
        <div className="flex flex-col items-center space-y-6 text-center">
          <h1 className="text-3xl font-medium text-gray-800">
            Reset Your Password
          </h1>

          <div className="relative">
            <div className="relative h-24 w-24 overflow-hidden rounded-full bg-blue-500">
              {/* <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-jY7BJUn4LbkZqvMuuws4qWL4FpN2cW.png"
                alt="Profile avatar"
                width={96}
                height={96}
                className="object-cover"
              /> */}
            </div>
            <div className="absolute -right-1 top-0 rounded bg-red-500 px-2 py-0.5 text-xs text-white">
              Hi, there!
            </div>
          </div>

          <h2 className="text-xl font-medium text-gray-700">Hi Ghazal</h2>

          <p className="text-gray-600">
            You requested one-time password (OTP). Please click on the button
            bellow and sign in to the application
          </p>

          <button className="w-full rounded-md bg-blue-500 py-3 font-medium text-white transition-colors hover:bg-blue-600">
            Rest your password
          </button>

          <p className="text-sm text-gray-500">
            If you don't request this, please{" "}
            <Link to="#" className="text-blue-500 hover:underline">
              contact us
            </Link>
            .
          </p>

          <p className="text-gray-600">The Aloai Team</p>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center space-y-4">
        <p className="text-sm text-gray-500">Connect with us:</p>
        <div className="flex space-x-4">
          <Link to="#" className="text-gray-500 hover:text-blue-600">
            {/* <Linkedin size={20} /> */}
            <span className="sr-only">LinkedIn</span>
          </Link>
          <Link to="#" className="text-gray-500 hover:text-blue-400">
            {/* <Twitter size={20} /> */}
            <span className="sr-only">Twitter</span>
          </Link>
          <Link to="#" className="text-gray-500 hover:text-blue-600">
            {/* <Facebook size={20} /> */}
            <span className="sr-only">Facebook</span>
          </Link>
          <Link to="#" className="text-gray-500 hover:text-pink-500">
            {/* <Instagram size={20} /> */}
            <span className="sr-only">Instagram</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PasswordReset;
