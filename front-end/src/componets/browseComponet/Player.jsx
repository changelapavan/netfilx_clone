import React from 'react'
import {BsArrowLeft} from 'react-icons/bs'
import video from '../../assets/sample_player_video.mp4'
import { useNavigate } from 'react-router-dom'

const Player = () => {
    const navigate = useNavigate();
  return (
    <div>
        <div className='w-full h-full'>
            <div className='absolute p-2 z-1'>
                <BsArrowLeft className='font-bold text-2xl text-white' onClick = {() => navigate(-1)}/>
            </div>
            {/* <p>hello this is video player page</p> */}
            <video className='w-full h-full object-cover' src={video} autoPlay loop controls muted></video>
        </div>
    </div>
  )
}

export default Player