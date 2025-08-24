import Reac from "react";
import { CiShoppingCart, CiUser } from "react-icons/ci";
import Heart from "./Heart";

const Card = ({data}) => {



    const {img, Product_Name, price, author, description } = data

    return (

        < div className = "relative bg-gray-100 w-[300px] rounded-md overflow-hidden shadow-md" >
                <img className="w-full h-[330px] "

                    src={img} alt="no loded" />

                <div className="p-3 ">
                    <div className="flex justify-between">
                        <h3 className="font-bold">{Product_Name}</h3>
                        <span className="font-bold">{price}</span>
                    </div>

                    <p className="text-gray-500 mt-4 font-semibold">{author}</p>
                    <p className="text-gray-500 mt-4 ">{description}</p>

                    <button className="flex gap-2  mt-4 w-full items-center justify-center gap-5 bg-gray-700 cursor-pointer transition  duration-300 ease-in hover:bg-black  px-4 py-2 rounded-md ">
                        <CiShoppingCart size={25} color="white" />
                        <span className="text-white font-bold">Add to Card</span>
                    </button>
                </div>

                    <div className=" absolute top-1 left-1 bg-gray-800 rounded-lg p-1 px-3  inline ">
                        <span className="text-white flex justify-center items-center" >Feature</span>
                    </div>
                    <div className="absolute -top-2 right-3">

                        <Heart />

                    </div>
            </div >
    )
    
}

export default Card

