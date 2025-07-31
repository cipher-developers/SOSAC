import logoImg from "../../assets/navbar/logoo.png";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const navLinks = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Projects", path: "/projects" },
    { label: "Support Us", path: "/support" },
    { label: "Impact", path: "/impact" },
    { label: "News & Updates", path: "/newsupdates" },
  ];

  return (
    <>
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center space-x-2">
          <img src={logoImg} alt="SOSAC" className="w-8 h-8" />
          <p className="font-bold text-lg font-[Helvetica]">SOSAC</p>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center font-[Helvetica] space-x-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? "text-amber-700 font-semibold"
                  : "text-gray-600 hover:text-amber-700"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Contact Button */}
        <div className="flex items-center">
          <Link to="/contactus">
            <button className="bg-white border  hover:bg-[#D5C0A9] text-black font-semibold py-2 px-6 rounded-full cursor-pointer  transition duration-300">
              Contact Us
            </button>
          </Link>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
