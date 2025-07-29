import { useEffect, useState } from "react";
import { RecentNewsUpdate, RecentNewsUpdateService } from "@generated/index";
import arrow_right from "../../../assets/Dashboard/arrow-right.png";
import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const Sectiontwo = () => {
  const [recentnews, setRecentNews] = useState<RecentNewsUpdate[]>([]);
  const [loading, setLoading] = useState(true);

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
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching news:", error);
      });
  }, []);
  return (
    <>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Related Updates</h2>
          <Link
            className="text-sm font-medium text-gray-600 hover:text-gray-900 flex items-center"
            to="/newsupdates"
          >
            See all
            <span className="material-icons ml-1">
              <img src={arrow_right} alt="" />
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {loading
            ? Array(4)
                .fill()
                .map((_, index) => (
                  <div key={index} className="p-4  rounded shadow">
                    <Skeleton height={150} /> {/* image placeholder */}
                    <Skeleton height={20} width="80%" className="mt-2" />
                    <Skeleton height={15} width="60%" />
                  </div>
                ))
            : recentnews.slice(0, 4).map((item, index) => (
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

export default Sectiontwo;
