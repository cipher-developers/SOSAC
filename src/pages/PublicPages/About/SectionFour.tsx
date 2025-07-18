// import imageDiv from "../../../assets/About_img/imageDiv.svg";

const SectionFour = () => {
  return (
    <>
      <div className=" w-[80%] m-auto p-6">
        <header className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            From Idea to Impact
          </h1>
        </header>
        <main>
          <p className="text-gray-600 text-center mb-6">
            Founded in 2005, SOSAC began as a response to the drought crisis.
            Today, we've grown into a trusted partner for donors and
            communities, with projects spanning 7 regions of Somalia.
          </p>
          <div className="rounded-2xl w-full overflow-hidden shadow-lg">
            <img
              alt="A group of smiling Somali people working together outdoors."
              className="w-full lg:h-[756px] sm:h-[341px] md:h-[400px] object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhP_dDDGNE_HJKHhX99R0zKPsnzo6VG5mIYKStC2YpBtdGKlpoY3fsEY5wImfH0mCGe1vXQCim9w8CD9n2PGvzdF2Zp1ULf7J8Vl6J_A5FMnRz2uDHSotFD7_DXKWJiD2VJthgCETSkpmvxzwUwQ_oXP9v5k2Z99GUuDej9IhZ0lO1RouBMVDfEXzTonkNSbJsg0cUEJkiIL_y9gZLInaV3aL8KlLZk4z_8-nI4MM1KRZRbSri4h2O_7N5vLDuKoZFW2Ss-oN9Xhez"
            />
          </div>
        </main>
      </div>
    </>
  );
};

export default SectionFour;
