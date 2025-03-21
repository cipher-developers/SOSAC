import { Link, NavLink, useNavigate } from "react-router-dom";
import { images } from "../../images";
import { AuthenticationService } from "../../../generated/services/AuthenticationService";
import { useContext, useState } from "react";
import { GlobalContext } from "../../Context/Context";

const Sidebar = () => {
  const navigate = useNavigate();
  const { user, logoutUser } = useContext(GlobalContext);
  const [isActive, setIsActive] = useState<string>("/dashboard");
  const menuItems = [
    { icon: images.AloDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: images.User, label: "Profile", path: "/livePreview" },
    { icon: images.Menu, label: "Clinics list", path: "/datasource" },
    { icon: images.Wallet, label: "Billing", path: "/storeProduct" },
    { icon: images.Setting, label: "Setting", path: "/widgets" },
  ];

  const handleLogoutButton = async () => {
    try {
      await AuthenticationService.authControllerLogoutSession();
    } catch (error) {
      console.error("Error logging out:", error);
    }
    logoutUser();
  };

  const handlePath = (path: string) => {
    setIsActive(path);
    navigate(path);
  };

  return (
    <div className="flex fixed !rounded-4xl shadow-xl flex-col justify-between font-inter font-[500] w-[17rem] h-screen p-6">
      {/* sidebar top */}
      <div className="flex flex-col gap-[24px]">
        {/* sidebar logo */}
        <div className="">
          <a href="" className="flex items-center justify-start gap-3">
            {images.DarkLogo({})} {images.TextLogo({})}
          </a>
        </div>

        {/* sidebar menu items */}
        <div className="flex flex-col p-[12px] px-2 gap-[10px]">
          {menuItems.map((item, index) => (
            <span
              onClick={() => handlePath(item.path)}
              // to={item.path}
              key={index}
              className={`flex items-center gap-[12px] p-2  ${
                isActive === item.path
                  ? "bg-primaryColor text-black bg-menu-bg rounded-full"
                  : "text-menu-text"
              }`}
            >
              {item.icon({
                stroke: isActive === item.path ? "#0289FB" : "#A3AED0",
              })}
              <p className="text-[14px]">{item.label}</p>
            </span>
          ))}
        </div>
      </div>

      {/* sidebar bottom */}
      <div className="flex items-center gap-[12px]">
        {images.ProfileImage({})}
        <p className="text-[14px]">{user.name}</p>
        <button onClick={handleLogoutButton} className="logout-button">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
