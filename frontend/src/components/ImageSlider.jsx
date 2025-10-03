import React, { useState } from 'react'

function ImageSlider({slides}) {
const [index,setIndex]=useState();
const sliderStyle={
  height:"100%",
  position:"relative"
}
    const slideStyle={
     width:"100%",
     height:"100%",
     backgroundImage:`url(${slides[index]})`,
     backgroundPosition:"center",
    backgroundSize:"cover"
    }
  return (
    <div style={sliderStyle}>
        <div style={slideStyle}>

    </div>
    </div>
  
  )
}

export default ImageSlider