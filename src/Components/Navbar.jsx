import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AuthContext } from '../Providers/AuthProvider';
import { FaUserCircle } from "react-icons/fa";
const Navbar = () => {
        const { logOutUser, user } = useContext(AuthContext);
    const handleLogOut = () => {
        logOutUser()
            .then(result => {
                // console.log(result.user);
            })
            // .catch(error => console.log('Error', error.message));
    }
    const links = <>
        <li><NavLink to='/'>Home</NavLink></li>
        <li><NavLink to='/learning'>Start Learning</NavLink></li>
        {
            user && <>
            <li><NavLink to='/tutorials'>Tutorials</NavLink></li>
            </>
        }
        <li><NavLink to='/about'>About Us</NavLink></li>
    </>
    return (
        <div className="navbar bg-base-100 items-center">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow gap-3">
                        {links}
                    </ul>
                </div>
                <a className="btn btn-ghost text-xl">Lingo Bingo</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="flex font-semibold text-gray-500 px-1 gap-5 ">
                    {links}
                </ul>
            </div>
            <div className="navbar-end gap-3">
                {
                    user ?
                        <>
                            <a className='border-2 border-y-green-300 border-x-red-400 px-5 py-1 rounded-xl font-semibold' onClick={handleLogOut}>Log Out</a>
                            <Link to='/profile'><span className='text-3xl'><FaUserCircle /></span></Link>
                        </>
                        :
                        <>
                            <Link to='/login'> <button className="px-5 py-1 font-semibold border-2 border-green-300 rounded-xl">Log In</button></Link>
                            <Link to='/register'> <button className="px-5 py-1 font-semibold border-2 border-green-300 rounded-xl">Register</button></Link>
                        </>
                }
                

            </div>
            {/* <Link to='/profile'><span className='text-3xl'><FaUserCircle /></span></Link> */}
        </div>
    );
};

export default Navbar;