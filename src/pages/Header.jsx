import React from "react";
import { CiShoppingCart } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { ImOpt } from "react-icons/im";
import { RxHamburgerMenu } from "react-icons/rx";
import { NavLink } from "react-router-dom";

const HeaderSec = () => {


    return (


        <header className="  bg-gray-100  shadow  ">
            {/* logo */}
            <div className="container mx-auto flex items-center lg:px-[100px] p-4 justify-between   ">


                <span className='font-bold text-2xl '>Commerce</span>


                {/* navigation */}
                <nav className="hidden lg:block">
                    <ul className='flex gap-4'>
                        <NavLink to={"/Home"}>Home</NavLink>
                        <NavLink to={"/products"}>products</NavLink>
                        <NavLink to={"/Services"}>Services</NavLink>
                        <NavLink to={"/About"}>About</NavLink>
                        <NavLink to={"/Contact"}>Contact</NavLink>
                    </ul>
                </nav>


                {/* cart and signin */}
                <div className='flex gap-4 hidden lg:flex'>

                    <div className="bg-white border-gray-gray-300 p-2 px-3 rounded-lg hover:bg-gray-100 courser-pointer flex items-center justify-center trsnsition duration-30 ease-in ">
                        <button >
                            <CiShoppingCart size={25} />
                        </button>

                    </div>


                    <button className="flex gap-2 items-center justify-between bg-gray-700 cursor-pointer transition  duration-300 ease-in hover:bg-black  px-4 py-2 rounded-md ">
                        <CiUser size={25} color="white" />
                        <span className="text-white">Sign in</span>
                    </button>
                </div>

                <div className="lg:hidden bg-gray-50 border-gray-300 p-2 px-3 rounded-lg ">
                    <RxHamburgerMenu/>
                </div>


            </div>
        </header>

    )

}

export default HeaderSec