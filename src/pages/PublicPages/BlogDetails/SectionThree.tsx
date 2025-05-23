import blog_1 from "../../../assets/Blog_img/blog_1.png";

const SectionThree = () => {
  const relatedProduct = [
    {
      img: blog_1,
      title: "5 Science-Backed Benefits of Frankincense Essential Oil",
      aritcal: "Wellness",
      data: "October 10, 2023",
    },
    {
      img: blog_1,
      title: "5 Science-Backed Benefits of Frankincense Essential Oil",
      aritcal: "Wellness",
      data: "October 10, 2023",
    },
    {
      img: blog_1,
      title: "5 Science-Backed Benefits of Frankincense Essential Oil",
      aritcal: "Wellness",
      data: "October 10, 2023",
    },
    {
      img: blog_1,
      title: "5 Science-Backed Benefits of Frankincense Essential Oil",
      aritcal: "Wellness",
      data: "October 10, 2023",
    },
  ];
  return (
    <>
      <div className="bg-[#292E25] w-full pb-10">
        <div className="w-[80%] h-full flex flex-col items-center justify-center mx-auto pt-[40px] ">
          <div className="w-full flex justify-center px-4 py-12">
            <div className="text-center max-w-[867px]">
              <p className="text-[48px] md:text-[36px] text-[#CBAF7C] font-['Averia'] font-[400]">
                Related
                <span className="text-[#CE9B33] "> Topics</span>
              </p>
            </div>
          </div>
          <div className="w-full px-4">
            <div
              className="
                grid 
                grid-cols-2
                md:grid-cols-2
                lg:grid-cols-4
                gap-5
                mx-auto
              "
            >
              {relatedProduct.map((data, index) => {
                return (
                  <div
                    key={index}
                    className="w-full h-[333px] flex flex-col gap-5"
                  >
                    <img
                      src={data.img}
                      alt=""
                      className="w-[296px] h-[225px] object-cover rounded-2xl"
                    />
                    <div className="flex flex-col gap-2">
                      <p className="text-[17px] text-white font-['Averia'] font-[400]">
                        {data.title}
                      </p>
                      <p className="text-[#CE9B33] font-['Figtree'] font-[500] text-[13px]">
                        {data.aritcal}
                      </p>
                      <p className="text-white/60 font-['Figtree'] font-[400] text-[13px]">
                        {data.data}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionThree;