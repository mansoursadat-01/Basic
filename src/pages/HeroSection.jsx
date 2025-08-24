import React from "react";

const Hero = () => {




    return (


        <section className="bg-gray-200 flex  felx-col md:flex-row gap-15 items-center justify-center p-30 md:gap-8">
            {/* content */}

            <div>
                <h1 className=" text-5xl font-bold">Minimailst design</h1>
                <h1 className=" text-5xl font-bold">Minimailst quality</h1>
                <p className="text-gray-500 mt-4 font-semibold ">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente sed reprehenderit,<br /> a corporis magnam animi nemo dicta ad voluptate corrupti autem nesciunt eos cum! Modi ut minus consequatur dolorum iste?</p>
                <div className="flex gap-4  mt-4">
                    <button className="bg-gray-700 cursor-pointer transition  duration-300 ease-in hover:bg-black  px-4 py-2 rounded-md text-white ">Shop Now</button>
                    <button className="bg-white border-gray-200 cursor-pointer transition  duration-300 ease-in hover:bg-sky-50   px-4 py-2 rounded-md text-black ">Learn More</button>
                </div>

            </div>


            {/* image */}
            <div className="relative z-0">



                <div className="relative   z-10 overflow-hidden  ">
                    <img className=" w-[500px] h-[150px] md:w-[500px] md:h-[200px] lg:h-[400px] lg:w-[550px] rounded-md "

                    src="https://images.unsplash.com/photo-1621177555452-bedbe4c28879?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZGVzayUyMGxhbXB8ZW58MHx8MHx8fDA%3D" alt="" />

                </div>

                <div className="absolute -right-10 -bottom-10 bg-yellow-900 w-[200px] h-[200px] z-0 rounded-md">

                </div>



            </div>

        </section>


    )


}

export default Hero