import React, { Component } from 'react'
import Cart from './Cart'

export default class products extends Component {

    constructor(){
        super()
        this.state={
            prod:["Book A","Book B"],
            isClick:false
        }
    }
    handleClick=()=>{
       this.setState(!this.state.isClick)
    }

  render() {
    return (
      <div>
        {this.state.prod.map((magic)=>{
            console.log(magic)
          return <div>
            <span>{magic}</span> 
            <button onClick={this.handleClick}>Add to Card</button>
            {this.state.isClick?<Cart max={}></Cart>:}
          </div>
        })}

      </div>
    )
  }
}
