import { HiBars3CenterLeft } from "react-icons/hi2";
import { IoIosSearch } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const [dropdown, toggleDropdown] = useState(false);
  const navigation = [
    { name: "Mượn Sách", href: "/borrow" },
  ];
  const handleLogout = () => {
    logout();
  };
  return (
    <header className="max-w-screen-2xl mx-auto px-4 py-6">
      <nav className="flex justify-between items-center">
        <div className="flex items-center md:gap-16 gap-4">
          <Link to={"/"}>
          <HiBars3CenterLeft className="w-6 h-6" />
          </Link>
          <div className="relative sm:w-72 w-40 space-x-2">
            <IoIosSearch className=" absolute inline-block left-3 inset-y-2" />
            <input
              type="text"
              placeholder="Search book ...."
              className="bg-[#EAEAEA] w-full py-1 md:px-8 px-6 rounded-md focus:outline-none"
            />
          </div>
        </div>

        <div className="flex">
          <div className="relative">
            {currentUser ? (
              <>
                <button onClick={() => toggleDropdown(!dropdown)}>
                  <img
                    src="https://static.vecteezy.com/system/resources/previews/051/270/245/non_2x/cartoon-people-avatar-minimalist-human-avatar-versatile-icon-for-online-projects-an-avatar-for-the-profile-picture-of-someone-vector.jpg"
                    alt=""
                    className={`size-7 rounded-full`}
                  />
                </button>
                <div
                  className={`${
                    dropdown ? "" : "hidden"
                  } absolute left-[-35px] mt-2 w-48 bg-white shadow-lg rounded-md z-40 `}
                >
                  <ul>
                    {navigation.map((item) => (
                      <li key={item.name}>
                        <Link
                          to={item.href}
                          className="block px-4 py-2 text-sm"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <button
                        className="block px-4 py-2 text-sm"
                        onClick={handleLogout}
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              </>
            ) : (
              <Link to={"/login"}>
                <CiUser className="size-6" />
              </Link>
            )}
          </div>

          
        </div>
        </nav>
    </header>
  );
};

export default Navbar;
