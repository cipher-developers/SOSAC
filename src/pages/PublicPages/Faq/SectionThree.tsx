const SectionThree = () => {
  return (
    <>
      <div className="w-full min-h-[80vh] bg-[#223422] pt-40 px-4">
        <div className="max-w-[1400px] mx-auto flex flex-col gap-10 min-h-[500px]">
          <div className="w-full max-w-[580px] mx-auto text-center flex flex-col items-center justify-center  p-5">
            <p className="text-[#CBAF7C] text-[32px] md:text-[48px] font-semibold">
              How to make a{" "}
              {<span className="text-[#CE9B33]"> Reservation</span>}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-center items-center px-4">
            {[
              "What’s the shelf life?",
              "Where exactly is your frankincense harvested?",
              "Is it safe for sensitive skin?",
              "Do you offer international shipping?",
              "How should I store the oil?",
              "Can I use it for aromatherapy?",
              "Is it 100% pure and organic?",
              "Do you offer bulk discounts?",
            ].map((question, index) => (
              <div
                key={index}
                className="bg-[#CBAF7C] text-[#794316] w-full max-w-[620px] rounded-xl h-[56px] flex items-center justify-between text-[18px] font-medium px-4"
              >
                <p>{question}</p>
                <p className="text-xl font-bold">+</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionThree;
