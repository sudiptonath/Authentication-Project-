import React, { useContext } from 'react';
import { AuthContext } from '../Providers/AuthProvider';

const Profile = () => {
    const { user } = useContext(AuthContext);
    // console.log(user);
    const { email, displayName, photoURL } = user;
    return (
        <div className='flex justify-between mb-12'>
            <div></div>
            <div className='w-1/3 border-2 font-semibold p-5 rounded-xl'>
            <div className=''><img className='w-20 rounded-full' src={photoURL} alt="" /></div>
            <h2 className='flex  gap-2'>Name : <div className='font-normal'>{displayName}</div></h2>
            <h2 className='flex  gap-2'>Email Address : <div className='font-normal'>{email}</div></h2>
        </div>
        </div>
    );
};

export default Profile;