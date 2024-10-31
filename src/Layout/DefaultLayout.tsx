import { ReactNode } from "react";
import Sidebar from "../components/Sidebar/Sidebar";
import { Outlet } from "react-router-dom";

const DefaultLayout: React.FC<{ children?: ReactNode }> = ({ children }) => {
  return (
    <div className="bg-white">
      {/* <!-- ===== Page Wrapper Start ===== --> */}

      <div className="flex ">
        {/* <!-- ===== Sidebar Start ===== --> */}
        <Sidebar />

        {/* <!-- ===== Content Area Start ===== --> */}
        <div className="flex-1 ml-[17rem] bg-[#FBF8F4] min-h-screen">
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
