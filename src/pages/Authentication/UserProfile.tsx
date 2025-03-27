import { useFormik } from "formik";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { NewButton } from "../../components/Button";
import Input, { FileUpload, PhoneInputs } from "../../components/Inputs";
import { images } from "../../images";

import { toast } from "react-toastify";
import { TenantService } from "../../../generated/services/TenantService";
import { UserService } from "../../../generated/services/UserService";
import {
  userProfileInitialValues,
  userProfileValidationSchema,
} from "../../yup/auth-validations";
import { GlobalContext } from "../../Context/Context";

const UserProfile = () => {
  const { logoutUser, setUser } = useContext(GlobalContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  const [step, setStep] = useState<number>(1);
  const handleSubmit = async () => {
    if (step === 2) {
      setLoading(true);
      // Validate Step 2 Fields
      await formik.validateForm();
      if (
        formik.errors.organizationName ||
        formik.errors.organizationLogo ||
        formik.errors.numberOfLocations ||
        formik.errors.websiteURL
      ) {
        formik.setTouched({
          organizationName: true,
          organizationLogo: true,
          numberOfLocations: true,
          websiteURL: true,
        });
        return;
      }
      const {
        organizationLogo,
        organizationName,
        numberOfLocations,
        websiteURL,
      } = formik.values;

      try {
        const response = await TenantService.tenantControllerCreateUserTenant({
          organizationLogo,
          organizationName,
          numberOfLocations,
          websiteURL,
        });
        if (response.status === 200) {
          toast.success(response.message || "Profile complete successful!");
          const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
          user.isProfileComplete = true;
          localStorage.setItem("currentUser", JSON.stringify(user));
          setUser(user);
          navigate("/dashboard");
        }
      } catch (error) {
        toast.error(`Login failed due to :   ${error}`);
      } finally {
        setLoading(false);
      }
    } else {
      // Validate Step 1 Fields
      await formik.validateForm();
      if (
        formik.errors.address ||
        formik.errors.phoneNumber ||
        (formik.errors.pointsOfContact &&
          formik.errors.pointsOfContact.length > 0)
      ) {
        formik.setTouched({
          address: true,
          phoneNumber: true,
          pointsOfContact: formik.values.pointsOfContact.map(() => ({
            name: true,
            phone: true,
          })),
        });
        return;
      }
      try {
        const { address, phoneNumber, pointsOfContact, name } = formik.values;
        const response = await UserService.userControllerUpdate({
          address,
          name,
          phoneNumber,
          pointsOfContact,
        });

        if (response.status === 200) {
          // toast.success(response.message || "Profile complete successful!");
          // navigate("/dashboard");
          setStep(step + 1);
        }
      } catch (error) {
        toast.error(`Login failed due to :   ${error}`);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleBack = () => {
    if (step === 1) {
      navigate(-1);
    } else {
      setStep(step - 1);
    }
  };

  const formik = useFormik({
    initialValues: userProfileInitialValues,
    validationSchema: userProfileValidationSchema,
    onSubmit: handleSubmit,
  });

  const handleAddContact = () => {
    formik.setFieldValue("pointsOfContact", [
      ...formik.values.pointsOfContact,
      {
        name: `pointsOfContact${formik.values.pointsOfContact.length + 1}`,
        phone: "",
      },
    ]);
  };

  const handleRemoveContact = (index: number) => {
    const updatedContacts = [...formik.values.pointsOfContact];
    updatedContacts.splice(index, 1);
    formik.setFieldValue("pointsOfContact", updatedContacts);
  };
  const handleLogout = () => {
    logoutUser();
    navigate("/auth");
  };
  return (
    <>
      <div className="flex absolute top-5 right-5 flex-col w-[5rem] items-center justify-center gap-2">
        <images.ProfilePic className="w-[3rem] h-[3rem]" />
        <span
          onClick={handleLogout}
          className="bg-blue-500 text-white p-1 cursor-pointer rounded"
        >
          logout
        </span>
      </div>
      <div className="max-w-2xl h-screen flex items-center justify-center gap-10 flex-col mx-auto py-8 px-4">
        {/* Progress indicator */}
        <div className="flex relative justify-center gap-20 items-center ">
          <div className="flex items-center flex-col">
            <div className="w-[25px] h-[25px] rounded-full border-2 bg-white border-primary  flex items-center justify-center text-white">
              <span className="sr-only">Step 1</span>
              {step === 2 && (
                <images.Tick className="w-[20px] h-[20px] stroke-primary" />
              )}
            </div>
            <span className="ml-2 text-[10px] mt-3 font-medium text-primary">
              About you
            </span>
          </div>
          <div className="absolute w-[60%] -z-10 top-3 left-10 border-t-2 border-dashed border-primary mx-2"></div>
          <div className="flex items-center flex-col">
            <div
              className={`w-[25px] h-[25px] rounded-full border-2  ${
                step === 1
                  ? "border-gray-300 border-dotted"
                  : step == 2 && "!border-primary"
              } border-gray-300 flex items-center justify-center bg-white text-gray-300`}
            >
              <span className="sr-only">Step 2</span>
            </div>
            <span className="ml-2 text-[10px]  mt-3  font-medium text-gray-300">
              About your business
            </span>
          </div>
        </div>

        {/* Form heading */}
        <h1 className="text-2xl font-medium text-center text-blue-500">
          Tell us about {step === 1 && "yourself"} {step === 2 && "business"}
        </h1>

        {/* Form fields */}
        <form className="w-[70%] flex items-center justify-center gap-5 flex-col">
          {step === 1 && (
            <>
              <div className="space-y-2 w-full">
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
              <div className="space-y-2 w-full">
                <Input
                  id="address"
                  placeholder="Add your address"
                  className="w-full"
                  label="Your Address"
                  type="text"
                  name="address"
                  onChange={(e) =>
                    formik.setFieldValue("address", e.target.value)
                  }
                  value={formik.values.address} // Use formik values
                  onBlur={formik.handleBlur} // Handles validation on blur
                  error={formik.errors?.address}
                  touched={formik.touched?.address}
                />
              </div>

              <div className="space-y-2 w-full">
                <PhoneInputs
                  placeholder="Phone Number"
                  label="Phone Number"
                  className="w-full"
                  name="address"
                  onChange={(e: any) => formik.setFieldValue("phoneNumber", e)}
                  value={formik.values.phoneNumber} // Use formik values
                  onBlur={formik.handleBlur} // Handles validation on blur
                  error={formik.errors?.phoneNumber}
                  touched={formik.touched?.phoneNumber}
                />
              </div>

              {formik.values.pointsOfContact?.map((_contact, index) => (
                <div
                  key={index}
                  className="!flex tel-inputs items-center gap-1 justify-center !w-full relative group"
                >
                  <PhoneInputs
                    placeholder="Phone Number"
                    className="!w-full"
                    name="address"
                    onChange={(e: any) =>
                      formik.setFieldValue(`pointsOfContact.${index}.phone`, e)
                    }
                    value={formik.values.pointsOfContact[index].phone} // Use formik values
                    label={`Point of contact Phone Number ${index + 1}`}
                    onBlur={formik.handleBlur} // Handles validation on blur
                    // error={formik.errors?.pointsOfContact?.[index]?.phone}
                    // touched={formik.touched?.pointsOfContact?.[index].phone}
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveContact(index)}
                    className="bg-gray-500 w-4 h-4 flex absolute right-0 cursor-pointer bottom-4 items-center justify-center  text-white rounded-full"
                  >
                    x
                  </button>
                </div>
              ))}

              {/* Add More button */}
              <div className="flex w-full">
                <button
                  type="button"
                  className="flex items-center text-blue-500 text-sm"
                  onClick={handleAddContact}
                >
                  <images.PlusIcon className="w-[9px] fill-blue-500 mr-2 h-[9px]" />{" "}
                  Add More
                </button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="space-y-2 w-full">
                <Input
                  id="organization"
                  placeholder="Your organization"
                  className="w-full"
                  label="Organization Name"
                  type="text"
                  name="organization"
                  onChange={(e: any) =>
                    formik.setFieldValue("organizationName", e.target.value)
                  }
                  value={formik.values.organizationName} // Use formik values
                  onBlur={formik.handleBlur} // Handles validation on blur
                  error={formik.errors?.organizationName}
                  touched={formik.touched?.organizationName}
                />
              </div>

              <div className="space-y-2 w-full">
                <FileUpload
                  id="organizationlogo"
                  placeholder="Organization logo"
                  label="Organization logo"
                  type="text"
                  className="w-full"
                  name="organizationlogo"
                  onChange={(e: any) =>
                    formik.setFieldValue("organizationLogo", e.target.value)
                  }
                  value={formik.values.organizationLogo} // Use formik values
                  onBlur={formik.handleBlur} // Handles validation on blur
                  error={formik.errors?.organizationLogo}
                  touched={formik.touched?.organizationLogo}
                />
              </div>

              <div className="space-y-2 w-full">
                <Input
                  id="numberOfLocation"
                  placeholder="Locations"
                  className="w-full"
                  label="Number of Location"
                  type="text"
                  name="numberOfLocation"
                  onChange={(e: any) =>
                    formik.setFieldValue("numberOfLocations", e.target.value)
                  }
                  value={String(formik.values.numberOfLocations)} // Use formik values
                  onBlur={formik.handleBlur} // Handles validation on blur
                  error={formik.errors?.numberOfLocations}
                  touched={formik.touched?.numberOfLocations}
                />
              </div>

              <div className="space-y-2 w-full">
                <Input
                  id="websiteURL"
                  placeholder="URL"
                  className="w-full"
                  label="Website Address"
                  type="text"
                  name="websiteURL"
                  onChange={(e: any) =>
                    formik.setFieldValue("websiteURL", e.target.value)
                  }
                  value={formik.values.websiteURL} // Use formik values
                  onBlur={formik.handleBlur} // Handles validation on blur
                  error={formik.errors?.websiteURL}
                  touched={formik.touched?.websiteURL}
                />
              </div>
            </>
          )}
          {/* Navigation buttons */}
          <div className="flex gap-4 pt-4 w-full">
            <NewButton
              disabled={step >= 3}
              onClick={handleBack}
              outline={true}
              className="flex-1"
            >
              {step >= 1 && step <= 2 && "Back"}
            </NewButton>
            <NewButton
              loading={loading}
              onClick={handleSubmit}
              className="flex-1 bg-blue-500 hover:bg-blue-600"
            >
              {step < 2 ? "Continue" : step === 2 && "Submit"}
            </NewButton>
          </div>
        </form>
      </div>
    </>
  );
};

export default UserProfile;
