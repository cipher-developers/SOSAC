import profile from "@/assets/Sustainability/profile.png";
// import userImg from "@/assets/Sustainability/bgimage.png"; // No longer needed

const Benefits = () => (
  <div className="w-full bg-[#292E25] py-10 px-4 md:px-0 flex justify-center">
    <div className="max-w-2xl w-full">
      <div className="text-[#CBAF7C] text-[15px] mb-2 font-['Figtree']">
        Sustainability, Ethics
      </div>
      <h2 className="text-white text-[32px] md:text-[48px] font-['Averia'] font-bold mb-2">
        Transparency{" "}
        <span className="text-[#CE9B33]">&amp; Certifications</span>
      </h2>
      <p className="text-white text-[20px] md:text-base mb-6 font-['Figtree']">
        Traceability: Each bottle has a harvest ID. Scan the QR code to meet the
        harvester and see your oil’s journey. Certifications: Wild-Collection
        Certified (FairWild or equivalent). Organic Processing (if applicable).
      </p>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-12 h-12 rounded-full flex ">
          <img src={profile} alt="" />
        </div>
        <div>
          <div className="text-white text-[13px] font-semibold leading-tight font-['Outfit']">
            Jason Belis
          </div>
          <div className="text-[#D2EBD19E] text-[13px] font-['Outfit']">
            Product Designer
          </div>
        </div>
      </div>
      <div className="text-white text-[15px] font-['Outfit']">2023</div>
    </div>
  </div>
);

export default Benefits;
