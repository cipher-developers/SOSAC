import { ReactNode, useContext } from "react";
import Sidebar from "../components/Sidebar/Sidebar";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import { GlobalContext } from "../Context/Context";
import UserProfile from "../pages/Authentication/UserProfile";

const DefaultLayout: React.FC<{ children?: ReactNode }> = ({ children }) => {
  const { user } = useContext(GlobalContext);

  if (!user?.isProfileComplete) {
    return <UserProfile />;
  }

  return (
    <div className="bg-white">
      {/* <!-- ===== Page Wrapper Start ===== --> */}

      <div className="flex ">
        {/* <!-- ===== Sidebar Start ===== --> */}
        <Sidebar />
        {/* <!-- ===== Content Area Start ===== --> */}
        <div className="flex-1 ml-[17rem] bg-[#F5F6FA] min-h-screen">
          <Navbar />
          <Outlet />
          {children}
        </div>

        {/* <!-- ===== Content Area End ===== --> */}
      </div>

      {/* <!-- ===== Page Wrapper End ===== --> */}
    </div>
  );
};

export default DefaultLayout;
