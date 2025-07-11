import header_shop_arrow from "../../../../assets/Dashboard/arrow-right.png";

const SecondSubsection = () => {
  return (
    <>
      <div className="container mx-auto p-4 flex flex-col md:flex-row items-center justify-center min-h-screen">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          <div className="w-full">
            <img
              alt="A group of smiling children"
              className="rounded-3xl w-full h-auto object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6txxMRE4cUcjNmqRoABKpZC3zMtdk0uggQQUrzxurrwTmxCZdbTzNfTylHGMlajFnb_AReHM_ld703WKoT0pBAJ4_3wk2H9hOHUtfJ-12mNq2zpH52fWZhnQo-ToegoZobCHuz2RAqsqDzjYGTnPoYlWuZOajX_dPhrrlhCLpwx9uN9uOj58wbGjnCxW8C2dQ965NmQF4rzakH8WJv_T2mcuzlI5Ui5MrGLct4qf8ncH7HLbrtuI25PEb_AEb9KcS008RHGBZNfuE"
            />
          </div>
          <div className="text-left">
            <h1 className="text-4xl md:text-5xl font-light text-gray-500">
              Bridging Global Support with Local
            </h1>
            <h2 className="text-4xl md:text-5xl font-bold text-black mt-2">
              Solutions in Somalia
            </h2>
            <p className="mt-6 text-gray-600">
              Stichting SOSAC connects international donors directly with Somali
              communities to implement sustainable projects in health,
              education, agriculture, and governance. We ensure resources are
              used efficiently to create measurable, lasting impact."
            </p>
            <button className="mt-8 bg-[#D3C4B6] text-black py-3 px-6 rounded-full flex items-center transition-colors duration-300 hover:bg-opacity-80">
              More About SOSAC
              <span className="material-icons ml-2">
                <img src={header_shop_arrow} alt="" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default SecondSubsection;
