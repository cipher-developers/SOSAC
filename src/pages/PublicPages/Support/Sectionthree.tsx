import React from "react";
import img from "../../../assets/Support_img/4.png";

const Sectionthree = () => {
  return (
    <div>
      <>
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-4xl font-light mb-4">
            For{" "}
            <span className="text-yellow-700">
              Organizations &amp; Foundations
            </span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Partner with SOSAC to amplify your impact. We collaborate with NGOs,
            corporations, and UN agencies.
          </p>
        </div>

        <div className="relative h-200">
          <img src={img} alt="" className="w-full h-full object-cover" />

          <div className="absolute inset-0 bg-black opacity-50"></div>

          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-white text-center px-4">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Join Our Movement
            </h2>
            <div className="space-y-2 text-base md:text-lg">
              <p>Volunteer: Offer skills (remote or on-ground).</p>
              <p>
                Ambassador Program: Fundraise or advocate for SOSAC in your
                network.
              </p>
            </div>
          </div>
        </div>
      </>
    </div>
  );
};

export default Sectionthree;
