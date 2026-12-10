import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getGenres, getMovies } from "../../redux/NetflixSlice";
import Slider from "./Slider";
import NotAvailable from "./NotAvailable";
import SelectedTvshows from "./SelectedTvshows";


const TvShows = () => {
  const dispatch = useDispatch();

  const genresLoaded = useSelector((state) => state.netflix.genresLoaded);
  const tvShows = useSelector((state) => state.netflix.tvShows);
  const genres = useSelector((state) => state.netflix.genres);


    useEffect(()=> {
        dispatch(getGenres())
    }, [])
  
    useEffect(() => {
        if (genresLoaded) dispatch(getMovies({type: 'tv'}))
    }, [genresLoaded, dispatch])
  return (
    <div>
      <SelectedTvshows genres={genres} type={'tv'}/>
      <div className="pt-10">
        {tvShows.length ? <Slider movies={tvShows} /> : <NotAvailable />}
      </div>
    </div>
  )
}

export default TvShows