import React from "react";
import { Outlet } from "react-router-dom";
import FooterSec from "./Footer";
import HeaderSec from "./Header";





const Layout = () => {



    return (


        <div>
            <HeaderSec />

            <Outlet />

            <FooterSec />

        </div>
    )


}

export default Layout