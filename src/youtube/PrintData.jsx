import React, { Fragment } from 'react'
import "./PrintData.css";

const PrintData = (props) => {
    console.log(props)
    let {thumbnailUrl,title}=props.data
  return (
        
        <div onClick={()=>{props.fun(props.data)}} className='smallbox'>
            <img height={70} width={130} src={thumbnailUrl} alt="" />
           <span >{title}</span>
        </div>
        
   
  )
}

export default PrintData