import React, { useEffect, useState } from "react";
import { ProjectService, Project } from "@generated/index";
import { toast } from "react-toastify";

const Sectiontwo = () => {
  const [projects, setProjects] = React.useState<Project[]>([]);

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
        }
      })
      .catch(() => toast.error("Failed to fetch projects"));
  }, []);

  console.log(projects);

  return (
    <>
      <div>
        <header className="text-center my-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Transforming Lives Through
          </h1>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Direct Action in Somalia
          </h2>
          <p className="text-gray-600">
            An agricultural initiative empowering Somali farmers with
            sustainable practices.
          </p>
        </header>
      </div>
      <div className="w-[80%] mx-auto py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {projects?.map((item, index) => {
            // Optional logic for layout style
            const isTall = index === 0 || index === 5;
            const isWide = index === 3;

            return (
              <div
                key={index}
                className={`relative ${isTall ? "row-span-2" : ""} ${
                  isWide ? "col-span-2" : ""
                }`}
              >
                <img
                  src={import.meta.env.VITE_APP_API_BASE_URL + item?.Photo?.url}
                  alt={item?.Title || "Project Image"}
                  className="w-full h-full object-cover rounded-lg"
                />
                <div className="absolute bottom-2 left-2 text-white px-2 py-1 text-sm rounded">
                  <p className="font-bold">{item?.Title}</p>
                  <p>{item?.Paragraph}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Sectiontwo;
