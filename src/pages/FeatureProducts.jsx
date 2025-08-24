import React from "react";
import Card from "./Cards";



const Feature_Products = () => {


    const Data_Cards = [

{
        img:"https://images.unsplash.com/photo-1510074468346-504b4d8a8630?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZGVzayUyMGxhbXB8ZW58MHx8MHx8fDA%3D",
        Product_Name : "Minimalist Desk Lamp",
        price: "44.99$",
        Author: "By Modern House",
        description:"A sleek and modern desk lamp perfect for your workspace."
        
},

{
        img:"https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGRlc2slMjBsYW1wfGVufDB8fDB8fHww",
        Product_Name : "Minimalist Desk Lamp",
        price: "54.99$",
        Author: "By Modern House",
        description:"A sleek and modern desk lamp perfect for your workspace."
        
},
{
        img:"https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGRlc2slMjBsYW1wfGVufDB8fDB8fHww",
        Product_Name : "Minimalist Desk Lamp",
        price: "54.99$",
        Author: "By Modern House",
        description:"A sleek and modern desk lamp perfect for your workspace."
        
}



    ]

    return (

        <div className="py-10 px-30 mt-10 " >
            <h2 className="font-bold text-2xl mb-5">Featured Produts</h2>

            <div className="flex gap-8">
                <Card data = {Data_Cards[0]}/>
                <Card  data ={Data_Cards[1]}/>
                <Card data= {Data_Cards[2]}/>
                
                

            </div>
        </div>
    )


}
export default Feature_Products