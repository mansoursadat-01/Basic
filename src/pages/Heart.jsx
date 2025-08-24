import React from "react";
import { useState } from "react";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";

const Heart = () =>{

    const [liked ,setliked] =useState(false)

    return(


        <div className="bg-gray-50 opacity-70 w-10 h-10 mt-4 flex items-center justify-center rounded-[50%]">
            {
                liked ? <FaHeart size={20} color="red" onClick={()=> setliked(false)} /> :<CiHeart size={20} onClick={()=> setliked(true) }/>
            }
        </div>
    )


}

export default Heart