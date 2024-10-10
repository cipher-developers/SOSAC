import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Button from "../../UIElements/Button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

  const initialValues:ForgetPasswordDTO = {
    email: "",
  };

  const handleSubmit = async (
    values: ForgetPasswordDTO,
    { setSubmitting }: any
  ) => {
    setLoading(true);
    setSubmitting(true);

    try {
      const requestBody = {
        email: values.email,
      };

      const response = await AuthenticationService.authControllerForgetPassword(
        "OTP",
        requestBody
      );

      toast.success("OTP Send Successfully!")
      navigate(`/verifyotp/${values.email}`);
    } catch (error) {
      console.error("Error while submitting forgot password request:", error);
      toast.error("Failed!")
    } finally {
      setLoading(false);
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-[#F3F0EC]">
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
        <div className="w-full p-6 bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md sm:p-8">
          <h2 className="mb-1 text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl">
            Forgot Password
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
                    htmlFor="email"
                    className="block mb-2 text-sm font-medium text-gray-900"
                  >
                    Your email
                  </label>
                  <Field
                    type="email"
                    name="email"
                    id="email"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 outline-none"
                    placeholder="name@company.com"
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <Button
                  loading={loading || isSubmitting}
                  onClick={handleSubmit}
                  value={<span className="ml-3">Send OTP</span>}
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
