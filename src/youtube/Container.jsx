import React from 'react'
import VideoPlayer from './VideoPlayer'
import PrintData from './PrintData';
import "./Container.css";
import yticon from '../assets/youtube_logo.png'
import yttext from '../assets/yttxt.png'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMicrophone } from "@fortawesome/free-solid-svg-icons";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { faBell } from "@fortawesome/free-solid-svg-icons";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import ytpro from "../assets/ytpro.webp"
import profile from "../assets/profile.avif"

const Container = ({dinga,dingi,fun}) => {
    console.log(dinga);
    console.log(dingi);
    console.log(fun);
  return (
        <div>
       
        <div className='logocont'>
                <div className='logo1'>
                   <div className='spacehm'></div>
                  <div className='ham'>
                    <FontAwesomeIcon icon={faBars} style={{ fontSize: "20px" }}/>
                  </div>
                  <div className='ytlogo'>
                    <div className='ytlogmain'>
                      <img src={yticon} alt="" />
                    </div>
                    <div className='textlogo'>
                      <img src={yttext} alt="" />
                    </div>
                  </div>
                  <div className='spacel'></div>
                </div>
                <div className='logo2'>
                  
                  <div className='inputlg2'>

                     <input type="text" placeholder='Search'/>
                     <div className='voiceinput'>
                      <FontAwesomeIcon icon={faSearch} className="fa-icon" style={{ fontSize: "20px" }}/>

                     </div>
                  </div>
                  <div className='searchlg2'>
                      <FontAwesomeIcon icon={faMicrophone} className="fa-icon-micro" style={{ fontSize: "20px" }}/>
                  </div>
                  
                </div>
                <div className='logo3'>
                  <div className='create'>
                    <div className='addicon'>
                        <FontAwesomeIcon icon={faPlus}  style={{ fontSize: "19px" }} className="plus-icon"/>
                    </div>
                    <div className='cricon'>
                      <p className='cricontext'>Create</p>
                    </div>
                  </div>
                  <div className='notify'>
                    <FontAwesomeIcon icon={faBell} style={{ fontSize: "20px" }} className="notify-icon"/>
                  </div>
                  <div className='profile'>
                   <img src={profile} alt="" />
                  </div>
                </div>

        </div>
        <div className="layout">
            

            <div className="videocont">
             <VideoPlayer dingi={dingi}></VideoPlayer>
            </div>
            <div className="sidecont">
                {
                      dinga.map((magic)=>{
                        return <PrintData data={magic} fun={fun}></PrintData>
                      })
                }
            </div>
        </div>
       </div>
  )
}

export default Container