import React, { useContext, useState } from "react";
import { images } from "../../images";
import { GlobalContext } from "../../Context/Context";
import { AuthenticationService } from "../../../generated/services/AuthenticationService";
import Breadcrumb from "../BreadCrumb/Breadcrumb";

const Navbar = () => {
  const { user, logoutUser } = useContext(GlobalContext);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleLogoutButton = async () => {
    try {
      await AuthenticationService.authControllerLogoutSession();
    } catch (error) {
      console.error("Error logging out:", error);
    }
    logoutUser();
  };
  return (
    <div className="bg-white w-full h-14 flex items-center justify-center">
      <div className="flex w-[95%]">
        {/* breadcrumb */}

        <Breadcrumb />

        {/* breadcrumb */}

        {/* user menu */}

        <div className="flex items-center gap-3 justify-end w-[80%]">
          <div className="border border-gray-200 flex rounded-full p-2 w-[30%] items-center ">
            <images.Search className="" />
            <input type="text" placeholder="Search" className="outline-0" />
          </div>
          {/* icons */}
          <div className="flex items-center gap-2">
            <span className="cursor-pointer">
              <images.Mode />
            </span>
            <span className="cursor-pointer">
              <images.Notification />
            </span>
          </div>
          {/* menu */}
          <div>
            <div
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <span className="!rounded-full overflow-hidden w-[30px] h-[30px] bg-primary-50">
                {images.ProfileImage({ width: "100%", height: "100%" })}
              </span>
              <images.ProfileDownArrow />
            </div>
            {isOpen && (
              <div
                className="absolute right-10 w-[200px] z-10 mt-2 origin-top-right rounded-md bg-white ring-1 shadow-lg ring-black/5 focus:outline-hidden"
                role="menu"
                aria-orientation="vertical"
                aria-labelledby="menu-button"
              >
                <div className="py-1" role="none">
                  <span
                    className="block px-4 py-2 text-sm text-gray-700"
                    role="menuitem"
                    id="menu-item-0"
                  >
                    {user?.name}
                    <span className="text-[12px]"> {user?.email}</span>
                  </span>
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700"
                    role="menuitem"
                    id="menu-item-0"
                  >
                    Account settings
                  </a>
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700"
                    role="menuitem"
                    id="menu-item-1"
                  >
                    Support
                  </a>
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700"
                    role="menuitem"
                    id="menu-item-2"
                  >
                    License
                  </a>

                  <button
                    onClick={handleLogoutButton}
                    className="block cursor-pointer w-full px-4 py-2 text-left text-sm text-gray-700"
                    role="menuitem"
                    id="menu-item-3"
                  >
                    Log out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* user menu */}
      </div>
    </div>
  );
};

export default Navbar;
