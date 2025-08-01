import { useEffect, useState } from "react";
import sec_img from "../../../assets/Project_img/8.png";
import Markdown from "react-markdown";

import right_arrow from "../../../assets/Dashboard/arrow-right.png";
import fst from "../../../assets/Project_img/3.png";
import sec from "../../../assets/Project_img/4.png";
import dot_img from "../../../assets/Project_img/dot.png";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { Project, ProjectService } from "@generated/index";
const Sectiontwo = () => {
  const { documentId } = useParams();
  const newID = documentId;
  console.log(newID);
  const [project, setProject] = useState<Project[]>([]);

  useEffect(() => {
    if (documentId) {
      // @ts-ignore
      ProjectService.getProjectsId(newID)
        .then((response) => {
          if (response) {
            setProject(response);
          }
        })
        .catch(() => toast.error("Failed to fetch product"));
    } else {
      toast.error("Could not find document id");
    }
  }, [documentId]);

  console.log(project);

  return (
    <>
      <div className="w-[80%] m-auto mx-auto p-4">
        {/* <header className="text-center my-8">
          <h1 className="text-4xl font-bold text-gray-900">
            Water for Life: Sustainable
          </h1>
          <h2 className="text-3xl text-yellow-700 italic">
            Water Access in Somalia
          </h2>
        </header>
        <main>
          <div className="mb-8">
            <img
              alt="Hands cupping water from a tap into an orange bucket."
              className="w-[70%] h-[40vh] object-cover rounded-lg mx-auto"
              src={sec_img}
            />
          </div>
          <p className="text-base text-gray-700 w-[50%] m-auto leading-relaxed text-center">
            The water crisis in Somalia is dire, with many communities suffering
            from prolonged droughts. <span className="font-bold">SOSAC</span>{" "}
            addresses this by constructing wells, implementing rainwater
            harvesting systems, and providing hygiene education. Our long-term
            goal is to ensure sustainability and community ownership of these
            resources.
          </p>
        </main>
      </div>
      <div className="container mx-auto p-6">
        <div className="bg-white  overflow-hidden mb-8">
          <div className="md:flex md:flex-row-reverse">
            <div className="md:w-1/2">
              <img
                alt="Dry cracked riverbed stretching into the distance"
                className="w-full h-full object-cover rounded-3xl shadow-lg"
                src={fst}
              />
            </div>
            <div className="p-8 md:p-12 md:w-1/2 flex flex-col justify-center">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                Critical Need
              </h2>
              <p className="text-gray-600 mb-6">
                The Need: Data on water scarcity in Somalia, including UN
                statistics and drought maps, highlight the urgent need for clean
                water solutions.
              </p>
              <a
                className="inline-flex items-center justify-center w-[300px] px-6 py-3 bg-[#D5C0A9] text-gray-800 font-medium rounded-full shadow-lg hover:shadow-[#c2ac97]/60 transition duration-300"
                href="#"
              >
                Donate Now
                <span className="material-icons ml-2">
                  <img src={right_arrow} alt="" />
                </span>
              </a>
            </div>
          </div>
        </div>
        <div className="bg-white  overflow-hidden mb-8">
          <div className="md:flex">
            <div className="md:w-1/2">
              <img
                alt="Hands cupped under a spigot catching clean water pouring into an orange bucket"
                className="w-full h-full object-cover rounded-3xl shadow-lg"
                src={sec}
              />
            </div>
            <div className="p-8 md:p-12 md:w-1/2 flex flex-col justify-center">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                Our Solution
              </h2>
              <p className="text-gray-600 mb-6">
                Our Solution: We provide technical details on well depth,
                purification methods, and community training in hygiene and
                maintenance.
              </p>
              <a
                className="inline-flex items-center w-[300px] justify-center px-6 py-3 bg-[#D5C0A9] text-gray-800 font-medium rounded-full  shadow-lg hover:shadow-[#c2ac97]/60 transition duration-300"
                href="#"
              >
                Contact Us
                <span className="material-icons ml-2">
                  <img src={right_arrow} alt="" />
                </span>
              </a>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#99745512] p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-2">
              <p className="text-sm text-gray-500">Wells Built</p>
              <span className="material-icons text-gray-400">
                <img src={dot_img} alt="" />
              </span>
            </div>
            <p className="text-4xl font-bold text-gray-800">12</p>
            <p className="text-sm text-[#997455]">+20%</p>
          </div>
          <div className="bg-[#99745512] p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-2">
              <p className="text-sm text-gray-500">Beneficiaries</p>
              <span className="material-icons text-gray-400">
                {" "}
                <img src={dot_img} alt="" />
              </span>
            </div>
            <p className="text-4xl font-bold text-gray-800">5,000+</p>
            <p className="text-sm text-[#997455]">+30%</p>
          </div>
          <div className="bg-[#99745512] p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-2">
              <p className="text-sm text-gray-500">Regions Served</p>
              <span className="material-icons text-gray-400">
                {" "}
                <img src={dot_img} alt="" />
              </span>
            </div>
            <p className="text-4xl font-bold text-gray-800">3</p>
            <p className="text-sm text-[#997455]">+50%</p>
          </div>
          <div className="bg-[#99745512] p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-2">
              <p className="text-sm text-gray-500">Project Duration</p>
              <span className="material-icons text-gray-400">
                {" "}
                <img src={dot_img} alt="" />
              </span>
            </div>
            <p className="text-4xl font-bold text-gray-800">2021–Present</p>
            <p className="text-sm text-[#997455]">+100%</p>
          </div>
        </div>
      </div> */}
        <Markdown
          components={{
            h1: ({ node, ...props }) => (
              <h1
                className="text-black text-[24px] mt-5 md:text-[32px] max-w-[800px] text-center m-auto lg:text-[37px] font-[Helvetica] font-[700] leading-tight"
                {...props}
              />
            ),
            h2: ({ node, ...props }) => (
              <h2
                className="text-black mt-10 text-[20px] m-auto md:text-[28px] max-w-[800px] text-center font-[400] font-[Helvetica] "
                {...props}
              />
            ),
            h3: ({ node, ...props }) => (
              <h2
                className="text-black text-[20px] m-auto md:text-[28px] font-[400] text-center max-w-[800px] font-[Helvetica] "
                {...props}
              />
            ),
            h4: ({ node, ...props }) => (
              <h2
                className="text-black text-[20px] m-auto md:text-[28px] font-[400] text-center max-w-[800px] font-[Helvetica] "
                {...props}
              />
            ),
            h5: ({ node, ...props }) => (
              <h2
                className="text-black text-[20px] m-auto md:text-[28px] font-[500] text-center  max-w-[800px]  font-[Helvetica] "
                {...props}
              />
            ),
            h6: ({ node, ...props }) => (
              <h2
                className="text-[#333333] mb-10 m-auto text-[15px] md:text-[20px] text-center max-w-[800px] mt-5 font-[50] font-[Helvetica] "
                {...props}
              />
            ),
            p: ({ node, ...props }) => (
              <p
                className="text-white text-[14px] font-[400] font-['Figtree']"
                {...props}
              />
            ),
            img: ({ node, ...props }) => (
              <img
                className="rounded-lg shadow-md m-auto my-4 w-full max-w-[800px]"
                alt=""
                {...props}
              />
            ),
          }}
        >
          {project?.data?.projectdetail}
        </Markdown>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#99745512] p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-2">
              <p className="text-sm text-gray-500">Wells Built</p>
              <span className="material-icons text-gray-400">
                <img src={dot_img} alt="" />
              </span>
            </div>
            <p className="text-4xl font-bold text-gray-800">12</p>
            <p className="text-sm text-[#997455]">+20%</p>
          </div>
          <div className="bg-[#99745512] p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-2">
              <p className="text-sm text-gray-500">Beneficiaries</p>
              <span className="material-icons text-gray-400">
                {" "}
                <img src={dot_img} alt="" />
              </span>
            </div>
            <p className="text-4xl font-bold text-gray-800">5,000+</p>
            <p className="text-sm text-[#997455]">+30%</p>
          </div>
          <div className="bg-[#99745512] p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-2">
              <p className="text-sm text-gray-500">Regions Served</p>
              <span className="material-icons text-gray-400">
                {" "}
                <img src={dot_img} alt="" />
              </span>
            </div>
            <p className="text-4xl font-bold text-gray-800">3</p>
            <p className="text-sm text-[#997455]">+50%</p>
          </div>
          <div className="bg-[#99745512] p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-2">
              <p className="text-sm text-gray-500">Project Duration</p>
              <span className="material-icons text-gray-400">
                {" "}
                <img src={dot_img} alt="" />
              </span>
            </div>
            <p className="text-4xl font-bold text-gray-800">2021–Present</p>
            <p className="text-sm text-[#997455]">+100%</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sectiontwo;
