import { useRef, useState } from "react";
import Card from "./Card";
import { AiOutlineLeft, AiOutlineRight } from "react-icons/ai";

const CardSlider = ({ data, title }) => {
  const [showControls, setShowControls] = useState(false);
  const [sliderPosition, setSliderPosition] = useState(0);
  const listref = useRef(null);

  function handleDirection(direction) {
    console.log("button was clicked!");
    if (direction === "left" && sliderPosition > 0) {
      console.log("left button clicked");
      setSliderPosition((prev) => prev - 1);
    }

    if (direction === "right" && sliderPosition < 5) {
      console.log("right button clicked");
      setSliderPosition((prev) => prev + 1);
    }
  }

  return (
    <div className="relative flex flex-col gap-4 py-4" onMouseEnter={() => setShowControls(true)} onMouseLeave={() => setShowControls(false)}>
      <h1 className="ml-7 text-white">{title}</h1>

      <div className="relative flex h-full items-center">
        <div
          className={`absolute left-0 z-[99] flex h-full w-12 items-center justify-center bg-black/50 text-3xl text-white cursor-pointer transition-opacity duration-300 ${
            showControls ? "opacity-100" : "opacity-0"
          }`}
        >
          <AiOutlineLeft onClick={() => handleDirection("left")} />
        </div>
        <div className="w-full overflow-x-clip">
              <div
          className="ml-7 flex w-max gap-2 transition-transform duration-300 ease-in-out"
          style={{
            transform: `translateX(-${sliderPosition * 230}px)`,
            transition: "transform 0.3s ease",
          }}
          ref={listref}
        >
          {data.map((movie, index) => {
            return <Card movie={movie} index={index} key={movie.id} />;
          })}
        </div>
        </div>
        
        <div
          className={`absolute right-0 z-[99] flex h-full w-12 items-center justify-center bg-black/50 text-3xl text-white cursor-pointer transition-opacity duration-300 ${
            showControls ? "opacity-100" : "opacity-0"
          }`}
        >
          <AiOutlineRight onClick={() => handleDirection("right")} />
        </div>
      </div>
    </div>
  );
};

export default CardSlider;
