import fb_img from "../../../assets/Blog-details_img/link.png";
import twitter_img from "../../../assets/Blog-details_img/link (1).png";
import insta_img from "../../../assets/Blog-details_img/link (2).png";
import youtube_img from "../../../assets/Blog-details_img/link (3).png";

const SectionTwo = ({ blogs }) => {
  console.log(blogs);

  return (
    <>
      <div className="w-full  bg-[#292E25] ">
        <div className="w-[1280px]  pb-10   m-auto pt-10">
          <div className="gap-3 flex flex-col">
            <p className="text-[20px] text-white/80">
              The air in Puntland’s forests is thick with the earthy scent of
              Boswellia bark as harvesters begin their day before sunrise...
            </p>
            <p className="text-[16px] text-white/60">
              In the arid highlands of Puntland, Somalia, where the Boswellia
              trees stretch toward the sky like ancient sentinels, harvesters
              begin their sacred work. This is where Lubaan Roots begins – with
              the hands that carefully extract resin, the voices that carry
              generations of wisdom, and the land that gives this ‘liquid gold’
              its soul.
            </p>
            <p className="text-[16px] text-white/60">
              Before dawn breaks, harvesters like Abdirahman trek into the
              forests, their curved mingaf knives glinting in the first light.
              The cuts must be precise – deep enough to release the resin, but
              never deep enough to harm the tree. It’s a dance of patience and
              respect, passed down through families for centuries. Each
              tear-shaped droplet of resin carries the terroir of Somalia’s soil
              and the stories of those who gather it.
            </p>
            {/* <p className="text-[#CBAF7C] text-[37px] w-[70vh]">
              {blogs?.Body.map((el: any, index: number) => (
                <div key={index}>
                  <p>{el.QuoteBody}</p>
                  <div className="flex gap-10">
                    <div className="flex gap-4">
                      <img
                        key={index}
                        // src={"http://localhost:1337" + el.blogdetail1.url}
                        className="w-40 h-auto object-cover border rounded"
                      />
                    </div>
                    <div className="flex flex-col gap-5">
                      <p className="text-[28px] text-[#CBAF7C]">
                        {el.ParagraphTitle}
                      </p>
                      <p className="text-[14px] text-white">
                        {el.ParagraphBody}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </p> */}

            {/* {blogs?.Body.map((el: any, index: number) => (
              <div key={index} className="w-[90%] mx-auto my-10">
                <div className="flex flex-col md:flex-row items-center gap-6 bg-[#292E25] p-6 rounded-lg">
                  <div className="flex-1">
                    <img
                      src={"http://localhost:1337" + blogs.blogdetail1?.url}
                      className="w-[300px] h-[300px] max-w-sm object-cover rounded-lg border"
                    />
                  </div>

                  <div className="flex flex-col gap-5 flex-1">
                    <p className="text-[28px] text-[#CBAF7C]">
                      {el.ParagraphTitle}
                    </p>
                    <p className="text-[14px] text-white">{el.ParagraphBody}</p>
                  </div>
                </div>
              </div>
            ))} */}
          </div>
        </div>

        <div className=" bg-[#794316] w-[1280px] rounded-2xl  h-[64px] m-auto flex justify-between p-5">
          <div className="flex gap-3 justify-center items-center ">
            <button className="bg-[#CBAF7C] text-[#794316] text-[14px] w-[105px] h-[32px] rounded-1xl">
              Reprehe
            </button>
            <button className="bg-[#CBAF7C] text-[#794316] text-[14px] w-[105px] h-[32px] rounded-1xl">
              dolore
            </button>
            <button className="bg-[#CBAF7C] text-[#794316] text-[14px] w-[105px] h-[32px] rounded-1xl">
              irure{" "}
            </button>
            <button className="bg-[#CBAF7C] text-[#794316] text-[14px] w-[105px] h-[32px] rounded-1xl">
              officia
            </button>
            <button className="bg-[#CBAF7C] text-[#794316] text-[14px] w-[105px] h-[32px] rounded-1xl">
              pariatur
            </button>
          </div>
          <div className="flex gap-3 justify-center items-center">
            <p className="text-white">Share this:</p>
            <img src={fb_img} alt="" />
            <img src={twitter_img} alt="" />
            <img src={insta_img} alt="" />
            <img src={youtube_img} alt="" />
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionTwo;
