import icon_search from "../../../assets/ProductDetails/Icon (1).png";
import sortBy_icon from "../../../assets/ProductDetails/chevron-down.png";
import profile_icon from "../../../assets/ProductDetails/profile.png";
import raiting_star from "../../../assets/ProductDetails/rating.png";
import review from "../../../assets/ProductDetails/review.png";
import fst_image from "../../../assets/p4.svg";
import snd_image from "../../../assets/p5.svg";
import trd_image from "../../../assets/p6.svg";
import frth_image from "../../../assets/p7.svg";
import rating from "../../../assets/Rating.svg";
import ratingno from "../../../assets/number 4.svg";

const SectionTwo = () => {
  return (
    <>
      <div className="bg-[#292E25] w-full h-[200vh]">
        <div className=" max-w-[1280px] h-[1164px] mx-auto">
          <div className="flex flex-col gap-5">
            <p className="text-[20px] text-[#D7E4DD]">Customer Reviews</p>

            <div className="flex items-center justify-between h-[36px]  rounded-xl">
              <div className="flex items-center gap-3 w-1/2 bg-[#CBAF7C12] rounded-xl px-4 h-full">
                <img src={icon_search} alt="search" className="h-[20px]" />
                <input
                  type="text"
                  placeholder="Search reviews..."
                  className="h-[20px] w-full bg-transparent text-white outline-none"
                />
              </div>
              <div className="flex gap-2">
                <p className="text-[15px] text-[#CBAF7C]">Sort By </p>
                <img src={sortBy_icon} alt="" />
              </div>
            </div>
            <div className="flex flex-col border-b border-b-[#CBAF7C14] pb-6 gap-4">
              <div className="flex gap-4 items-center ">
                <img src={profile_icon} className="w-[36px] h-[36px]" alt="" />
                <div>
                  <p className="text-[#D7E4DD] tet-[13px]">Aisha, Dubai</p>
                  <p className="text-[#D7E4DD]/60 tet-[13px]">Verified Buyer</p>
                </div>
              </div>
              <img src={raiting_star} alt="" className="w-[152px] h-[24px]" />
              <p className="text-[#D7E4DD] text-[15px]">
                This oil is spiritual magic!
              </p>
              <div className="flex gap-4">
                <img src={review} className="w-[96px] h-[96px]" alt="" />
                <img src={review} className="w-[96px] h-[96px]" alt="" />
                <img src={review} className="w-[96px] h-[96px]" alt="" />
              </div>
            </div>
            <div className="flex flex-col border-b border-b-[#CBAF7C14] pb-6 gap-4">
              <div className="flex gap-4 items-center ">
                <img src={profile_icon} className="w-[36px] h-[36px]" alt="" />
                <div>
                  <p className="text-[#D7E4DD] tet-[13px]">Aisha, Dubai</p>
                  <p className="text-[#D7E4DD]/60 tet-[13px]">Verified Buyer</p>
                </div>
              </div>
              <img src={raiting_star} alt="" className="w-[152px] h-[24px]" />
              <p className="text-[#D7E4DD] text-[15px]">
                This oil is spiritual magic!
              </p>
            </div>
            <div className="flex flex-col  gap-4">
              <div className="flex gap-4 items-center ">
                <img src={profile_icon} className="w-[36px] h-[36px]" alt="" />
                <div>
                  <p className="text-[#D7E4DD] tet-[13px]">Aisha, Dubai</p>
                  <p className="text-[#D7E4DD]/60 tet-[13px]">Verified Buyer</p>
                </div>
              </div>
              <img src={raiting_star} alt="" className="w-[152px] h-[24px]" />
              <p className="text-[#D7E4DD] text-[15px]">
                This oil is spiritual magic!
              </p>
              <div className="flex gap-4">
                <img src={review} className="w-[96px] h-[96px]" alt="" />
                <img src={review} className="w-[96px] h-[96px]" alt="" />
                <img src={review} className="w-[96px] h-[96px]" alt="" />
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex gap-4 items-center ">
                <img src={profile_icon} className="w-[36px] h-[36px]" alt="" />
                <div>
                  <p className="text-[#D7E4DD] tet-[13px]">Aisha, Dubai</p>
                  <p className="text-[#D7E4DD]/60 tet-[13px]">Verified Buyer</p>
                </div>
              </div>
              <img src={raiting_star} alt="" className="w-[152px] h-[24px]" />
              <p className="text-[#D7E4DD] text-[15px]">
                This oil is spiritual magic!
              </p>
              <div className="flex gap-4">
                <img src={review} className="w-[96px] h-[96px]" alt="" />
              </div>
            </div>

            <div className=" h-[110px] ">
              <p className="text-[36px] text-center  text-[#CBAF7C]">
                Related{" "}
                {
                  <span className="text-[#CE9B33] font-Averia Serif Libre">
                    {" "}
                    Products
                  </span>
                }
              </p>
            </div>
            <div className="flex items-center gap-[20px]   justify-between   pb-20">
              <div className="relative">
                <img className="w-[309px] h-[400px]" src={fst_image} alt="" />
                <div className="w-[280px] h-[155px] absolute bottom-[-120px] left-[15px] bg-white rounded-4xl">
                  <div className="flex items-center justify-center pt-[10px]">
                    <img src={rating} alt="" />
                    <img src={ratingno} alt="" />
                  </div>
                  <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px]">
                    <p className="text-[20px] font-semibold">Essential Oil</p>
                    <p className="text-[12px]">
                      100% Wild-Harvested Frankincense from Somalia’s Boswellia
                      Forests.
                    </p>
                    <p className="text-[#794316] text-[16px] font-medium">
                      $125.00
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img className="w-[309px] h-[400px]" src={snd_image} alt="" />
                <div className="w-[280px] h-[155px] absolute bottom-[-120px] left-[15px] bg-white rounded-4xl">
                  <div className="flex items-center justify-center pt-[10px]">
                    <img src={rating} alt="" />
                    <img src={ratingno} alt="" />
                  </div>
                  <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px]">
                    <p className="text-[20px] font-semibold">Essential Oil</p>
                    <p className="text-[12px]">
                      100% Wild-Harvested Frankincense from Somalia’s Boswellia
                      Forests.
                    </p>
                    <p className="text-[#794316] text-[16px] font-medium">
                      $125.00
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img className="w-[309px] h-[400px]" src={trd_image} alt="" />
                <div className="w-[280px] h-[155px] absolute bottom-[-120px] left-[15px] bg-white rounded-4xl">
                  <div className="flex items-center justify-center pt-[10px]">
                    <img src={rating} alt="" />
                    <img src={ratingno} alt="" />
                  </div>
                  <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px]">
                    <p className="text-[20px] font-semibold">Essential Oil</p>
                    <p className="text-[12px]">
                      100% Wild-Harvested Frankincense from Somalia’s Boswellia
                      Forests.
                    </p>
                    <p className="text-[#794316] text-[16px] font-medium">
                      $125.00
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img className="w-[309px] h-[400px]" src={frth_image} alt="" />
                <div className="w-[280px] h-[155px] absolute bottom-[-120px] left-[15px] bg-white rounded-4xl">
                  <div className="flex items-center justify-center pt-[10px]">
                    <img src={rating} alt="" />
                    <img src={ratingno} alt="" />
                  </div>
                  <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px]">
                    <p className="text-[20px] font-semibold">Essential Oil</p>
                    <p className="text-[12px]">
                      100% Wild-Harvested Frankincense from Somalia’s Boswellia
                      Forests.
                    </p>
                    <p className="text-[#794316] text-[16px] font-medium">
                      $125.00
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionTwo;
