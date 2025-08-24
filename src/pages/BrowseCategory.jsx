import React from "react";
import Cards from './Cards'
import myphoto from "../assets/images.jpeg"


const BrowsCategory = () => {


    const Data_Cards = [

        {
            img: myphoto,
            Product_Name: "Minimalist Desk Lamp",
            price: "44.99$",
            Author: "By Modern House",
            description: "A sleek and modern desk lamp perfect for your workspace."

        },

        {
            img: "https://images.unsplash.com/photo-1753109818542-cc0e34d98a76?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDJ8fGRlc2slMjBsYW1wfGVufDB8fDB8fHww",
            Product_Name: "Minimalist Desk Lamp",
            price: "54.99$",
            Author: "By Modern House",
            description: "A sleek and modern desk lamp perfect for your workspace."

        },
        
        {
            img: "https://images.unsplash.com/photo-1633414202987-efee1fee1725?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fGRlc2slMjBsYW1wfGVufDB8fDB8fHww",
            Product_Name: "Minimalist Desk Lamp",
            price: "54.99$",
            Author: "By Modern House",
            description: "A sleek and modern desk lamp perfect for your workspace."

        },
        


    ]


    return (

        <div className=" py-10 px-30 mt-10 bg-gray-100 " >
            <span className="mt-8 text-2xl font-bold  px-18">Browse By Category</span>
            <div className="bg-blue-50 w-[50%] mx-auto my-10">

                    {/* <h1>filter menus</h1> */}
                <button className="bg-gray-700 cursor-pointer rounded text-[12px] text-white px-4 py-2">All Produts</button>

                <button className="cursor-pointer rounded text-[12px]  px-4 py-2">Electronics</button>
                <button className="cursor-pointer rounded text-[12px]  px-4 py-2">Clothing</button>
                <button className="cursor-pointer rounded text-[12px]  px-4 py-2">Home & Garden</button>
                <button className="cursor-pointer rounded text-[12px]  px-4 py-2">Accessories</button>

            </div>
                {/* filter Card */}
            <div className="flex flex-wrap gap-7 px-20">

                {

                    Data_Cards.map((Card)=>(

                            <Cards data ={Card}/>

                    ))
                }







            </div>
            <div className="flex items-center justify-center  w-[85%] mt-10  ">
            <button className =' flex   mt-4 w- items-center justify-center  bg-gray-300 cursor-pointer transition  duration-300 ease-in hover:bg-gray-100  px-4 py-1 rounded-md'>View More Products</button>
            </div>
        </div>
    )
}

export default BrowsCategory