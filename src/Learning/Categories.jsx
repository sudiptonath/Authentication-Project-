import React from 'react';
import { Link } from 'react-router-dom';

const Categories = ({categories}) => {
    return (
        <div className='grid grid-cols-5 gap-3'>
           {
            categories.map(category => (
                <Link key={category.lesson_no} to={`/category/${category.lesson_no}`}>
                <button className='btn '>Lesson NO :{category.lesson_no}</button>
                </Link>
            ))
           }
        </div>
    );
};

export default Categories;