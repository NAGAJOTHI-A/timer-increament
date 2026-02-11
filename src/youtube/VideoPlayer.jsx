import React, { Fragment } from 'react'
import "./VideoPlayer.css";

const VideoPlayer = ({dingi}) => {
    console.log(dingi)
  return (
    
    <Fragment className='videocont'>
        <video controls autoPlay muted src={dingi}></video>
    
    </Fragment>
  )
} 

export default VideoPlayer