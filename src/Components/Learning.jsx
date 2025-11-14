import React from 'react';
import { Outlet, useLoaderData } from 'react-router-dom';
import Categories from '../Learning/Categories';
const Learning = () => {
    const categories = useLoaderData();
    return (
        <div className='my-16 '>
            <h2 className='text-center font-bold text-3xl mb-5'>Let's Learn Vocabularies</h2>
           <Categories categories={categories}></Categories>
           
           <Outlet></Outlet>
        </div>
    );
};

export default Learning;