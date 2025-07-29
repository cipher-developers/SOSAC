import { useEffect, useState } from "react";

import { RecentNewsUpdate, RecentNewsUpdateService } from "@generated/index";

const Sectionthree = () => {
  const [recentnews, setRecentNews] = useState<RecentNewsUpdate[]>([]);

  useEffect(() => {
    RecentNewsUpdateService.getRecentNews(
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      "*"
    )
      .then((response) => {
        setRecentNews(response.data);
      })
      .catch((error) => {
        console.error("Error fetching news:", error);
      });
  }, []);

  console.log(recentnews);

  return (
    <>
      <div className="p-4 md:p-8 w-[80%] m-auto ">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          Recent Updates
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {recentnews?.map((item, index) => (
            <div key={index} className="mb-1">
              <img
                alt="Group of women celebrating around a new water well"
                className="w-full h-48 object-cover rounded-lg mb-4 shadow-md"
                src={import.meta.env.VITE_APP_API_BASE_URL + item.Img?.url}
              />
              <h2 className="font-bold text-lg text-gray-800 mb-1">
                {item.Title || "Update Title"}
              </h2>
              <p className="text-sm text-[#997455] font-medium">
                {item.Caterogy}
              </p>
              <p className="text-xs text-gray-500 mt-1">{item.Date}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Sectionthree;
