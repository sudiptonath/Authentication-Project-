import React from 'react';
import { useParams } from 'react-router-dom';

const LessonCard = () => {
    const {category} = useParams();
    console.log(obj)
    return (
        <div>
            <h2>lesson card{category}</h2>
        </div>
    );
};

export default LessonCard;