import React from "react";
import { BsStars } from "react-icons/bs";
import { RiTruckLine } from "react-icons/ri";
import { SiAdguard } from "react-icons/si";
const Choose = () => {



    return (

        <div className="py-10 px-30 ">

            <div className="flex items-center justify-center  w-[85%] mt-5  ">
                <h2 className=' flex items-center justify-center font-bold text-3xl px-4 py-1 '>Why Chosse Us</h2>
            </div>


            <div className="flex gap-7 my-10">

                {/* box */}

                <div className="flex flex-col justify-center items-center border barder-gray-300 rounded-md p-6">
                    <div className="bg-gray-200 p-4 rounded-[50%] w-[80px] h-[80px] flex justify-center items-center ">
                        <BsStars size={40} />
                    </div>
                    <h3 className="mt-6 font-semibold text-[19]">Quality Products</h3>
                    <p className="text-gray-500">Carefully curated selection of high-quality <br />
                        products from trusted venders and brands.</p>
                </div>

                      {/* box */}

                <div className="flex flex-col justify-center items-center border barder-gray-300 rounded-md p-6">
                    <div className="bg-gray-200 p-4 rounded-[50%] w-[80px] h-[80px] flex justify-center items-center ">
                        < RiTruckLine size= {40} />
                    </div>
                    <h3 className="mt-6 font-semibold text-[19]">Quality Products</h3>
                    <p className="text-gray-500">Carefully curated selection of high-quality <br />
                        products from trusted venders and brands.</p>
                </div>
               
                     {/* box */}

                <div className="flex flex-col justify-center items-center border barder-gray-300 rounded-md p-6">
                    <div className="bg-gray-200 p-4 rounded-[50%] w-[80px] h-[80px] flex justify-center items-center ">
                        <SiAdguard size={40} />
                    </div>
                    <h3 className="mt-6 font-semibold text-[19]">Quality Products</h3>
                    <p className="text-gray-500">Carefully curated selection of high-quality <br />
                        products from trusted venders and brands.</p>
                </div>
               


            </div>
        </div>
    )
}
export default Choose            
