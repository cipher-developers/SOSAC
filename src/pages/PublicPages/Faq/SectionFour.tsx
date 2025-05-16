import { useState } from "react";
import { ChevronUp } from "lucide-react";

function SectionFour() {
  const [openAccordion, setOpenAccordion] = useState<number>(0);

  const toggleAccordion = (index: number) => {
    setOpenAccordion(openAccordion === index ? -1 : index);
  };

  const accordionItems = [
    {
      question: "Is your frankincense oil 100% pure?",
      answer:
        "Lorem ipsum dolor sit amet consectetur adipiscing elit eget arcu sit dignissim in inherent sit morbi turpis commodo tincidunt volutpat sociales mauris molestie sagittis blandit at erat et pretium ultricies massa eu in lacus lorem tincidunt ultrices eget sed fermentum diam etiam ac mauris vestibulum augue suspendisse integer massa. Ipsum tortor et.",
    },
    {
      question: "How is your oil different from others?",
      answer:
        "Our frankincense oil is sourced directly from sustainable harvests and undergoes rigorous quality testing. We use a steam distillation process that preserves the oil's therapeutic properties and natural aroma profile, resulting in a product that's more potent and effective than many alternatives on the market.",
    },
    {
      question: "Is your oil pure?",
      answer:
        "Yes, our frankincense oil is 100% pure with no additives, fillers, or synthetic ingredients. Each batch is tested for purity and potency before bottling, and we provide third-party lab testing results to verify the quality of our products.",
    },
    {
      question: "How do I use frankincense oil?",
      answer:
        "Frankincense oil can be used in various ways: add a few drops to a diffuser for aromatherapy, dilute with a carrier oil for topical application on skin, add to bathwater for a relaxing soak, or use in homemade skincare products. Always perform a patch test before applying to skin and consult with a healthcare professional before internal use.",
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#2a2e25] p-4">
      <div className="w-full max-w-6xl flex flex-col md:flex-row gap-8 items-center">
        <div className="w-full md:w-1/2">
          <h1 className="text-2xl font-semibold text-[#e0b971] mb-6">
            Frankincense Oil
          </h1>

          <div className="space-y-4">
            {accordionItems.map((item, index) => (
              <div key={index} className="border-t border-[#4a4e45]">
                <button
                  className="w-full py-4 flex justify-between items-center text-left text-[#e0b971] font-medium"
                  onClick={() => toggleAccordion(index)}
                >
                  <span>{item.question}</span>
                  <ChevronUp
                    className={`transition-transform duration-300 ${
                      openAccordion === index ? "" : "rotate-180"
                    }`}
                    size={20}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openAccordion === index ? "max-h-96 pb-4" : "max-h-0"
                  }`}
                >
                  <p className="text-[#c0c0b0] text-sm leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full md:w-1/2">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-zGPG3xKWCxdSiDPxDMpja2Z17v1ISm.png"
            alt="Bottle of frankincense oil with resin pieces on wooden surface"
            className="rounded-lg w-full max-w-md mx-auto"
          />
        </div>
      </div>
    </div>
  );
}

export default SectionFour;
