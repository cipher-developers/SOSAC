import { useState } from "react";

const leftFaq = [
  {
    question: "What’s the shelf life?",
    answer:
      "Our frankincense oil has a shelf life of 2 years when stored properly in a cool, dark place.",
  },
  {
    question: "Where exactly is your frankincense harvested?",
    answer:
      "It is harvested in the Puntland region of Somalia from wild Boswellia sacra trees.",
  },
  {
    question: "Is it safe for sensitive skin?",
    answer:
      "Yes, but we recommend a patch test before full use, especially for sensitive skin.",
  },
  {
    question: "Do you offer international shipping?",
    answer:
      "Yes, we ship worldwide. Shipping fees and delivery times vary by location.",
  },
];

const rightFaq = [
  {
    question: "How should I store the oil?",
    answer:
      "Store in a cool, dry place away from direct sunlight to preserve quality.",
  },
  {
    question: "Can I use it for aromatherapy?",
    answer: "Absolutely! Our oil is perfect for aromatherapy and diffusers.",
  },
  {
    question: "Is it 100% pure and organic?",
    answer:
      "Yes, our oil is 100% pure, wild-harvested, and free from additives.",
  },
  {
    question: "Do you offer bulk discounts?",
    answer: "Yes, please contact us for bulk pricing and wholesale inquiries.",
  },
];

const SectionThree = () => {
  const [openLeft, setOpenLeft] = useState<number | null>(null);
  const [openRight, setOpenRight] = useState<number | null>(null);

  return (
    <>
      <div className="w-full  bg-[#292E25] lg:pt-12 px-4">
        <div className="max-w-[1400px] mx-auto flex flex-col gap-10 min-h-[500px]">
          <div className="w-full max-w-[580px] mx-auto text-center flex flex-col items-center justify-center  p-5">
            <p className="text-[#CBAF7C] text-[32px] md:text-[48px] font-['Averia']">
              How to make a <span className="text-[#CE9B33]"> Reservation</span>
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-center items-center px-4">
            {/* Left Column */}
            <div className="flex flex-col gap-4">
              {leftFaq.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#CBAF7C] text-[#794316] w-full max-w-[620px] rounded-xl"
                >
                  <div
                    className="h-[56px] flex items-center justify-between text-[18px] font-medium px-4 cursor-pointer"
                    onClick={() => setOpenLeft(openLeft === idx ? null : idx)}
                  >
                    <p className="font-['Figtree'] text-[18px] font-semibold">
                      {item.question}
                    </p>
                    <p className="text-xl font-['Figtree'] font-semibold">
                      {openLeft === idx ? "−" : "+"}
                    </p>
                  </div>
                  {openLeft === idx && (
                    <div className="px-4 pb-4 text-[16px] font-['Figtree']">
                      {item.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
            {/* Right Column */}
            <div className="flex flex-col gap-4">
              {rightFaq.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#CBAF7C] text-[#794316] w-full max-w-[620px] rounded-xl"
                >
                  <div
                    className="h-[56px] flex items-center justify-between text-[18px] font-medium px-4 cursor-pointer"
                    onClick={() => setOpenRight(openRight === idx ? null : idx)}
                  >
                    <p className="font-['Figtree'] text-[18px] font-semibold">
                      {item.question}
                    </p>
                    <p className="text-xl font-['Figtree'] font-semibold">
                      {openRight === idx ? "−" : "+"}
                    </p>
                  </div>
                  {openRight === idx && (
                    <div className="px-4 pb-4 text-[16px] font-['Figtree']">
                      {item.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionThree;
