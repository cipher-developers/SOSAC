import { Link } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { AuthenticationService } from "../../../generated/services/AuthenticationService";
import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { GlobalContext } from "../../Context/Context";
import Button from "../../components/Button";
import { LoginDTO } from "../../../generated/models/LoginDTO";
import { toast } from "react-toastify";

const SignIn = () => {
  const [loading, setLoading] = useState<boolean>(false);

  const { loginUser } = useContext(GlobalContext);

  const navigate = useNavigate();

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  const initialValues: LoginDTO = {
    email: "",
    password: "",
    provider: LoginDTO.provider.EMAIL
  };

  const handleSubmit = async (values: LoginDTO, { setSubmitting }: any) => {
    setLoading(true);
    setSubmitting(true);

    try {
      const response = await AuthenticationService.authControllerLogin(values);
      if (response && response.data) {
        const { data } = response;

        const userData = {
          data: {
            userId: data.user._id,
            name: data.user.name,
            email: data.user.email,
            profilePicture: data.user.profilePicture,
            address: data.user.address,
          },
          token: data.token,
        };

        loginUser(userData);
        toast.success("Login successful");
        navigate("/dashboard");
      } else {
        throw new Error("Failed to login");
      }
    } catch (error) {
      toast.error("Login Failed!");
    } finally {
      setLoading(false);
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-[#F3F0EC]">
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
        <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0">
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl">
              Login to your account
            </h1>

            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, handleSubmit }) => (
                <Form className="space-y-4 md:space-y-6">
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
                      placeholder="name@company.com"
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg w-full p-2.5 outline-none"
                    />
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="password"
                      className="block mb-2 text-sm font-medium text-gray-900"
                    >
                      Password
                    </label>
                    <Field
                      type="password"
                      name="password"
                      id="password"
                      placeholder="••••••••"
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg w-full p-2.5"
                    />
                    <ErrorMessage
                      name="password"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>
                  <div className="flex items-end justify-end">
                    <Link
                      to="/forgotPassword"
                      className="text-sm font-medium text-primary-600 hover:underline dark:text-primary-500"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  {/* Submit button */}
                  <Button
                    loading={loading || isSubmitting}
                    onClick={handleSubmit}
                    value={<span className="ml-3">Sign In</span>}
                  />

                  <p className="text-sm font-light text-gray-500">
                    Doesn't have an account?{" "}
                    <Link
                      to="/signup"
                      className="font-medium text-primary-600 hover:underline"
                    >
                      Signup here
                    </Link>
                  </p>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignIn;
