import React, { useContext } from 'react';
import Welcome from './Welcome';
import { AuthContext } from '../Providers/AuthProvider';
import Banner from './Banner';
import AboutVoca from './AboutVoca';
import Success from './Success';
import Course from './Course';
import Fun from './Fun';

const Home = () => {
    const { user } = useContext(AuthContext);
    return (
        <div className='px-6 md:px-2'>
            {
                user && <>
                    <div className='px-3'><Welcome></Welcome></div>
                </>
            }
            <Banner></Banner>
            <AboutVoca></AboutVoca>
            <Success></Success>
            <Course></Course>
            <Fun></Fun>
        </div>
    );
};

export default Home;