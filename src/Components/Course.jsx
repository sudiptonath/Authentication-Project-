import React from 'react';
import one from '../assets/one.webp';
import three from '../assets/three.webp';
import four from '../assets/four.webp';
const Course = () => {
    return (
        <div className='mb-16 '>
            <h2 className='text-3xl font-bold mb-10 text-center'>Our Vocabulary Course</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
                <div className="card bg-base-100 w-96 h-96 shadow-xl">
                    <figure>
                        <img src={one} alt="Vocabulary Book" />
                    </figure>

                    <div className="card-body">
                        <h2 className="card-title">Starter Vocabulary</h2>
                        <p className='font-semibold text-gray-500'>Price : $50</p>
                        <div className='items-center flex'><div className='text-xl font-semibold'>Rating :</div><div className="rating">
                            <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500" />
                            <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500"  />
                            <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500"  defaultChecked/>
                            <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500" />
                            <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500" />
                        </div></div>
                        <div className="card-actions justify-end">
                            <button className="border-2 px-5 py-1 font-semibold text-green-700 border-green-500 rounded-lg hover:bg-base-300">Buy Now</button>
                        </div>
                    </div>
                </div>
                <div className="card bg-base-100 w-96 h-96 shadow-xl">
                    <figure>
                        <img className='' src={four} alt="" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Advanced Vocabulary</h2>
                        <p className='font-semibold text-gray-500 '>Price : $75</p>
                        <div className='items-center flex'><div className='text-xl font-semibold'>Rating :</div><div className="rating">
                            <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500" />
                            <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500"  />
                            <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500"  />
                            <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500" defaultChecked/>
                            <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500" />
                        </div></div>
                        <div className="card-actions justify-end">
                            <button className="border-2 px-5 py-1 font-semibold text-green-700 border-green-500 rounded-lg hover:bg-base-300">Buy Now</button>
                        </div>
                    </div>
                </div>
                <div className="card bg-base-100 w-96 h-96 shadow-xl">
                    <figure>
                        <img className='' src={three} alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Master Vocabulary</h2>
                        <p className='font-semibold text-gray-500'>Price : $100 </p>
                        <div className='items-center flex'><div className='text-xl font-semibold'>Rating :</div><div className="rating">
                            <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500" />
                            <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500"  />
                            <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500"  />
                            <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500" />
                            <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500" defaultChecked/>
                        </div></div>
                        <div className="card-actions justify-end">
                            <button className="border-2 px-5 py-1 font-semibold text-green-700 border-green-500 rounded-lg hover:bg-base-300">Buy Now</button>
                        </div>
                    </div>
                </div>

                {/* ---- */}
            </div>
        </div>
    );
};

export default Course;