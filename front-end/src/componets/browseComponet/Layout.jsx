import { NavLink, Outlet } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/firebaseConfig";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getGenres } from "../../redux/NetflixSlice";



function Layout() {
  const navigate = useNavigate();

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




  return (
    <div className="relative min-h-screen">
      <header className="absolute z-50 flex w-full items-center justify-between bg-transparent">
        <div>
          <img
            className="w-44 p-4"
            src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAfvXMV3j5jJJXHjWo2Gzv6WgejyykrPhC9EcFZUmNc8K7TEnKH0bpu6QcY6xacpJ3nIGLg_23K6IhF5es11UpRhFBqmonagG17QKc71Yo5VREDM2ZMZ4AHKOnEIPj8i5NEON31iYaZQ.svg"
            alt="logo"
          />
        </div>

        <nav className="flex-1">
          <ul className="flex justify-center p-5 gap-4 text-white">
            <li>
              <NavLink to="/browse/home">Home</NavLink>
            </li>
            <li>
              <NavLink to="/browse/tvshows">TV Shows</NavLink>
            </li>
            <li>
              <NavLink to="/browse/movies">Movies</NavLink>
            </li>
            <li>
              <NavLink to="/browse/mylist">My List</NavLink>
            </li>
          </ul>
        </nav>

        <div className="flex items-center ml-auto shrink-0">
          {/* <img src="" alt="search" />
          <img src="" alt="notification" /> */}
          <img
            className="w-12 h-12 rounded m-2"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd1Th5gae2Q5TMYAq3IehJ43kLHoGBI_7f3DcM5D5bBg&s=10"
            alt="profileicon"
          />
          <button
            className="text-red-700 hover:text-red-800 hover:underline font-bold text-2xl"
            onClick={handleSignOut}
          >
            Sign Out
          </button>
        </div>
      </header>

      <main className="min-h-screen pt-0 px-0">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
