import React from 'react';
import { categories } from '../assets/assets';
import { useNavigate } from 'react-router-dom'; // ✅ Import useNavigate from React Router

const Categories = () => {
  const navigate = useNavigate(); // ✅ Initialize navigate

  return (
    <div className='mt-16'>
      <p className='text-2xl md:text-4xl font-medium'>Categories</p>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 mt-6 gap-6'>
        {categories.map((category, index) => (
          <div
            key={index}
            className='group cursor-pointer py-5 px-3 gap-2 rounded-lg flex flex-col justify-center items-center'
            style={{ backgroundColor: category.bgColor }}
            onClick={() => {
              navigate(`/products/${category.path.toLowerCase()}`);
              window.scrollTo(0, 0); // ✅ Use window.scrollTo
            }}
          >
            <img
              src={category.image}
              alt={category.text}
              className='group-hover:scale-110 transition-transform duration-200 max-w-28'
            />
            <p className='text-sm font-medium'>{category.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
