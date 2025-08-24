import React from "react"
import Hero from './HeroSection'
import Feature_Products from "./FeatureProducts"
import BrowsCategory from "./BrowseCategory"
import Choose from "./Chosseus"
import Products from "./Products"
import Banner from "./Banner"

const Home_page = () => {


    return (

        <main>

            <Hero/>
            <Feature_Products/>
            <BrowsCategory />
            <Choose />
            <Banner />
        </main>
    )

}
export default Home_page
