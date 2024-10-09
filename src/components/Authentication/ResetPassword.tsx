import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Button from "../../UIElements/Button";
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ResetPasswordDTO } from "../../../generated/models/ResetPasswordDTO";
import { AuthenticationService } from "../../../generated/services/AuthenticationService";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  const { email } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState<boolean>(false);

  const validationSchema = Yup.object({
    password: Yup.string()
      .min(4, "Password must be at least 4 characters long")
      .required("New Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords must match")
      .required("Confirm Password is required"),
  });

  const initialValues: ResetPasswordDTO = {
    email: email || "",
    password: "",
  };

  const handleSubmit = async (
    values: ResetPasswordDTO,
    { setSubmitting }: any
  ) => {
    if (!email) {
      console.error("Email is missing from URL parameters");
      return;
    }

    setLoading(true);
    setSubmitting(true);

    try {
      const requestBody: ResetPasswordDTO = {
        email: email,
        password: values.password,
      };

      const response = await AuthenticationService.authControllerResetPassword(
        requestBody
      );
      toast.success("Password Reset Successfully!")
      navigate("/login");
    } catch (error) {
      toast.error("Failed!")
      console.error("Error while resetting password:", error);
    } finally {
      setLoading(false);
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-[#F3F0EC]">
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
        <div className="w-full p-6 bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md  sm:p-8">
          <h2 className="mb-1 text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl">
            Change Password
          </h2>

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting, handleSubmit }) => (
              <Form className="mt-4 space-y-4 lg:mt-5 md:space-y-5">
                <div>
                  <label
                    htmlFor="password"
                    className="block mb-2 text-sm font-medium text-gray-900"
                  >
                    New Password
                  </label>
                  <Field
                    type="password"
                    name="password"
                    id="password"
                    placeholder="••••••••"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 outline-none"
                  />
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="block mb-2 text-sm font-medium text-gray-900"
                  >
                    Confirm Password
                  </label>
                  <Field
                    type="password"
                    name="confirmPassword"
                    id="confirmPassword"
                    placeholder="••••••••"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 outline-none"
                  />
                  <ErrorMessage
                    name="confirmPassword"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* Submit button */}
                <Button
                  loading={loading || isSubmitting}
                  onClick={handleSubmit}
                  value={<span className="ml-3">Confirm</span>}
                />
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </section>
  );
};

export default ForgotPassword;
