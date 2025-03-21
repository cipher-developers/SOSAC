import React, { useContext } from "react";
import { GlobalContext } from "../../Context/Context";

const Breadcrumb = () => {
  const { user } = useContext(GlobalContext);

  return (
    <div className="w-[20%]">
      <p className="text-[12px]"> Pages / Dashboard</p>
      <span className="text-[14px] font-bold">Pages</span>
    </div>
  );
};

export default Breadcrumb;
