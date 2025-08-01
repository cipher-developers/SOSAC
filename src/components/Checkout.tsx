import React from "react";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(
  "pk_test_51RqopuFnHZNi77LbhKkUPkK76iag8RhCKNcOXCoZvTEwifjxUbzO7mMWYqBI10nml7TJGJjZsjIDXI07ZhGI4nlc00JIc8bkjk"
);

const PayButton = ({ amount = 500 }) => {
  const handleCheckout = async () => {
    const stripe = await stripePromise;

    const response = await fetch("http://localhost:1337/api/payment/checkout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ amount }), // e.g. 10 for $10
    });

    const data = await response.json();
    console.log(data);

    const result = await stripe.redirectToCheckout({
      sessionId: data.id,
    });

    if (result.error) {
      alert(result.error.message);
    }
  };

  return <button onClick={handleCheckout}>Pay ${amount}</button>;
};

export default PayButton;
