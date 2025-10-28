import React from 'react'
import "./Notfound.css"
import Lottie from "lottie-react";
import animation from "../../../public/animation (3).json"

const Notfound = () => {
  return (
    <>
      <div className="main_div flex justify-center items-center w-full h-screen bg-green-300">
      <h1>not found</h1>
      <Lottie animationData={animation}/>

      </div>
      
    </>
  )
}

export default Notfound
