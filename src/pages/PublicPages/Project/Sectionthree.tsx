import React, { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

import { ProjectService, Project } from "@generated/index";
import { toast } from "react-toastify";

const Sectionthree = () => {
  const [projects, setProjects] = React.useState<Project[]>([]);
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
          setProjects(response.data);
          setLoading(false);
        }
      })
      .catch(() => toast.error("Failed to fetch projects"));
  }, []);

  console.log(projects);

  return (
    <>
      <div className="container mx-auto p-6 md:p-12">
        <header className="flex flex-col md:flex-row md:items-start md:justify-between mb-12">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h1 className="text-4xl font-bold mb-4">Progress</h1>
            <p className="text-lg text-gray-600">
              Interactive map showing well locations and a timeline with
              milestones, including '2023: 6 new wells completed'.
            </p>
          </div>
          <div className="md:w-1/3 text-left md:text-right">
            <p className="text-lg italic text-gray-700">
              "With each well, we are not just providing water, but giving life
              and hope to communities."
            </p>
            <p className="text-sm text-[#997455] mt-2">
              - Amina Farah, Project Coordinator
            </p>
          </div>
        </header>
        <section>
          <h2 className="text-3xl font-bold mb-8">Related Projects</h2>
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
              : projects?.map((item, index) => (
                  <div key={index} className="mb-1">
                    <img
                      alt="Group of women celebrating around a new water well"
                      className="w-full h-48 object-cover rounded-lg mb-4 shadow-md"
                      src={
                        import.meta.env.VITE_APP_API_BASE_URL + item.Photo?.url
                      }
                    />
                    <h2 className="font-bold text-lg text-gray-800 mb-1">
                      {item.Title || "Update Title"}
                    </h2>

                    <p className="text-xs text-gray-500 mt-1">Ongoing</p>
                  </div>
                ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default Sectionthree;
