import React from "react";
import { IoArrowBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const Error = () => {


    const naigat = useNavigate()
    const handleBack = () => {

        naigat(-1)


    }




    return (

        <div style={{ textAlign: "center", margin: "100px" }}>
            <h1> 404 - Page Not Found</h1>
            <p>Sorry ,the page your looking for dosent exist.</p>
            <div onClick={handleBack} className="flex justify-center py-4 cursor-pointer">
                <IoArrowBack />
            </div>

        </div>


    )

}

export default Error 