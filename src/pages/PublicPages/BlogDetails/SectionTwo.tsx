import fb_img from "../../../assets/Blog-details_img/link.png";
import twitter_img from "../../../assets/Blog-details_img/link (1).png";
import insta_img from "../../../assets/Blog-details_img/link (2).png";
import youtube_img from "../../../assets/Blog-details_img/link (3).png";
import Markdown from "react-markdown";
// import Personimg from "@/assets/Blog-details_img/A harvester carefully collecting resin from a Boswellia tree in a sunlit forest, surrounded by vibrant green foliage..png";
// import machine_image from "@/assets/Blog-details_img/A panoramic view of Boswellia trees bathed in golden sunlight with a harvester collecting resin in the foreground..png";

const SectionTwo = ({ blogs }: any) => {
  console.log(blogs);
  return (
    <>
      <div className="w-full  bg-[#292E25] ">
        <div className="lg:w-[1280px] w-screen  pb-10   m-auto pt-10">
          <div className="gap-3 flex flex-col px-6">
            <p className="text-[20px] font-['Figtree']  font-[500] text-white">
              The air in Puntland’s forests is thick with the earthy scent of
              Boswellia bark as harvesters begin their day before sunrise...
            </p>
            <p className="text-[16px] font-['Figtree'] pb-1 font-[400] text-white">
              In the arid highlands of Puntland, Somalia, where the Boswellia
              trees stretch toward the sky like ancient sentinels, harvesters
              begin their sacred work. This is where Lubaan Roots begins – with
              the hands that carefully extract resin, the voices that carry
              generations of wisdom, and the land that gives this ‘liquid gold’
              its soul.
            </p>
            <p className="text-[16px] font-['Figtree'] pb-1 font-[400] text-white">
              Before dawn breaks, harvesters like Abdirahman trek into the
              forests, their curved mingaf knives glinting in the first light.
              The cuts must be precise – deep enough to release the resin, but
              never deep enough to harm the tree. It’s a dance of patience and
              respect, passed down through families for centuries. Each
              tear-shaped droplet of resin carries the terroir of Somalia’s soil
              and the stories of those who gather it.
            </p>
            {/* <div className="w-full flex flex-col gap-10">
              Top Section: Quote and Image/Info
              <p className="text-[#CBAF7C] text-[24px] md:text-[32px] lg:text-[37px] font-['Averia'] font-[700] leading-tight">
                {blogs.Quote}
              </p>
              <div className="flex flex-col px-6 lg:flex-row gap-8">
                Left: Quote and Main Image
                <div className="flex-1 flex flex-col gap-4">
                  <img
                    src={
                      import.meta.env.VITE_APP_API_BASE_URL +
                      blogs.blogdetail1.url
                    }
                    alt="Harvester"
                    className="rounded-2xl w-screen h-[220px] md:h-[650px] lg:h-[340px] object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col gap-8 justify-between">
                  <div>
                    <p className="text-[#CBAF7C] text-[20px] md:text-[28px] font-[400] font-['Averia'] mb-2">
                      Guardians of the Trees
                    </p>
                    <p className="text-white text-[14px] font-[400] font-['Figtree']">
                      The harvesters use traditional knives, timing their taps
                      to ensure the trees are not overburdened. Each cut is
                      precise, following ancestral ethics. No tree is
                      over-tapped; harvesters follow ancestral rules to ensure
                      sustainability. The 5-step harvesting cycle is a testament
                      to their dedication.
                    </p>
                  </div>
                  <div>
                    <p className="text-[#CBAF7C] text-[20px] md:text-[24px] font-bold font-['Averia'] mb-2">
                      Sustainability
                    </p>
                    <p className="text-white text-[15px] font-['Figtree']">
                      Every Lubaan Roots bottle carries an unspoken promise: no
                      tree dies for our oil. Harvesters follow strict ancestral
                      rules – tapping each Boswellia only once per season,
                      leaving healing periods between cuts. This isn’t just
                      sustainability; it’s a covenant with the land, written in
                      resin and respect.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col px-6 lg:flex-row gap-8">
                <div className="flex-1 flex flex-col gap-4">
                  <p className="text-[18px] md:text-[24px] font-[700] text-white font-['Averia']">
                    Puntland’s Frankincense: The Sacred Resin of Somalia
                  </p>
                  <div className="text-white font-[400] text-[14px] font-['Figtree']">
                    <b className="text-[#CBAF7C] font-[400]">
                      A Treasure Born from Harsh Beauty
                    </b>
                    <br />
                    In the rocky plateaus and arid valleys of Puntland, Somalia,
                    the Boswellia carterii trees grow stubbornly, their twisted
                    roots gripping the limestone soil. This unforgiving
                    landscape—where temperatures soar and rains are scarce—gives
                    birth to some of the world’s most prized frankincense: resin
                    that burns sweeter, richer, and more spiritually potent than
                    any other.
                    <br />
                    <br />
                    <b className="text-[#CBAF7C] font-[400]">
                      The Harvest: A Ritual of Patience
                    </b>
                    <br />
                    For over 5,000 years, Somali harvesters have followed the
                    same sacred ritual:
                    <br />
                    • Pre-dawn climbs: Harvesters scale the trees in the cool
                    morning hours, using hand-forged mingaf knives.
                    <br />
                    • Precision cuts: Tiny incisions are made in the bark, just
                    deep enough to weep resin without harming the tree.
                    <br />• The wait: It takes weeks for the sap to harden into
                    “tears”—amber droplets glistening like desert gold.
                  </div>
                </div>
                <div className="flex-1 flex flex-col gap-4">
                  <img
                    src={
                      import.meta.env.VITE_APP_API_BASE_URL +
                      blogs.blogdetail2.url
                    }
                    alt="Boswellia trees"
                    className="rounded-2xl w-screen h-[180px] md:h-auto lg:w-[628px] lg:h-[380px] object-cover"
                  />
                </div>
              </div>
            </div> */}
            <div className="w-full flex flex-col gap-5">
              <Markdown
                components={{
                  h1: ({ node, ...props }) => (
                    <h1
                      className="text-[#CBAF7C] text-[24px] md:text-[32px] lg:text-[37px] font-['Averia'] font-[700] leading-tight"
                      {...props}
                    />
                  ),
                  h2: ({ node, ...props }) => (
                    <h2
                      className="text-[#CBAF7C] text-[20px] md:text-[28px] font-[400] font-['Averia'] "
                      {...props}
                    />
                  ),
                  h3: ({ node, ...props }) => (
                    <h2
                      className="text-[#CBAF7C] text-[20px] md:text-[28px] font-[400] font-['Averia'] "
                      {...props}
                    />
                  ),
                  h4: ({ node, ...props }) => (
                    <h2
                      className="text-[#CBAF7C] text-[20px] md:text-[28px] font-[400] font-['Averia'] "
                      {...props}
                    />
                  ),
                  h5: ({ node, ...props }) => (
                    <h2
                      className="text-[#CBAF7C] text-[20px] md:text-[28px] font-[400] font-['Averia'] "
                      {...props}
                    />
                  ),
                  h6: ({ node, ...props }) => (
                    <h2
                      className="text-[#CBAF7C] text-[20px] md:text-[28px] font-[400] font-['Averia'] "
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
                {blogs.RichText}
              </Markdown>
            </div>
          </div>
        </div>
        <div
          className="
            bg-[#794316] w-screen lg:w-[1280px] rounded-2xl h-auto m-auto flex flex-col
            max-w-full p-5 gap-4
            md:flex-col md:gap-4
            lg:flex-row lg:justify-between lg:items-center lg:h-[64px] lg:gap-0
          "
        >
          {/* First line: Buttons */}
          <div className="flex gap-3 justify-center items-center flex-wrap w-full">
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
          {/* Second line: Social media */}
          <div className="flex gap-3 justify-center items-center flex-wrap w-full">
            <p className="text-white">Share this:</p>
            <img src={fb_img} alt="Facebook" />
            <img src={twitter_img} alt="Twitter" />
            <img src={insta_img} alt="Instagram" />
            <img src={youtube_img} alt="YouTube" />
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionTwo;
