// import imageDiv from "../../../assets/About_img/imageDiv.svg";
import about_banner from "../../../assets/About_img/about-2.png";

const SectionFour = () => {
  return (
    <>
      <div className=" w-[80%] m-auto p-6">
        <header className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            From Idea to Impact
          </h1>
        </header>
        <main>
          <p className="text-gray-600 text-center mb-6">
            Founded in 2005, SOSAC began as a response to the drought crisis.
            Today, we've grown into a trusted partner for donors and
            communities, with projects spanning 7 regions of Somalia.
          </p>
          <div className="rounded-2xl w-full overflow-hidden shadow-lg">
            <img
              alt="A group of smiling Somali people working together outdoors."
              className="w-full lg:h-[756px] sm:h-[341px] md:h-[400px] object-cover "
              src={about_banner}
            />
          </div>
        </main>
      </div>
    </>
  );
};

export default SectionFour;
