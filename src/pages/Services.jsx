// import React from "react";

// const services =() =>{



//     return(

//         <div>




            
//         </div>
//     )
// }

// export default services

import React, { useState } from 'react';

const FruitFilter = () => {
  const fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Fig', 'Grape'];

  // ۱. تعریف state برای عبارت جستجو
  const [searchTerm, setSearchTerm] = useState('');

  // ۲. فیلتر میوه‌ها با مقایسه حروف کوچک
  const filteredFruits = fruits.filter(fruit =>
    fruit.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="جستجوی میوه..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />

      <ul>
        {filteredFruits.map((fruit, idx) => (
          <li key={idx}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
};

export default FruitFilter;