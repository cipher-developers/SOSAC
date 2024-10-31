import { NavLink } from "react-router-dom";
import { images } from "../../images";
import { AuthenticationService } from "../../../generated/services/AuthenticationService";
import { useContext } from "react";
import { GlobalContext } from "../../Context/Context";

const Sidebar = () => {
  const { user, logoutUser } = useContext(GlobalContext);

  const menuItems = [
    { icon: images.Dashboard, label: "Dashboard", path: "/dashboard" },
    { icon: images.LiveChat, label: "Live Preview", path: "/livePreview" },
    { icon: images.Dashboard, label: "Data Source", path: "/datasource" },
    { icon: images.Store, label: "Store & Products", path: "/storeProduct" },
    { icon: images.Widget, label: "Widgets", path: "/widgets" },
    {
      icon: images.Conversation,
      label: "Conversations",
      path: "/conversation",
    },
    { icon: images.Analytics, label: "Analytics", path: "/analytics" },
    {
      icon: images.ProactiveSales,
      label: "Proactive Sales",
      path: "/proActiveSales",
    },
  ];

  const handleLogoutButton = async () => {
    try {
      await AuthenticationService.authControllerLogoutSession();
    } catch (error) {
      console.error("Error logging out:", error);
    }
    logoutUser();
  };

  return (
    <div className="flex fixed flex-col justify-between font-inter font-[500] w-[17rem] h-screen p-6">
      {/* sidebar top */}
      <div className="flex flex-col gap-[24px]">
        {/* sidebar logo */}
        <div className="">
          <a href="">{images.Logo({})}</a>
        </div>

        {/* sidebar menu items */}
        <div className="flex flex-col p-[12px] px-2 gap-[10px]">
          {menuItems.map((item, index) => (
            <NavLink
              to={item.path}
              key={index}
              className={({ isActive }) =>
                `flex items-center gap-[12px] p-2 ${
                  isActive
                    ? "bg-primaryColor text-white rounded-lg"
                    : "text-black"
                }`
              }
            >
              {item.icon({})}
              <p className="text-[14px]">{item.label}</p>
            </NavLink>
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
