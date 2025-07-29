import { useEffect, useState } from "react";
import Markdown from "react-markdown";
import { useParams } from "react-router-dom";
import fst_img from "../../../assets/DetailsImg/1.png";
import { toast } from "react-toastify";
import { News1, News1Service } from "@generated/index";

const Section = () => {
  const { documentId } = useParams();
  const newID = documentId;
  console.log(newID);
  const [news, setNews] = useState<News1 | undefined>(undefined);

  useEffect(() => {
    if (documentId) {
      // @ts-ignore
      News1Service.getNews2Id(newID)
        .then((el) => {
          if (el) {
            setNews(el);
          }
        })
        .catch(() => toast.error("Failed to fetch product"));
    } else {
      toast.error("Could not find document id");
    }
  }, [documentId]);
  return (
    <>
      <img src={fst_img} alt="" className="w-[80%] m-auto rounded-2xl h-120" />

      <div className="container mx-auto p-6">
        <h1 className="text-4xl font-bold mb-4">
          {/* Harvest-Artists Project Boosts Crop Yields by 60% */}
          {/* {news?.NewsDetails} */}
          <Markdown
            components={{
              h1: ({ node, ...props }) => (
                <h1
                  className="text-black text-[24px] mt-5 md:text-[32px] lg:text-[37px] font-[Helvetica] font-[700] leading-tight"
                  {...props}
                />
              ),
              h2: ({ node, ...props }) => (
                <h2
                  className="text-black mt-10 text-[20px] md:text-[28px] font-[400] font-[Helvetica] "
                  {...props}
                />
              ),
              h3: ({ node, ...props }) => (
                <h2
                  className="text-black text-[20px] md:text-[28px] font-[400] font-[Helvetica] "
                  {...props}
                />
              ),
              h4: ({ node, ...props }) => (
                <h2
                  className="text-black text-[20px] md:text-[28px] font-[400] font-[Helvetica] "
                  {...props}
                />
              ),
              h5: ({ node, ...props }) => (
                <h2
                  className="text-black text-[20px] md:text-[28px] font-[500]   font-[Helvetica] "
                  {...props}
                />
              ),
              h6: ({ node, ...props }) => (
                <h2
                  className="text-[#333333] mb-10  text-[15px] md:text-[20px] mt-5 font-[50] font-[Helvetica] "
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
                  className="rounded-lg shadow-md my-4 w-full max-w-[600px]"
                  alt=""
                  {...props}
                />
              ),
            }}
          >
            {news?.data?.NewsDetails}
          </Markdown>
        </h1>
        <div className="text-gray-500 mb-6">
          {/* <p>Agriculture</p>
          <p>January 2025</p> */}
        </div>
        <div className="mb-8">
          {/* <h2 className="text-2xl font-bold mb-3">Key Impact Summary</h2> */}
          {/* <p className="text-gray-700 leading-relaxed">
            ✅ 60% average increase in crop yields for 120+ farming families'n💧
            Drought-resistant techniques adopted in 8 villages'n🤝 Trained 45
            local farmers as 'Harvest-Artists' trainers
          </p> */}
        </div>
        <div className="mb-8">
          {/* <h2 className="text-2xl font-bold mb-3">The Challenge</h2> */}
          {/* <p className="text-gray-700 leading-relaxed">
            In 2023, erratic rainfall and outdated farming methods left Bay
            Region families with harvests too small to feed their households,
            let alone sell at markets.
          </p> */}
        </div>
        <div className="mb-8">
          {/* <h2 className="text-3xl font-bold">
            Empowering Somali farmers with innovative agricultural practices to
            enhance{" "}
            <span className="text-green-600">
              productivity, resilience, and food security.
            </span>
          </h2> */}
        </div>
        <div className="space-y-4 text-gray-700">
          {/* <ul className="list-disc list-inside space-y-2">
            <li>
              Cover Cropping: Use of grass/legume cover crops to improve soil
              organic carbon and reduce erosion. No-Tillage Practices: Minimizes
              soil disturbance, preserving moisture and reducing GHG emissions.
              Crop Rotation: Integration of legumes (e.g., peanut, soybean) to
              enhance soil nitrogen and break pest cycles
            </li>
            <li>
              Water Conservation: Drought-tolerant crop varieties and efficient
              irrigation systems (e.g., sensor-based automated irrigation).
              Carbon Sequestration: Practices like residue retention increase
              soil carbon stocks by 8% over 6 years.
            </li>
            <li>
              Workshops: On-site training in sustainable practices and yield
              monitoring. Digital Tools: Satellite-based crop health monitoring
              (e.g., Farmonaut's NDVI imaging) for data-driven decisions
            </li>
            <li>
              Workshops: On-site training in sustainable practices and yield
              monitoring. Digital Tools: Satellite-based crop health monitoring
              (e.g., Farmonaut's NDVI imaging) for data-driven decisions
            </li>
          </ul> */}
        </div>
        <div className="mt-8 space-y-4 text-gray-700">
          {/* <ul className="list-disc list-inside space-y-4">
            <li>
              <span className="font-bold">Yield Increase:</span> 60% higher crop
              output (e.g., maize, sorghum) compared to conventional methods.
            </li>
            <li>
              <span className="font-bold">Environmental Benefits:</span>
              <ul className="list-disc list-inside ml-6 mt-2 space-y-2">
                <li>
                  39% reduction in N₂O emissions from legume-integrated
                  rotations.
                </li>
                <li>88% improved GHG balance via carbon sequestration.</li>
              </ul>
            </li>
            <li>
              <span className="font-bold">Economic Gains:</span>
              <ul className="list-disc list-inside ml-6 mt-2 space-y-2">
                <li>
                  20% higher farmer income due to reduced input costs and
                  premium prices for sustainable produce
                </li>
              </ul>
            </li>
          </ul> */}
        </div>
      </div>
    </>
  );
};

export default Section;
