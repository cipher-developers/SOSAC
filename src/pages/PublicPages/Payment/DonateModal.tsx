import React, { useState } from "react";
import croseImg from "../../../assets/About_img/formclose.png";
import { loadStripe } from "@stripe/stripe-js";
const stripePromise = loadStripe(
  "pk_test_51RqopuFnHZNi77LbhKkUPkK76iag8RhCKNcOXCoZvTEwifjxUbzO7mMWYqBI10nml7TJGJjZsjIDXI07ZhGI4nlc00JIc8bkjk"
);

const DonateModal = ({ onClose }) => {
  const [selectedAmount, setSelectedAmount] = useState(); // default selected
  const amounts = [25, 50, 75, 100, 125, 150, 175, 200, 225, 250];
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setSelectedAmount(e.target.value);
  };

  const handleCheckout = async () => {
    setIsLoading(true); // start loading
    try {
      const stripe = await stripePromise;

      const response = await fetch(
        `${import.meta.env.VITE_APP_API_BASE_URL}/api/payment/checkout`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ amount: selectedAmount }),
        }
      );

      const data = await response.json();

      const result = await stripe?.redirectToCheckout({
        sessionId: data.id,
      });

      if (result?.error) {
        alert(result.error.message);
      }
    } catch (error) {
      console.error("Checkout failed:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false); // stop loading
    }
  };
  // commenting donate modal for now
  return <></>;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 transition duration-300 ease-in-out">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-xl w-full relative">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-3xl font-bold text-gray-800">
            Make a Difference Today
          </h1>
          <button
            onClick={onClose}
            className="bg-[#997455] cursor-pointer text-gray-600 rounded-lg p-2"
          >
            <img src={croseImg} alt="" />
          </button>
        </div>

        <p className="text-gray-600 mb-8">
          Your donation directly supports community-driven projects. Every
          contribution helps create real, lasting change.
        </p>

        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Choose Donation Amount
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-4">
          {amounts.map((amount) => (
            <button
              key={amount}
              onClick={() => setSelectedAmount(amount)}
              className={`donation-amount bg-[#997455] hover:bg-[#997455] hover:text-white text-[#997455] rounded-full py-3 px-6 text-center font-semibold transition-colors duration-300 ${
                selectedAmount === amount
                  ? "bg-[#997455] text-white"
                  : "bg-[#99745526] text-[#997455] "
              }`}
            >
              ${amount}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 mb-8">
          <label className="text-gray-600 font-medium" htmlFor="other-amount">
            Other Amount
          </label>
          <input
            className="flex-grow bg-[#99745526] rounded-full p-3 text-[#997455] "
            type="number"
            onChange={handleChange}
          />
        </div>

        <button
          onClick={handleCheckout}
          disabled={isLoading}
          className="w-full bg-[#997455] text-white font-bold py-4 px-4 rounded-full transition duration-300 flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <svg
                className="animate-spin h-5 w-5 mr-2 text-black"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 000 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"
                ></path>
              </svg>
              <span>Processing...</span>
            </>
          ) : (
            "Proceed Payment"
          )}
        </button>
      </div>
    </div>
  );
};

export default DonateModal;
