import React, { useEffect } from "react";

import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getGenres, getMovies } from "../../redux/NetflixSlice";
import Slider from "./Slider";
import NotAvailable from "./NotAvailable";
import SelectedGenres from "./SelectedGenres";


const Movies = () => {

  const dispatch = useDispatch();

  const genresLoaded = useSelector((state) => state.netflix.genresLoaded);
  const movies = useSelector((state) => state.netflix.movies);
  const genres = useSelector((state) => state.netflix.genres);


    useEffect(()=> {
        dispatch(getGenres())
    }, [])
  
    useEffect(() => {
        if (genresLoaded) dispatch(getMovies({type: 'movies'}))
    }, [genresLoaded, dispatch])
  return (
    <div>

      <SelectedGenres genres={genres} type={'movie'}/>
      <div className="pt-10">
        {movies.length ? <Slider movies={movies} /> : <NotAvailable />}
      </div>
    </div>
  )
}

export default Movies