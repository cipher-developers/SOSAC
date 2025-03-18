import React, { useState } from "react";
import { Link } from "react-router-dom";
import Input, { Checkbox } from "../../components/Inputs";
import { NewButton } from "../../components/Button";
import { images } from "../../images";

// import { Coffee } from "lucide-react"
const AuthLayout = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log({ email, password, confirmPassword, agreedToTerms });
  };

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
          {images.Google("w-6 h-6")}
          Sign up with Google
        </button>

        <div className="relative flex items-center">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-4 flex-shrink text-sm text-gray-500">or</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <Input
              label="Email"
              id="email"
              type="email"
              name="name"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-1">
            <Input
              label="Password"
              id="password"
              type="password"
              name="name"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="space-y-1">
            <Input
              label="Password Confirmation"
              id="confirm-password"
              type="password"
              name="confirm-password"
              placeholder="Enter your password again"
              value={confirmPassword}
              className=""
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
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
              I agree to all the{" "}
              <Link to="#" className="text-blue-500 hover:underline">
                Terms
              </Link>{" "}
              and{" "}
              <Link to="#" className="text-blue-500 hover:underline">
                Privacy policy
              </Link>
            </label>
          </div>
          <NewButton
            loading={false}
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600"
            disabled={!agreedToTerms}
          >
            Sign Up
          </NewButton>
        </form>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/signin" className="text-blue-500 hover:underline">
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

export default AuthLayout;
