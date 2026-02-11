import React, { useState } from 'react'
import Container from './youtube/Container'
import video from "./youtube/video.json";


const App = () => {

  let [state,setState]=useState(video)
  let [vid,setVid] =useState(null)

  let handlePlay=(magi)=>{
     setVid(magi.videoUrl)
  }
  return (
    <Container dinga={state} dingi={vid} fun={handlePlay}></Container>
  )
}

export default App