import React from "react";
import elv_img from "../../../assets/Project_img/11.png";
import ten_img from "../../../assets/Project_img/10.png";
import nin_img from "../../../assets/Project_img/9.png";
import eig_img from "../../../assets/Project_img/8.png";
import sev_img from "../../../assets/Project_img/7.png";
import six_img from "../../../assets/Project_img/6.png";
import fiv_img from "../../../assets/Project_img/5.png";
import for_img from "../../../assets/Project_img/4.png";
import thre_img from "../../../assets/Project_img/3.png";
import two_img from "../../../assets/Project_img/6.png";

const Sectionthree = () => {
  return (
    <>
      <div className="container mx-auto p-6 md:p-12">
        <header className="flex flex-col md:flex-row md:items-start md:justify-between mb-12">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h1 className="text-4xl font-bold mb-4">Progress</h1>
            <p className="text-lg text-gray-600">
              Interactive map showing well locations and a timeline with
              milestones, including '2023: 6 new wells completed'.
            </p>
          </div>
          <div className="md:w-1/3 text-left md:text-right">
            <p className="text-lg italic text-gray-700">
              "With each well, we are not just providing water, but giving life
              and hope to communities."
            </p>
            <p className="text-sm text-gray-500 mt-2">
              - Amina Farah, Project Coordinator
            </p>
          </div>
        </header>
        <section>
          <h2 className="text-3xl font-bold mb-8">Related Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group">
              <div className="overflow-hidden rounded-lg">
                <img
                  alt="Farmers working in a field of green crops"
                  className="w-full h-48 object-cover transform group-hover:scale-105 transition duration-300"
                  src={two_img}
                />
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold">
                  Climate-Resilient Farming
                </h3>
                <p className="text-gray-500">Ongoing</p>
              </div>
            </div>
            <div className="group">
              <div className="overflow-hidden rounded-lg">
                <img
                  alt="A man presenting two large containers to a group of people"
                  className="w-full h-48 object-cover transform group-hover:scale-105 transition duration-300"
                  src={thre_img}
                />
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold">Sanitation Program</h3>
                <p className="text-gray-500">Ongoing</p>
              </div>
            </div>
            <div className="group">
              <div className="overflow-hidden rounded-lg">
                <img
                  alt="A group of women in a room, one is speaking to the others"
                  className="w-full h-48 object-cover transform group-hover:scale-105 transition duration-300"
                  src={for_img}
                />
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold">
                  Community Health Education
                </h3>
                <p className="text-gray-500">Ongoing</p>
              </div>
            </div>
            <div className="group">
              <div className="overflow-hidden rounded-lg">
                <img
                  alt="A wind turbine in a green field under a blue sky"
                  className="w-full h-48 object-cover transform group-hover:scale-105 transition duration-300"
                  src={fiv_img}
                />
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold">
                  Renewable Energy Solutions
                </h3>
                <p className="text-gray-500">Ongoing</p>
              </div>
            </div>
            <div className="group">
              <div className="overflow-hidden rounded-lg">
                <img
                  alt="A vast field of crops in rows under a blue sky"
                  className="w-full h-48 object-cover transform group-hover:scale-105 transition duration-300"
                  src={six_img}
                />
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold">
                  Drought-Resistant Crops
                </h3>
                <p className="text-gray-500">Ongoing</p>
              </div>
            </div>
            <div className="group">
              <div className="overflow-hidden rounded-lg">
                <img
                  alt="A woman filling a container with water from a large water tank"
                  className="w-full h-48 object-cover transform group-hover:scale-105 transition duration-300"
                  src={sev_img}
                />
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold">
                  Water Conservation Techniques
                </h3>
                <p className="text-gray-500">Ongoing</p>
              </div>
            </div>
            <div className="group">
              <div className="overflow-hidden rounded-lg">
                <img
                  alt="A modern eco-friendly building with solar panels"
                  className="w-full h-48 object-cover transform group-hover:scale-105 transition duration-300"
                  src={eig_img}
                />
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold">
                  Eco-Friendly Infrastructure
                </h3>
                <p className="text-gray-500">Ongoing</p>
              </div>
            </div>
            <div className="group">
              <div className="overflow-hidden rounded-lg">
                <img
                  alt="A group of young people working together on a laptop"
                  className="w-full h-48 object-cover transform group-hover:scale-105 transition duration-300"
                  src={nin_img}
                />
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold">
                  Youth Empowerment Programs
                </h3>
                <p className="text-gray-500">Ongoing</p>
              </div>
            </div>
            <div className="group">
              <div className="overflow-hidden rounded-lg">
                <img
                  alt="A bustling outdoor market with fresh produce"
                  className="w-full h-48 object-cover transform group-hover:scale-105 transition duration-300"
                  src={ten_img}
                />
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold">
                  Local Business Support
                </h3>
                <p className="text-gray-500">Ongoing</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Sectionthree;
