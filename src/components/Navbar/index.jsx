import { useStore } from "@state";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Navbar() {
  const navigate = useNavigate();
  const { auth, isDarkMode, toggleDarkMode, logout } = useStore();

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully");
    navigate("/signin");
  };

  return (
    <nav
      className={`w-full lg:h-[3.7rem] md:h-[3.2rem] h-[2.7rem] ${
        isDarkMode ? "shadow-sm shadow-gray-700" : "shadow-md"
      } flex items-center justify-between px-2`}
    >
      <div>
        <h3 className="lg:text-lg font-bold md:text-base text-sm cursor-pointer">
          Web Headers
        </h3>
      </div>
      {/* Nav Menu */}
      <div className="lg:block md:hidden hidden">
        <ul className="flex items-center">
          <li
            onClick={() => navigate("/")}
            className="text-sm cursor-pointer mr-4 font-medium p-1.5 hover:scale-110 transition-all duration-500 "
          >
            <i className="fa-solid fa-house mr-1.5"></i>Home
          </li>

          {auth?.user && auth?.token ? (
            <>
              <li
                onClick={() => handleLogout()}
                className="text-sm m1r-4 cursor-pointer font-medium p-1.5 hover:scale-110 transition-all duration-500"
              >
                <i className="fa-solid  fa-right-from-bracket mr-1.5"></i>Sign
                Out
              </li>
            </>
          ) : (
            <>
              <li
                onClick={() => navigate("/signup")}
                className="text-sm mr-4 cursor-pointer font-medium p-1.5 hover:scale-110 transition-all duration-500"
              >
                <i className="fa-solid fa-user-plus mr-1.5"></i>Sign Up
              </li>
              <li
                onClick={() => navigate("/signin")}
                className="text-sm mr-4 cursor-pointer font-medium p-1.5 hover:scale-110 transition-all duration-500"
              >
                <i className="fa-solid fa-arrow-right-to-bracket mr-1.5"></i>
                Sign In
              </li>
            </>
          )}
          <li
            onClick={toggleDarkMode}
            className="text-sm mr-4 p-1.5 font-medium cursor-pointer transition-transform duration-300 hover:scale-110"
          >
            <span className="w-5 h-5 items-center">
              <i
                className={`fa-solid ${
                  isDarkMode ? "fa-moon rotate-180" : "fa-sun rotate-0"
                } transition-all duration-500`}
              ></i>{" "}
            </span>
            {isDarkMode ? "Dark Mode" : "Light Mode"}
          </li>
        </ul>
      </div>
      {/* Nav Burger menu */}
      <div className="lg:hidden md:block block">
        <button className="text-2xl cursor-pointer">
          <i className="fa-solid fa-bars"></i>
        </button>
      </div>
    </nav>
  );
}
