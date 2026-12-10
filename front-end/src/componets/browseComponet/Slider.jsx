import React from 'react'
import CardSlider from './CardSlider'

const Slider = ({movies}) => {
   function getMoviesFromRange(from, to){
        return movies.slice(from, to)
    }
  return (
    <div>
        <CardSlider title='Trending Now' data={getMoviesFromRange(10, 20)}/>
        <CardSlider title='New Releases' data={getMoviesFromRange(50, 60)}/>
        <CardSlider title='Blockbuster Movie' data={getMoviesFromRange(20, 30)}/>
        <CardSlider title='Popular On Netflix' data={getMoviesFromRange(30, 40)}/>
        <CardSlider title='Action Movie' data={getMoviesFromRange(40, 50)}/>
        <CardSlider title='Epic' data={getMoviesFromRange(0, 10)}/>
    </div>
  )
}

export default Slider