// import { useContext, useState } from "react";
// import { AuthenticationService } from "../../../generated/services/AuthenticationService";
// import { GlobalContext } from "../../Context/Context";
// import { images } from "../../images";
// import Breadcrumb from "../Breadcrumb";
import image from "../../assets/Frame 1321314702.svg";
import Group from "../../assets/Group.svg";

const Navbar = () => {
  // const { user, logoutUser } = useContext(GlobalContext);
  // const [isOpen, setIsOpen] = useState<boolean>(false);
  // const handleLogoutButton = async () => {
  //   try {
  //     await AuthenticationService.authControllerLogoutSession();
  //   } catch (error) {
  //     console.error("Error logging out:", error);
  //   }
  //   logoutUser();
  // };
  // return (
  //   <div className="bg-white w-full h-14 flex items-center justify-center">
  //     <div className="flex w-[95%]">
  //       {/* breadcrumb */}
  //       <Breadcrumb />
  //       {/* breadcrumb */}
  //       {/* user menu */}
  //       <div className="flex items-center gap-3 justify-end w-[80%]">
  //         <div className="border border-gray-200 flex rounded-full p-2 w-[30%] items-center ">
  //           <images.Search className="" />
  //           <input type="text" placeholder="Search" className="outline-0" />
  //         </div>
  //         {/* icons */}
  //         <div className="flex items-center gap-2">
  //           <span className="cursor-pointer">
  //             <images.Mode />
  //           </span>
  //           <span className="cursor-pointer">
  //             <images.Notification />
  //           </span>
  //         </div>
  //         {/* menu */}
  //         <div>
  //           <div
  //             onClick={() => setIsOpen(!isOpen)}
  //             className="flex items-center gap-2 cursor-pointer"
  //           >
  //             <span className="!rounded-full overflow-hidden w-[30px] h-[30px] bg-primary-50">
  //               {images.ProfileImage({ width: "100%", height: "100%" })}
  //             </span>
  //             <images.ProfileDownArrow />
  //           </div>
  //           {isOpen && (
  //             <div
  //               className="absolute right-10 w-[200px] z-10 mt-2 origin-top-right rounded-md bg-white ring-1 shadow-lg ring-black/5 focus:outline-hidden"
  //               role="menu"
  //               aria-orientation="vertical"
  //               aria-labelledby="menu-button"
  //             >
  //               <div className="py-1" role="none">
  //                 <span
  //                   className="block px-4 py-2 text-sm text-gray-700"
  //                   role="menuitem"
  //                   id="menu-item-0"
  //                 >
  //                   {user?.name}
  //                   <span className="text-[12px]"> {user?.email}</span>
  //                 </span>
  //                 <a
  //                   href="#"
  //                   className="block px-4 py-2 text-sm text-gray-700"
  //                   role="menuitem"
  //                   id="menu-item-0"
  //                 >
  //                   Account settings
  //                 </a>
  //                 <a
  //                   href="#"
  //                   className="block px-4 py-2 text-sm text-gray-700"
  //                   role="menuitem"
  //                   id="menu-item-1"
  //                 >
  //                   Support
  //                 </a>
  //                 <a
  //                   href="#"
  //                   className="block px-4 py-2 text-sm text-gray-700"
  //                   role="menuitem"
  //                   id="menu-item-2"
  //                 >
  //                   License
  //                 </a>
  //                 <button
  //                   onClick={handleLogoutButton}
  //                   className="block cursor-pointer w-full px-4 py-2 text-left text-sm text-gray-700"
  //                   role="menuitem"
  //                   id="menu-item-3"
  //                 >
  //                   Log out
  //                 </button>
  //               </div>
  //             </div>
  //           )}
  //         </div>
  //       </div>
  //       {/* user menu */}
  //     </div>
  //   </div>
  // );
  return (
    <>
      <div className="w-full absolute z-10 flex justify-center pt-[25px]">
        <div className="bg-[#223422] w-[1330px] h-[63px] rounded-4xl flex items-center justify-around">
          <div>
            <img src={image} alt="" />
            {/* <h3 className="font-Averia Serif Libre text-[26px] font-normal leading-[120%] tracking-[-0.02em] capitalize text-[#fff]">
              Lubaan roots
            </h3> */}
          </div>
          <div className="flex items-center gap-[35px] text-[#fff] font-Figtree">
            <a href="" className="text-[#CBAF7C]">
              Home
            </a>
            <a href="about">About Us</a>
            <a href="product">Products</a>
            <a href="">Sustainability </a>
            <a href="">Wholesale</a>
            <a href="blog">Blog</a>
          </div>
          <div className="flex items-center gap-[15px] ">
            <div>
              <img src={Group} alt="" />
            </div>
            <button className="w-[120px] h-[40px] rounded-[10px] border border-solid border-white text-[#fff] font-Archivo">
              Contact Us
            </button>
            <button className="w-[120px] h-[40px] rounded-[10px] border border-solid bg-[#CBAF7C]  text-[#223422] font-Archivo">
              SignUp
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
