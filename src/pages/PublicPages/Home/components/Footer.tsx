// import React from "react";
import header_shop_arrow from "../../../../assets/east.svg";
import image from "../../../../assets/Frame 1321314702.svg";
import copywrite from "../../../../assets/copywrite.svg";
import fb_img from "../../../../assets/icon-b.svg";
import twitter_img from "../../../../assets/twitter.svg";
import insta_img from "../../../../assets/insta.svg";
import linkdin_img from "../../../../assets/linkdin.svg";
import curve_img from "../../../../assets/curve.svg";

const Footer = () => {
  return (
    <>
      <div className="bg-[#292E25] relative w-full h-[80vh] flex  justify-center items-start ">
        <img src={curve_img} alt="" className="absolute w-full top-[250px]" />
        <div className=" w-[1280px] h-[646px] flex flex-col items-center justify-center p-4 ">
          <div className="text-center w-full flex flex-col items-center justify-center">
            <p className="text-[62px] text-white ">
              Join Our Journey of
              {<span className="text-[#CBAF7C]"> Purity & Heritage</span>}
            </p>
            <p className="text-[30px] max-w-[70%] text-white">
              Experience sacred frankincense, ethically harvested by Somali
              communities
            </p>
            <button className="w-[217px] h-[56px]  bg-[#794316] text-[#CBAF7C] rounded-[10px] font-['Archivo'] flex items-center justify-around mt-10">
              Shop Now
              <img src={header_shop_arrow} alt="" />
            </button>
          </div>

          <div className="flex  justify-around   w-[1280px] pt-20">
            <div className=" w-[400px]  p-4 space-y-2 text-white/40">
              <img src={image} alt="" />
              <p>info@lubaan.com</p>
              <p>(+1) 2 8921 1100</p>
              <p>Jakarta 456, Africa</p>
            </div>
            <div className="  flex w-[800px] text-white/40">
              <div className=" w-[244px]  p-4 space-y-2 ">
                <p className="text-white">Resources</p>
                <p>Blog Articles</p>
                <p>Featured Products</p>
                <p>FAQ’s</p>
              </div>
              <div className=" w-[244px]  p-4 space-y-2">
                <p className="text-white">Events</p>
                <p>Calendar</p>
                <p>Products</p>
                <p>Challenges</p>
              </div>
              <div className=" w-[244px]  p-4 space-y-2">
                <p className="text-white">About Us</p>
                <p>Our Mission</p>
                <p>Vision</p>
                <p>Community</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between w-full pt-10 m-auto text-white/40">
            <div className="flex">
              <img src={copywrite} alt="" />
              <p>Copyright All Rights Reserved 2025 © Lubaan Roots</p>
            </div>
            <div className="flex gap-5">
              <img src={fb_img} alt="" />
              <img src={twitter_img} alt="" />
              <img src={insta_img} alt="" />
              <img src={linkdin_img} alt="" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
