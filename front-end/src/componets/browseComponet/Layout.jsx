import { NavLink, Outlet, useLocation } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/firebaseConfig";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getGenres } from "../../redux/NetflixSlice";
import { useEffect, useState } from "react";

function Layout() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const navLinks = [
    { name: "Home", path: "/browse/home" },
    { name: "TV Shows", path: "/browse/tvshows" },
    { name: "Movies", path: "/browse/movies" },
    { name: "My List", path: "/browse/mylist" },
  ];

  function handleClick() {
    setIsOpen(!isOpen);
  }

  function closeMenu(){
    setIsOpen(false)
  }
  function handleSignOut() {
    signOut(auth)
      .then(() => {
        // Sign-out successful.
        navigate("/");
      })
      .catch((error) => {
        // An error happened.
        navigate("/error");
      });
  }

  useEffect(() => {
    setIsOpen(false)
  },[location.pathname])

  return (
    <div className="relative min-h-screen">
      <header className="absolute z-50 w-full items-center justify-between bg-transparent">
        
        {/* for non-mobile view - navbar */}
        <div className="flex">
          <div className="hidden md:block md:flex md:justify-between w-full">
            <div>
              <img
                className="w-22 md:w-40 lg:w-44 p-4"
                src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAfvXMV3j5jJJXHjWo2Gzv6WgejyykrPhC9EcFZUmNc8K7TEnKH0bpu6QcY6xacpJ3nIGLg_23K6IhF5es11UpRhFBqmonagG17QKc71Yo5VREDM2ZMZ4AHKOnEIPj8i5NEON31iYaZQ.svg"
                alt="logo"
              />
            </div>
            <nav>
              <ul className="flex justify-center p-5 gap-4 text-white">
                {navLinks.map((link) => {
                  return (
                    <li key={link.name}>
                      <NavLink to={link.path}>{link.name}</NavLink>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center shrink-0 px-2">
              {/* <img src="" alt="search" />
          <img src="" alt="notification" /> */}
              <img
                className="w-6 h-6 md:w-10 md:h-10 rounded m-2"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd1Th5gae2Q5TMYAq3IehJ43kLHoGBI_7f3DcM5D5bBg&s=10"
                alt="profileicon"
              />
              <button
                className="text-red-700 hover:text-red-800 hover:underline font-bold text-lg md:text-lg lg:text-2xl"
                onClick={handleSignOut}
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* for mobile view - navbar */}
        <div className="md:hidden">
          <div className="flex justify-between items-center p-4">
            <div>
              <img
                className="w-15 md:w-40 lg:w-44"
                src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAfvXMV3j5jJJXHjWo2Gzv6WgejyykrPhC9EcFZUmNc8K7TEnKH0bpu6QcY6xacpJ3nIGLg_23K6IhF5es11UpRhFBqmonagG17QKc71Yo5VREDM2ZMZ4AHKOnEIPj8i5NEON31iYaZQ.svg"
                alt="logo"
              />
            </div>
            <button
              className="md:hidden  text-white text-4xl"
              onClick={handleClick}
            >
              {isOpen ? "✕" : "☰"}
            </button>
          </div>
          {isOpen && (
            <div className="md:hidden border border-gray-700 bg-[#181818] text-center">
              <nav className="flex flex-col">
                <ul className="flex flex-col justify-center p-5 gap-4 text-white">
                  {navLinks.map((link) => {
                    return (
                      <li key={link.name}>
                        <NavLink to={link.path} onClick={closeMenu}>{link.name}</NavLink>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="flex items-center justify-center shrink-0 px-2">
                {/* <img src="" alt="search" />
          <img src="" alt="notification" /> */}
                <img
                  className="w-6 h-6 md:w-10 md:h-10 rounded m-2"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd1Th5gae2Q5TMYAq3IehJ43kLHoGBI_7f3DcM5D5bBg&s=10"
                  alt="profileicon"
                />
                <button
                  className="text-red-700 hover:text-red-800 hover:underline font-bold text-lg md:text-lg lg:text-2xl"
                  onClick={handleSignOut}
                >
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="min-h-screen px-0">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
