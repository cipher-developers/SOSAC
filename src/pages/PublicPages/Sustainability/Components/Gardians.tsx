import image from "@/assets/Sustainability/men-picture1.png";

const Gardians = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full mt-[50px] md:mt-[80px] lg:mt-[110px] pt-[50px] bg-[#292E25]">
      <p className="md:mt-4 text-lg font-bold  md:text-[54px]  w-[80%] font-['Averia'] text-[#CBAF7C] text-center">
        Guardians of the
        <span className="text-[#CE9B33]"> Boswellia – Ethics </span> <br />{" "}
        Woven into Every Drop
      </p>
      <img src={image} alt="" className="mt-5 md:w-[80%] md:mt-12 mb-4" />
    </div>
  );
};
export default Gardians;
