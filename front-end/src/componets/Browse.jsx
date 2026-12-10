import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import { useNavigate } from "react-router-dom";
import Layout from "./browseComponet/Layout";

const Browse = () => {


  return (
    <>
    {/* <Layout /> */}
      {/* <div className="relative">
        {/* <div className="w-full h-screen overflow-hidden absolute top-0 left-0">
          <img
            src="https://assets.nflxext.com/ffe/siteui/vlv3/d7d7e0ca-4d20-4cae-b8b0-5c398857c082/web/IN-en-20261130-TRIFECTA-perspective_8e049c64-d1f7-4102-b53e-762fae559f9d_large.jpg"
            alt=""
            className="absolute w-full h-full object-cover"
          />
        </div> */}
        {/* <div className="flex justify-between relative z-10"> */}
          {/* <img
            className="w-44  p-4"
            src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAfvXMV3j5jJJXHjWo2Gzv6WgejyykrPhC9EcFZUmNc8K7TEnKH0bpu6QcY6xacpJ3nIGLg_23K6IhF5es11UpRhFBqmonagG17QKc71Yo5VREDM2ZMZ4AHKOnEIPj8i5NEON31iYaZQ.svg"
            alt="logo"
          /> */}
         
          {/* <div className="flex p-2">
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
        </div> */}

  
      {/* { </div> } } */}
    </>
  );
};

export default Browse;
