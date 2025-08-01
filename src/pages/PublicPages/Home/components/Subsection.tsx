import { useEffect, useState } from "react";
import { ProjectService, Project } from "@generated/index";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const Sub_section = () => {
  const [project, setProject] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ProjectService.getProjects(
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
        if (response.data?.length) {
          setProject(response.data);
          setLoading(false);
        }
      })
      .catch(() => toast.error("Failed to fetch products"));
  }, []);

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className=" pt-2">
          <div className="flex justify-between items-start flex-wrap">
            <div className="w-full md:w-1/2 mb-6 md:mb-0">
              <h1 className="text-6xl font-bold text-gray-800">
                Featured Project
              </h1>
              <h2 className="text-6xl font-light text-gray-500">Spotlight</h2>
            </div>
            <div className="w-full md:w-1/3 md:text-left m-auto">
              <p className="text-gray-600 mb-4 max-w-md">
                An agricultural initiative empowering Somali farmers with
                sustainable practices.
              </p>
              <Link
                className="inline-flex items-center w-[200px] m-auto justify-center bg-[#D5C0A9]  text-gray-800 font-[Helvetica] py-3 px-6 rounded-full shadow-lg hover:shadow-[#c2ac97]/60 transition duration-300"
                to="/projects"
              >
                View More
                <svg
                  aria-hidden="true"
                  className="ml-2 -mr-1 h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    clipRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    fillRule="evenodd"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mt-12 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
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
            : project?.map((item, index) => (
                <div
                  key={index}
                  className={`group relative rounded-2xl overflow-hidden col-span-1 ${
                    index === 1
                      ? "lg:row-span-2 lg:col-span-1"
                      : "lg:row-span-1"
                  }`}
                >
                  <img
                    alt={item.Title || "Project Image"}
                    className="w-full h-full object-cover transition duration-300 ease-in-out group-hover:blur-sm group-hover:brightness-75 cursor-pointer"
                    src={
                      import.meta.env.VITE_APP_API_BASE_URL + item?.Photo?.url
                    }
                  />

                  {/* Hover circle with arrow in center */}
                  <div className="absolute  inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Link
                      to={`/project/${item?.documentId}`}
                      className="w-20 h-20 bg-[#d5c0a955] z-10  hover:bg-[#997455] backdrop-blur-sm rounded-full flex items-center justify-center border border-[#997455] border-opacity-30 transition-colors duration-300 cursor-pointer"
                    >
                      <svg
                        className="h-10 w-10 stroke-white"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 12h14m-7-7l7 7-7 7"
                        />
                      </svg>
                    </Link>
                  </div>

                  {/* Bottom text content */}
                  <div className="absolute inset-0 bg-opacity-30 flex flex-col justify-end p-6">
                    <h3 className="text-white text-2xl font-bold text-shadow-custom">
                      {item?.Title}
                    </h3>
                    <p className="text-white text-sm text-shadow-custom mt-1">
                      {item?.Paragraph || item?.Title}
                    </p>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </>
  );
};

export default Sub_section;
