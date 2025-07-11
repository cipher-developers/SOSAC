import "react-phone-input-2/lib/style.css";

const ContactForm = () => {
  // const [phone, setPhone] = useState("");

  return (
    <>
      <div
        className=" w-full mx-auto p-6 md:p-12"
        style={{ backgroundColor: "#d8c9b8" }}
      >
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            We'd love to hear from you!
          </h1>
          <p className="text-gray-600">
            Whether you have questions about our projects, want to explore
            partnerships, or need donation assistance, reach out below.
          </p>
        </div>
        <div className="flex flex-col md:flex-row md:space-x-12">
          <div className="md:w-1/2">
            <form action="#" method="POST">
              <div className="flex flex-col md:flex-row md:space-x-4 mb-4">
                <div className="w-full md:w-1/2">
                  <label
                    className="block text-sm font-medium text-gray-700 mb-1"
                    htmlFor="first-name"
                  >
                    First name
                  </label>
                  <input
                    className="w-full px-4 py-3 rounded-md border-gray-300 focus:ring-yellow-500 focus:border-yellow-500"
                    id="first-name"
                    name="first-name"
                    placeholder="Tell us who you are"
                    style={{ backgroundColor: "#f0e6d9" }}
                    type="text"
                  />
                </div>
                <div className="w-full md:w-1/2 mt-4 md:mt-0">
                  <label
                    className="block text-sm font-medium text-gray-700 mb-1"
                    htmlFor="last-name"
                  >
                    Last name
                  </label>
                  <input
                    className="w-full px-4 py-3 rounded-md border-gray-300 focus:ring-yellow-500 focus:border-yellow-500"
                    id="last-name"
                    name="last-name"
                    placeholder="Tell us who you are"
                    style={{ backgroundColor: "#f0e6d9" }}
                    type="text"
                  />
                </div>
              </div>
              <div className="mb-4">
                <label
                  className="block text-sm font-medium text-gray-700 mb-1"
                  htmlFor="email"
                >
                  Email address
                </label>
                <input
                  className="w-full px-4 py-3 rounded-md border-gray-300 focus:ring-yellow-500 focus:border-yellow-500"
                  id="email"
                  name="email"
                  placeholder="Where can we reach you?"
                  style={{ backgroundColor: "#f0e6d9" }}
                  type="email"
                />
              </div>
              <div className="mb-6">
                <label
                  className="block text-sm font-medium text-gray-700 mb-1"
                  htmlFor="interest"
                >
                  Volunteer Interest?
                </label>
                <textarea
                  className="w-full px-4 py-3 rounded-md border-gray-300 focus:ring-yellow-500 focus:border-yellow-500"
                  id="interest"
                  name="interest"
                  placeholder="Tell us your Specific Case"
                  rows={6}
                  style={{ backgroundColor: "#f0e6d9" }}
                  defaultValue={""}
                />
              </div>
              <button
                className="w-full text-white font-bold py-3 px-4 rounded-md transition duration-300"
                style={{ backgroundColor: "#a78a6e" }}
                type="submit"
              >
                Send to Us
              </button>
            </form>
            <p className="text-xs text-gray-600 mt-4">
              By Contacting us, you agree to our{" "}
              <a className="underline" href="#">
                Terms of service
              </a>{" "}
              and{" "}
              <a className="underline" href="#">
                Privacy Policy
              </a>
            </p>
          </div>
          <div className="md:w-1/2 mt-12 md:mt-0 flex items-center justify-center">
            <div className="relative w-96 h-96">
              <div className="absolute inset-0 border-4 border-dashed border-gray-400 rounded-full" />
              <div className="absolute inset-4 border-2 border-dashed border-gray-400 rounded-full" />
              <div className="absolute inset-10 border border-dashed border-gray-400 rounded-full" />
              <div className="absolute inset-20 border border-dashed border-gray-400 rounded-full" />
              <img
                alt="Woman in hijab"
                className="absolute w-20 h-20 rounded-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoFPtQio8T7VP3wgOPLUwyv0_eoYANe_q-RNCwRhYmYwjiEUATXOrgqoMikgHTwpgNcRtV8hutLLXO5fFaG8Orp9o-3XM56mriEbtsiyCUMdqbFtogTjnVkTJiR6igMT8hmrYeKngq68c6aHcZ5Cd6ferZhwabHLEsSU1Q_b3emUrmGxYuMtQyLcZZ8FVr1n4TNajrNbe1f5ziJ0-xCI1Z-OcofB5CpEq0g2Kt9QVD7WUfp_Z5qJo1emCHhb_zwg4ztYcFJ8lHfKtg"
                style={{ top: 0, right: "20%" }}
              />
              <img
                alt="Person in face mask"
                className="absolute w-16 h-16 rounded-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwlhQS1fU78Ll_pfb6qlLQebPNWJCDPkIiDeUlC-_sr9g-rCakoaKoh-1_F-fldQ82oylD1WZpebkMqEIaT2GnTp759TeHyy-gYi7KzaCk5ZYjiUi7petXfJ9vjVyBjpXvDeKvHbfoVN3dQ_GoFNhM51IRWtRtF_n-TWo1ER9gtBeLxsFAfCcqbzefgkncIeJEfW687EoGs5MtKNBDt0vT6T77rF9Vb5UdKkfE5N19_cQ9fPxHVAobEEH64vrdvGneR0LMmmGtn6wr"
                style={{ top: "20%", left: "10%" }}
              />
              <img
                alt="Mother and child"
                className="absolute w-16 h-16 rounded-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCETZhKfJFBm2HiA9waNH7pIH1I2aV3aLxDDZWjtGxHtI1_zjc5xLtuwdyd8Ec7yDQ4KoEHaDtOH47ilGgIWSEhunHnelWgXRuA5hoByXPpM7Z7p8dMLatNUnfh-rT85eI23fJYj1rFcsBc0p50fg4UhO4fKLgqm7b3Eu7I1Jj89RoEQdbhl1JeDnCNXESxdd8S-MHehijs8qQmkZbSG8iK95LlxXr-aLTJfF-Ayaz2cjKBwC_VN8mNnHXFrMgt5CJfNHFo0n2paU90"
                style={{ top: "30%", right: "10%" }}
              />
              <img
                alt="Smiling boy"
                className="absolute w-20 h-20 rounded-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC77pghB2DNRhNq9tvIbXjF46iC7q2-_Gox533aCrN6Pc62qoJ93QxwUQnI6l1jSSFZdWLTjThKG0QID4Tukpa6I1WT4X8qx0KS-_5ccuXbSFm8XJAyOj4G0gcPDS0S8OStbdkCq-o_G-GSDxRjFuB416WJ0857itlZUcgvLiuwvLldVHTfp-sz6Cz497KqoDES9rHv0GlA_My46jcJcq4Ww43Oq5kFqa6FjK9Bl1mXbBs1afMSNtxvUU-6bvtisRnPcuOGnPq4r9pu"
                style={{ top: "50%", right: 0, transform: "translateY(-50%)" }}
              />
              <img
                alt="Smiling woman"
                className="absolute w-24 h-24 rounded-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsHPdj2TZa0xiuMzdR2ajr0kbaSTURV-dnScFwC8B3uTS_XCuSshCy4TG7cg9YUcaKuU_Tn8Dkx1SXbXrlHAj6v2OJFJyKLQUGvk9E-EXfftJ17LYaSleVGK-EvhpNLIc4mJfps3FM_VALGHJ_IaBJDM5wpi6LZGvadwTuhGMaGg4AD2O4OTXXF441ruATpHbCP1MBwa9Om34RmI43xoZFZamq2i1BomQOxMiGPixU3P5dWcBBTx9FYP4t6lK4Cp63Sx7pRyrHe_gP"
                style={{ bottom: "15%", right: "25%" }}
              />
              <img
                alt="Palm trees"
                className="absolute w-20 h-20 rounded-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVfsW2w64Uc1HjSsH0yeNB8u8qYZSKLG3zdU37iaXUlGX2uRxkTrCOcNgS4raF4hgVtbXRdce4lls9sBBLfnh81ftJO3mbD3BylMh0NBDa-uQYnbtn7TYhDw_k13NWAZOlM4nsWvF8zpdvzeaGxcNQ51anZKlH2HPA0jy6E1oQJhpRWprHGQKZmL4_R5dfXbprVccnNbsEIyj5HsRICcEWaOglO_X9e5u8n5wM2aNoY4PWvqgVICWg7N-Udz95rgFBZp2idrY_c2yy"
                style={{ bottom: 0, left: "20%" }}
              />
              <img
                alt="Boy at desk"
                className="absolute w-24 h-24 rounded-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhL9P9GunbNXFS86PJubATy46nroCQR1SooYhheyyMpkiqHudOcfojcw3o8YvlnEf5GPGWDEnkPgIH3AH2q7IPl74Q03Jn1gMA7tEWRqQgW23SNgKEjRsDH6yL3dOMT2gKVDtVD3Mohjv7pQjpvMaEbkRDxX2fK-wkqZER4dXfStEQjUr7CzjL9V9I_oDbM8LRgYVIy7V1Fso-aepBT49Q4SBs3IuqMDqBhlreR2kM_f9zu31EKvo7yc8mD_rrbIKFIUwAyVH9MkZm"
                style={{ top: "50%", left: 0, transform: "translateY(-50%)" }}
              />
              <img
                alt="Woman smiling"
                className="absolute w-16 h-16 rounded-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9poFVhFEcy4qoyzu1TuGvAKjH1ed9TM9P5epnyPRiMDvC3dyw_r_3JV-fANTtu4U0Iw1eT0qjeTuL13ns_oPhmkBXzEQV5_SjYTO40iem2CUwxK1Gsl-TVq2FFWvqGQWf40pVkY1ZhajM1hcpO_tbaxNNOzDyZ4DaEHprJYbziHro6OT6FdOlvvoz3KokEFfz1oudaOCfAk2Rm4R80Ln9l73QMsap3lRRi7p2l9UqJFx-Ld0yI14cB7BYxilLmtXjgLcHCxoxMjcw"
                style={{ bottom: "10%", left: 0 }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactForm;
