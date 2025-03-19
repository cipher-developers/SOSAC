import React from "react";
import Input from "../../components/Inputs";
import { NewButton } from "../../components/Button";
import { images } from "../../images";
import { useNavigate } from "react-router-dom";

const AboutYou = () => {
  const navigate = useNavigate();

  const handleNext = () => {
    navigate("/aboutOrg");
  };

  const handleBack = () => {
    navigate(-1);
  };
  return (
    <div className="max-w-2xl h-screen flex items-center justify-center gap-20 flex-col mx-auto py-8 px-4">
      {/* Progress indicator */}
      <div className="flex relative justify-center gap-20 items-center ">
        <div className="flex items-center flex-col">
          <div className="w-[25px] h-[25px] rounded-full border-2 bg-white border-primary  flex items-center justify-center text-white">
            <span className="sr-only">Step 1</span>
          </div>
          <span className="ml-2 text-[10px] mt-3 font-medium text-primary">
            About you
          </span>
        </div>
        <div className="absolute w-[60%] -z-10 top-3 left-10 border-t-2 border-dashed border-blue-500 mx-2"></div>
        <div className="flex items-center flex-col">
          <div className="w-[25px] h-[25px] rounded-full border-2 border-dotted border-gray-300 flex items-center justify-center bg-white text-gray-300">
            <span className="sr-only">Step 2</span>
          </div>
          <span className="ml-2 text-[10px]  mt-3  font-medium text-gray-300">
            About your business
          </span>
        </div>
      </div>

      {/* Form heading */}
      <h1 className="text-2xl font-medium text-center text-blue-500">
        Tell us about yourself
      </h1>

      {/* Form fields */}
      <form className="w-[70%] flex items-center justify-center gap-5 flex-col">
        <div className="space-y-2 w-full">
          <Input
            id="address"
            placeholder="Add your address"
            className="w-full"
            label="Your Address"
            type="text"
            name="address"
            onChange={(e) => console.log(e)}
            value={""} // Use formik values
            // onChange={(e) => formik.setFieldValue("name", e.target.value)} // Automatically updates Formik state
            // onBlur={formik.handleBlur} // Handles validation on blur
            // error={formik.errors?.name}
            // touched={formik.touched?.name}
          />
        </div>

        <div className="space-y-2 w-full">
          <Input
            id="phoneNumber"
            placeholder="Phone Number"
            label="Phone Number"
            type="text"
            className="w-full"
            name="address"
            onChange={(e) => console.log(e)}
            value={""} // Use formik values
            // onChange={(e) => formik.setFieldValue("name", e.target.value)} // Automatically updates Formik state
            // onBlur={formik.handleBlur} // Handles validation on blur
            // error={formik.errors?.name}
            // touched={formik.touched?.name}
          />
        </div>

        <div className="space-y-2 w-full">
          <Input
            id="additionalPhoneNumber"
            placeholder="Point of Contact Phone Number"
            className="w-full"
            label="Point of Contact Phone Number"
            type="text"
            name="additionalPhoneNumber"
            onChange={(e) => console.log(e)}
            value={""} // Use formik values
            // onChange={(e) => formik.setFieldValue("name", e.target.value)} // Automatically updates Formik state
            // onBlur={formik.handleBlur} // Handles validation on blur
            // error={formik.errors?.name}
            // touched={formik.touched?.name}
          />
        </div>

        {/* Add More button */}
        <div className="flex w-full">
          <button
            type="button"
            className="flex items-center text-blue-500 text-sm"
            //   onClick={() => setShowAdditionalFields(true)}
          >
            <images.PlusIcon className="w-[9px] fill-blue-500 mr-2 h-[9px]" />{" "}
            Add More
          </button>
        </div>

        {/* Navigation buttons */}
        <div className="flex gap-4 pt-4 w-full">
          <NewButton onClick={handleBack} outline={true} className="flex-1">
            Back
          </NewButton>
          <NewButton
            onClick={handleNext}
            className="flex-1 bg-blue-500 hover:bg-blue-600"
          >
            Continue
          </NewButton>
        </div>
      </form>
    </div>
  );
};

export default AboutYou;
