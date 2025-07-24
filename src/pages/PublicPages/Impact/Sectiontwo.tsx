import React from "react";
import rightArrow from "../../../assets/Dashboard/arrow-right.png";
import fst from "../../../assets/Impact_img/2.png";
import click_img from "../../../assets/DetailsImg/clickarrow.png";

const Sectiontwo = () => {
  return (
    <div>
      <div className="max-w-7xl mx-auto p-4">
        <main className="bg-white p-6 md:p-8 ">
          <div className="flex flex-col md:flex-row md:items-center gap-8">
            <div className="md:w-1/1">
              <img
                alt="A doctor attending to a patient in Somalia"
                className="rounded-lg w-full h-auto object-cover"
                src={fst}
              />
            </div>
            <div className="md:w-1/2">
              <div className="flex justify-end">
                <span className="material-icons text-gray-400">
                  <img src={click_img} alt="" />{" "}
                </span>
              </div>
              <h1 className="text-4xl font-merriweather font-bold text-gray-800">
                Measurable <span className="text-[#997455] italic">Change</span>
                <br /> in <span className="text-[#997455] italic">Somalia</span>
              </h1>
              <div className="mt-6">
                <h2 className="text-lg font-bold text-gray-700">
                  Key Statistics
                </h2>
                <p className="text-gray-600 mt-2">
                  15,000+ people gained access to healthcare.
                </p>
              </div>
              <blockquote className="mt-8  pl-4">
                <p className="text-gray-700 text-lg">
                  Before SOSAC's well, we walked 10km daily for water. Now, our
                  children have time for school.
                </p>
                <footer className="text-gray-500 mt-2 text-sm">
                  - Fatima, Community Leader
                </footer>
              </blockquote>
              <button className="inline-flex items-center w-[280px] m-auto justify-center mt-5 bg-[#D5C0A9]  text-gray-800 font-[Helvetica] py-3 px-3 rounded-full shadow-lg hover:shadow-[#c2ac97]/60 transition duration-300">
                {" "}
                Support Our Work
                <span className="material-icons ml-2">
                  <img src={rightArrow} />
                </span>
              </button>
            </div>
          </div>
          <section className="mt-16 text-center">
            <h2 className="text-3xl font-[Helvetica] font-bold text-gray-800">
              Our <span className="text-[#997455] italic">Impact</span> in
              Numbers
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-8">
              <div>
                <p className="text-4xl font-bold text-gray-600">15,000+</p>
                <p className="text-gray-600 mt-2">
                  People gained access to healthcare.
                </p>
              </div>
              <div>
                <p className="text-4xl font-bold text-gray-600">4,200</p>
                <p className="text-gray-600 mt-2">
                  Children enrolled in schools built by SOSAC.
                </p>
              </div>
              <div>
                <p className="text-4xl font-bold text-gray-600">18</p>
                <p className="text-gray-600 mt-2">
                  Clean water wells serving 10,000+...
                </p>
              </div>
              <div>
                <p className="text-4xl font-bold text-gray-600">60%</p>
                <p className="text-gray-600 mt-2">
                  Higher crop yields for farming communities.
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Sectiontwo;
