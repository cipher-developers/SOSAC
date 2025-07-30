import header_shop_arrow from "../../../../assets/Dashboard/arrow-right.png";
import { useEffect, useState } from "react";
import { News1, News1Service } from "@generated/index";
import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const ThirdSubsection = () => {
  const [news, setNews] = useState<News1[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(true);

  const itemsPerPage = 3;

  useEffect(() => {
    News1Service.getNews2(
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
        setNews(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching news:", error);
      });
  }, []);

  const handleNext = () => {
    if ((currentPage + 1) * itemsPerPage < news.length) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const paginatedNews = news.slice(
    currentPage * itemsPerPage,
    currentPage * itemsPerPage + itemsPerPage
  );

  console.log(news);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex justify-between items-start mb-12">
        <div>
          <p className="text-sm font-medium font-[Helvetica] text-gray-500 mb-2">
            — News
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Latest News &amp; <br /> Updates
          </h1>
        </div>
        {/* Arrows for desktop */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full hover:bg-[#997455] bg-white border border-[#997455] flex items-center justify-center disabled:opacity-50"
            disabled={currentPage === 0}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-[#997455] hover:text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full hover:bg-[#997455] bg-white border border-[#997455] flex items-center justify-center disabled:opacity-50"
            disabled={(currentPage + 1) * itemsPerPage >= news.length}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-[#997455] hover:text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
          : paginatedNews.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden flex flex-col"
              >
                <img
                  alt="Card Image"
                  className="w-full h-56 object-cover"
                  src={
                    import.meta.env.VITE_APP_API_BASE_URL + item?.NewsPhoto?.url
                  }
                />
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-[Helvetica] text-gray-800 mb-2">
                    {item?.Title}
                  </h3>
                  <p className="text-gray-600 mb-4 flex-grow">
                    {item?.Paragraph}
                  </p>
                  <Link
                    to={`details/${item?.documentId}`}
                    className="inline-flex w-[40%] items-center text-sm font-[Helvetica] text-gray-700 border border-gray-300 rounded-full px-4 py-2 hover:bg-gray-100 transition mt-auto"
                  >
                    <img
                      src={header_shop_arrow}
                      alt="arrow"
                      className="mr-2 w-4 h-4"
                    />
                    Read More
                  </Link>
                </div>
              </div>
            ))}
      </div>

      {/* Arrows for mobile */}
      <div className="flex md:hidden items-center gap-3 mt-8 justify-center">
        <button
          onClick={handlePrev}
          className="w-10 h-10 rounded-full hover:bg-[#997455] bg-white border border-[#997455] flex items-center justify-center disabled:opacity-50"
          disabled={currentPage === 0}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-[#997455] hover:text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <button
          onClick={handleNext}
          className="w-10 h-10 rounded-full hover:bg-[#997455] bg-white border border-[#997455] flex items-center justify-center disabled:opacity-50"
          disabled={(currentPage + 1) * itemsPerPage >= news.length}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-[#997455] hover:text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ThirdSubsection;
