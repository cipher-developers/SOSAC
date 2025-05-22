import { Star } from "lucide-react";

const ratingStats = [
  { stars: 5, percent: 82 },
  { stars: 4, percent: 10 },
  { stars: 3, percent: 4 },
  { stars: 2, percent: 1 },
  { stars: 1, percent: 3 },
];

const Rating = () => (
  <div className="w-full flex flex-row gap-8 bg-[#292E25] py-4 px-4 lg:px-0 items-start">
    {/* Left: Average rating and stars */}
    <div className="w-1/2 flex flex-col items-start max-w-1/2">
      <div className="text-white font-['Averia'] mb-1">
        <span className="text-[22px] md:text-[28px] lg:text-[34px]">4.5/</span>{" "}
        <span className="text-[18px] md:text-[22px] lg:text-[28px]">5.0</span>
      </div>
      <div className="flex items-center mb-1">
        <Star
          size={20}
          fill="#CBAF7C"
          color="#CBAF7C"
          className="mr-1 md:w-[22px] md:h-[22px] lg:w-[24px] lg:h-[24px]"
        />
        <Star
          size={20}
          fill="#CBAF7C"
          color="#CBAF7C"
          className="mr-1 md:w-[22px] md:h-[22px] lg:w-[24px] lg:h-[24px]"
        />
        <Star
          size={20}
          fill="#CBAF7C"
          color="#CBAF7C"
          className="mr-1 md:w-[22px] md:h-[22px] lg:w-[24px] lg:h-[24px]"
        />
        <Star
          size={20}
          fill="#CBAF7C"
          color="#CBAF7C"
          className="mr-1 md:w-[22px] md:h-[22px] lg:w-[24px] lg:h-[24px]"
        />
        {/* Half star */}
        <svg
          width={20}
          height={20}
          className="md:w-[22px] md:h-[22px] lg:w-[24px] lg:h-[24px] mr-1"
          viewBox="0 0 24 24"
        >
          <defs>
            <linearGradient id="half">
              <stop offset="50%" stopColor="#CBAF7C" />
              <stop offset="50%" stopColor="transparent" stopOpacity="1" />
            </linearGradient>
          </defs>
          <Star size={24} fill="url(#half)" color="#CBAF7C" strokeWidth={1} />
        </svg>
      </div>
      <div className="text-[#CBAF7C] font-['Figtree'] text-[11px] md:text-[12px] lg:text-[13px]">
        434 reviews
      </div>
    </div>
    {/* Right: Rating bars */}
    <div className="w-1/2 flex-1 flex flex-col gap-2 max-w-1/2">
      {ratingStats.map((stat) => (
        <div key={stat.stars} className="flex items-center gap-2">
          <span className="text-[#CBAF7C] font-['Outfit'] text-[11px] md:text-[12px] lg:text-[13px] w-4 text-right">
            {stat.stars}
          </span>
          <div className="flex-1 h-3 bg-[#3A3F34] rounded">
            <div
              className="h-[12px] bg-[#CBAF7C] rounded"
              style={{ width: `${stat.percent}%` }}
            ></div>
          </div>
          <span className="text-[#CBAF7C] font-['Outfit'] text-[11px] md:text-[12px] lg:text-[13px] w-8 text-left">
            {stat.percent}%
          </span>
        </div>
      ))}
    </div>
  </div>
);

export default Rating;
