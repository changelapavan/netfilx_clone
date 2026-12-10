import React from "react";
import { useDispatch } from "react-redux";
import { getTvShowsbyGenres } from "../../redux/NetflixSlice";

const SelectedTvshows = ({ genres, type }) => {
    const dispatch = useDispatch()

    function handleChange(e){
        dispatch(getTvShowsbyGenres({genre: e.target.value, type}))
    }
  return (
    <div className="pt-20 pl-5">
      <select onChange={handleChange} className="w-48 cursor-pointer rounded-lg border border-gray-600 
               bg-gray-900 px-4 py-3 text-sm font-medium text-white 
               shadow-md outline-none transition-all duration-200
               hover:border-red-500 focus:border-red-500 focus:ring-2 
               focus:ring-red-500/30">

                <option className="bg-gray-900 text-white">select by genres</option>
        {genres.map((genre) => (
          <option value={genre.id} key={genre.id} className="bg-gray-900 text-white">
            {genre.name}
          </option>
        ))}

      </select>
    </div>
  );
};

export default SelectedTvshows;
