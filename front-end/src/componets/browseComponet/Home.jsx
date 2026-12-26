import React, { useEffect } from "react";
// import backgroundImage from '../../assets/home.jpg'
import movieLog from '../../assets/homeTitle.avif'
import {FaPlay} from 'react-icons/fa'
import {AiOutlineInfoCircle} from 'react-icons/ai'
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getGenres, getMovies } from "../../redux/NetflixSlice";
import Slider from "./Slider";

// import {FaPlay}
const Home = () => {
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const genresLoaded = useSelector((state) => state.netflix.genresLoaded);
  const movies = useSelector((state) => state.netflix.movies);


    useEffect(()=> {
        dispatch(getGenres())
    }, [])
  
    useEffect(() => {
        if (genresLoaded) dispatch(getMovies({type: 'all'}))
    }, [genresLoaded, dispatch])
  
    if (movies) {
      console.log(movies)    
    }
  return (
    <>
<div className="text-white">
  <div className="relative w-full h-[60vh] sm:h-[75vh] md:h-[85vh] lg:h-screen">

    {/* Background Image */}
    <img
      fetchPriority="high"
      src={'https://res.cloudinary.com/plnfd48r/image/upload/v1798289529/home.avif'}
      alt="background-image"
      className="absolute inset-0 w-full h-full object-cover brightness-[60%]"
    />

    {/* Hero Content */}
    <div className="absolute inset-0 flex flex-col justify-center items-start px-5 sm:px-8 md:px-12 lg:px-16">

      {/* Movie Logo */}
      <div className="mb-6">
        <div className="flex items-center gap-1">
              <span className="text-xl md:text-3xl font-black text-red-600 
                tracking-tighter drop-shadow-lg">N</span>
              <p className="uppercase tex-md md:text-2xl tracking-widest">Series</p>
        </div>
        <h1 className="uppercase font-sans text-lg md:text-4xl font-extrabold">Stranger Things</h1>
        {/* <img
          src={movieLog}
          alt="movie logo"
          className="w-40 sm:w-52 md:w-64 lg:w-80 max-w-full"
        /> */}
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap gap-3 sm:gap-4">

        <button className="flex items-center justify-center gap-2 bg-white text-black px-4 py-2 sm:px-6 sm:py-3 rounded-md font-semibold text-sm sm:text-base hover:bg-gray-300 transition" onClick={() => navigate('/player')}>
          <FaPlay />
          Play
        </button>

        <button className="flex items-center justify-center gap-2 bg-gray-500/70 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-md font-semibold text-sm sm:text-base hover:bg-gray-500/50 transition">
          <AiOutlineInfoCircle />
          More Info
        </button>

      </div>
    </div>

  </div>
    <Slider movies={movies}/>

</div>
    </>
  
  );
};


export default Home;
