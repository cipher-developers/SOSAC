// import mapBackground from "../../../assets/About_img/mapBackground.svg";

const SectionSix = () => {
  return (
    <>
      <div className="w-[80%] mx-auto">
        <div className="relative rounded-xl overflow-hidden h-[300px]">
          <img
            alt="A person in a green shirt planting a small tree in reddish-brown soil. The shirt has text 'SOSAC SOMALI' on it."
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJO-_j_2zhvjdSoXz12aS8FtOeYbXf-Fg2M85YTUhizsPvegTHidrKzl_P5OSbYPjYod--vWwSRAKwWjqwDDnIAumibrvBqG-d0y3jZCTmiGKfEthJKaHqpozOTOIcgnOx1Ni3B1ya3oelkFOH-iOsAaZyw0lb0PI4XPKU-41a97PVby-HbJAxarn8vgnfoYDwySlRdM_ufLjjNGoW2V8CYAF2G_PVM1CBUAfFB_CXBeqRrycPj8zDeLJ3rI536SwhdU8QG9rTtL8"
          />
          <div className="absolute inset-0  bg-opacity-30 flex flex-col items-center justify-center text-white text-center p-4">
            <h1 className="text-3xl font-bold leading-tight">
              Change a Life with
              <br />
              Just One Click
            </h1>
            <div className="w-48 h-px bg-blue-400 my-4" />
            <p className="text-sm">
              100% of your donation funds direct community projects in Somalia
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionSix;
