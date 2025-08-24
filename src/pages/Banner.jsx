import React from "react";

const Banner =() =>{



    return(

        <div className="py-15 my-8 bg-gray-600 text-white flex flex-col justify-center items-center">
        <h1 className="text-3xl font-bold mb-4"> Ready to start selling </h1>
        <span className="text-lg text-center">Join our marketplace today and reach customers looking for quality products <br /> like yours.</span>
        <button className="bg-white text-black cursor-pointer transition duration-300 ease-in hover:bg-black py-2 px-2 rounded-md hover:text-white mt-4">Become a Vender</button>
        </div>
    )
}
export default Banner
