import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../UIElements/Button";
import { useState } from "react";
import { VerifyOTPDTO } from "../../../generated/models/VerifyOTPDTO";
import { AuthenticationService } from "../../../generated/services/AuthenticationService";
import { toast } from "react-toastify";

const VerifyOtp = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);

  const { email } = useParams();


  const validationSchema = Yup.object({
    otp: Yup.string().required("OTP is required"),
    // .length(4, "OTP must be exactly 6 digits")
    // .matches(/^[0-9]+$/, "OTP must be a number"),
  });

  const initialValues:VerifyOTPDTO = {
    otp: "",
    email:email || ""
  };

  const handleSubmit = async (values: VerifyOTPDTO, { setSubmitting }: any) => {
    if (!email) {
      console.error("Email is missing from URL parameters");
      return;
    }

    setLoading(true);
    setSubmitting(true);

    try {
      const requestBody: VerifyOTPDTO = {
        email: email,
        otp: values.otp,
      };

      const response =
        await AuthenticationService.authControllerVerifyPasswordResetOtp(
          requestBody
        );
      toast.success("OTP Verified Successfully!")
      navigate(`/resetpassword/${email}`);
    } catch (error) {
      toast.error("OTP Verification Failed")
      console.error("Error while verifying OTP:", error);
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
            Confirm OTP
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
                    htmlFor="otp"
                    className="block mb-2 text-sm font-medium text-gray-900"
                  >
                    Your OTP
                  </label>
                  <Field
                    type="text"
                    name="otp"
                    id="otp"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 outline-none"
                    placeholder="Enter the OTP you received"
                  />
                  <ErrorMessage
                    name="otp"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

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

export default VerifyOtp;
