import React from "react";
import fst from "../../../assets/Impact_img/4.png";
import sec from "../../../assets/Impact_img/5.png";
import trd from "../../../assets/Impact_img/6.png";
import frt from "../../../assets/Impact_img/7.png";
import fiv from "../../../assets/Impact_img/8.png";
import six from "../../../assets/Impact_img/4.png";
// import sev from "../../../assets/Impact_img/7.png";

const Sectionthree = () => {
  return (
    <>
      <div className="grid grid-cols-2 gap-4 max-w-4xl mx-auto p-4">
        <img
          src={fst}
          alt=""
          className="w-full h-full object-cover row-span-2 rounded-lg"
        />
        <img
          src={sec}
          alt=""
          className="w-full h-full object-cover rounded-lg"
        />

        <img
          src={trd}
          alt=""
          className="w-full h-full object-cover rounded-lg"
        />

        <img
          src={sec}
          alt=""
          className="w-full h-full object-cover rounded-lg"
        />

        <img
          src={trd}
          alt=""
          className="w-full h-full object-cover rounded-lg"
        />
        <img
          src={fst}
          alt=""
          className="w-full h-full object-cover row-span-2 rounded-lg"
        />
        <img
          src={fiv}
          alt=""
          className="w-full h-full object-cover rounded-lg"
        />

        <img
          src={six}
          alt=""
          className="w-full h-full object-cover row-span-1 rounded-lg"
        />
      </div>
    </>
  );
};

export default Sectionthree;
