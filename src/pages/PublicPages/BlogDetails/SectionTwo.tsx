import fst_img from "../../../assets/Blog-details_img/1st.png";
import fb_img from "../../../assets/Blog-details_img/link.png";
import twitter_img from "../../../assets/Blog-details_img/link (1).png";
import insta_img from "../../../assets/Blog-details_img/link (2).png";
import youtube_img from "../../../assets/Blog-details_img/link (3).png";

const SectionTwo = () => {
  return (
    <>
      <div className="w-full h-[165vh] bg-[#292E25] ">
        <div className="w-[1280px]    h-[150vh] m-auto pt-10">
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
            <p className="text-[#CBAF7C] text-[37px] w-[70vh]">
              ‘This resin feeds my family, but we must protect the trees.’
            </p>
            <div className="flex gap-10">
              <img
                src={fst_img}
                alt=""
                className="w-[650px] h-[441px] rounded-4xl"
              />
              <div className="flex flex-col gap-5">
                <p className="text-[28px] text-[#CBAF7C]">
                  Guardians of the Trees
                </p>
                <p className="text-[14px] text-white">
                  The harvesters use traditional knives, timing their taps to
                  ensure the trees are not overburdened. Each cut is precise,
                  following ancestral ethics. No tree is over-tapped; harvesters
                  follow ancestral rules to ensure sustainability. The 5-step
                  harvesting cycle is a testament to their dedication.
                </p>
                <p className="text-[28px] text-[#CBAF7C]">Sustainability</p>
                <p className="text-[14px] text-white">
                  Every Lubaan Roots bottle carries an unspoken promise: no tree
                  dies for our oil. Harvesters follow strict ancestral rules –
                  tapping each Boswellia only once per season, leaving healing
                  periods between cuts. This isn’t just sustainability; it’s a
                  covenant with the land, written in resin and respect.
                </p>
              </div>
            </div>
            <div className="flex gap-10">
              <div className="flex flex-col gap-5">
                <p className="text-white text-[24px]">
                  Puntland’s Frankincense: The Sacred Resin of Somalia
                </p>
                <p className="text-[28px] text-[#CBAF7C]">
                  A Treasure Born from Harsh Beauty
                </p>
                <p className="text-[14px] text-white">
                  In the rocky plateaus and arid valleys of Puntland, Somalia,
                  the Boswellia carterii trees grow stubbornly, their twisted
                  roots gripping the limestone soil. This unforgiving
                  landscape—where temperatures soar and rains are scarce—gives
                  birth to some of the world’s most prized frankincense: resin
                  that burns sweeter, richer, and more spiritually potent than
                  any other.
                </p>
                <p className="text-[28px] text-[#CBAF7C]">
                  The Harvest: A Ritual of Patience
                </p>
                <p className="text-[14px] text-white">
                  For over 5,000 years, Somali harvesters have followed the same
                  sacred ritual: Pre-dawn climbs: Harvesters scale the trees in
                  the cool morning hours, using hand-forged mingaf knives.
                  Precision cuts: Tiny incisions are made in the bark, just deep
                  enough to weep resin without harming the tree. The wait: It
                  takes weeks for the sap to harden into “tears”—amber droplets
                  glistening like desert gold.
                </p>
              </div>
              <img
                src={fst_img}
                alt=""
                className="w-[650px] h-[441px] rounded-4xl"
              />
            </div>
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
