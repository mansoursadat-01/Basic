import React from "react";
import Card from "./Cards";

const Products = () => {

    const [SeachTerms, SetserchTerms] = React.useState('');


    const produtscards = [
        {
            img: "https://images.unsplash.com/photo-1510074468346-504b4d8a8630?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZGVzayUyMGxhbXB8ZW58MHx8MHx8fDA%3D",
            Product_Name: "Mansour sadat",
            price: "44.99$",
            Author: "By Modern House",
            description: "A sleek and modern desk lamp perfect for your workspace."
        },

        {
            img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGRlc2slMjBsYW1wfGVufDB8fDB8fHww",
            Product_Name: "Minimalist Desk Lamp",
            price: "54.99$",
            Author: "By Modern House",
            description: "A sleek and modern desk lamp perfect for your workspace."
        },

        {
            img: "https://images.unsplash.com/photo-1510074468346-504b4d8a8630?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZGVzayUyMGxhbXB8ZW58MHx8MHx8fDA%3D",
            Product_Name: "Minimalist Desk Lamp",
            price: "44.99$",
            Author: "By Modern House",
            description: "A sleek and modern desk lamp perfect for your workspace."
        },

        {
            img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGRlc2slMjBsYW1wfGVufDB8fDB8fHww",
            Product_Name: "Minimalist Desk Lamp",
            price: "54.99$",
            Author: "By Modern House",
            description: "A sleek and modern desk lamp perfect for your workspace."
        },

        {
            img: "https://images.unsplash.com/photo-1510074468346-504b4d8a8630?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZGVzayUyMGxhbXB8ZW58MHx8MHx8fDA%3D",
            Product_Name: "Minimalist Desk Lamp",
            price: "44.99$",
            Author: "By Modern House",
            description: "A sleek and modern desk lamp perfect for your workspace."
        },

        {
            img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGRlc2slMjBsYW1wfGVufDB8fDB8fHww",
            Product_Name: "Minimalist Desk Lamp",
            price: "54.99$",
            Author: "By Modern House",
            description: "A sleek and modern desk lamp perfect for your workspace."
        },
        {
            img: "https://images.unsplash.com/photo-1510074468346-504b4d8a8630?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZGVzayUyMGxhbXB8ZW58MHx8MHx8fDA%3D",
            Product_Name: "Minimalist Desk Lamp",
            price: "44.99$",
            Author: "By Modern House",
            description: "A sleek and modern desk lamp perfect for your workspace."
        },

        {
            img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGRlc2slMjBsYW1wfGVufDB8fDB8fHww",
            Product_Name: "Minimalist Desk Lamp",
            price: "54.99$",
            Author: "By Modern House",
            description: "A sleek and modern desk lamp perfect for your workspace."
        }
    ]

    const filterData = produtscards.filter(item =>
    item.Product_Name.toLowerCase().includes(SeachTerms.toLowerCase())
  );

  return (
    <>
      <div className="bg-gray-300 py-15 px-15">
        <h2 className="px-20 font-bold text-3xl">Products</h2>
        <input
          type="text"
          value={SeachTerms}
          onChange={e => SetserchTerms(e.target.value)}
          className="border rounded py-2 px-6 mt-6 ml-20 w-full max-w-md"
          placeholder="Search Items"
        />
        {filterData.length === 0 && (
          <p className="mt-4 text-red-600">No Items Found</p>
        )}
      </div>

      <div className="pr-20 px-30 mt-4">
        <div className="flex flex-wrap gap-5">
          {filterData.map((item, idx) => (
            <Card key={idx} data={item} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Products;
