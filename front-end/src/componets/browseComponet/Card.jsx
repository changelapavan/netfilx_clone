import { useState } from "react";
import { useNavigate } from "react-router-dom";
import video from "../../assets/sample_player_video.mp4";
import { IoPlayCircleSharp } from "react-icons/io5";
import { RiThumbUpFill, RiThumbDownFill } from "react-icons/ri";
import { BsCheck } from "react-icons/bs";
import { AiOutlinePlus } from "react-icons/ai";
import { BiChevronDown } from "react-icons/bi";

const Card = ({ movie, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="relative h-full w-230px max-w-[230px] shrink-0 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
      className="h-full w-full rounded-sm object-cover"
        src={`https://image.tmdb.org/t/p/w500${movie.image}`}
        alt=""
      />
      {isHovered && (
        <div className={`
        absolute -top-[18vh] left-0
        z-[99] h-max w-80
        overflow-hidden rounded-md
        bg-[#181818]
        shadow-xl
        origin-center
        transition-all duration-300 ease-in-out
        ${isHovered ? "scale-105 shadow-2xl" : "scale-100"}
      `}>
          <div className="relative h-38">
            <img
            className="absolute top-0 z-[4] h-36 w-full rounded-md object-cover "
              src={`https://image.tmdb.org/t/p/w500${movie.image}`}
              alt=""
              onClick={() => navigate("/player")}
            />
            <video
            className="absolute top-0 z-[5] h-36 w-full rounded-md object-cover"
              src={video}
              autoPlay
              loop
              muted
              onClick={() => navigate("/player")}
            ></video>
          </div>

          <div className="flex flex-col gap-2 p-4">
            <h3
                      className="text-white"
              onClick={() => navigate("/player")}>
            
              {movie.name}
            </h3>
            <div className="flex justify-between">
              <div className="flex gap-4 text-xl text-white">
                <IoPlayCircleSharp
                  className="cursor-pointer transition-colors duration-300 ease-in-out hover:text-[#b8b8b8]"
                  title="Play"
                  onClick={() => navigate("/player")}
                />
                <RiThumbUpFill title="Like" className="cursor-pointer transition-colors duration-300 ease-in-out hover:text-[#b8b8b8]"/>
                <RiThumbDownFill title="Dislike" className="cursor-pointer transition-colors duration-300 ease-in-out hover:text-[#b8b8b8]"/>
                {/* {isLiked ? <BsCheck title='Remove from List'/> : <AiOutlinePlus title='Add to my List'/>} */}
              </div>
              <div className="text-xl text-white">
                <BiChevronDown title="More Info" className="cursor-pointer transition-colors duration-300 ease-in-out hover:text-[#b8b8b8]"/>
              </div>
            </div>

            <div>
              <ul className="flex gap-4 text-white">
                {movie.genres.map((genre) => (
                  <li key={genre}>{genre}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


export default Card;


