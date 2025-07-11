import banner_img from "../../../assets/About_img/banner.png";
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
            Terms & Condition{" "}
          </h1>
          <div className="flex items-center text-white mt-4 text-sm">
            <a className="hover:text-gray-300" href="#">
              HOME
            </a>
            <span className="mx-2">&gt;</span>
            <span className="text-gray-300">Terms & Condition</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Section;
