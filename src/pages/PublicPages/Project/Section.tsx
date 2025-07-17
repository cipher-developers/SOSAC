import banner_img from "../../../assets/Project_img/1.png";
import sec_img from "../../../assets/Project_img/8.png";
const Section = () => {
  return (
    <>
      <div className="relative h-64 md:h-80">
        <img
          alt="Person planting a small tree in rich brown soil"
          className="w-full h-full object-cover"
          src={banner_img}
        />
        <div className="absolute inset-0  bg-opacity-50 flex flex-col justify-center items-center">
          <h1 className="text-white text-5xl md:text-6xl font-bold tracking-wider">
            Projects
          </h1>
          <div className="flex items-center text-white mt-4 text-sm">
            <a className="hover:text-gray-300" href="#">
              HOME
            </a>
            <span className="mx-2">&gt;</span>
            <span className="text-gray-300">Projects</span>
            <span className="mx-2">&gt;</span>
            <span className="text-gray-300">Water For Life</span>
          </div>
        </div>
      </div>
      <div className="w-[80%] m-auto mx-auto p-4">
        <header className="text-center my-8">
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
    </>
  );
};

export default Section;
