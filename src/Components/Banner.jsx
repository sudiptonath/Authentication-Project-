import React from 'react';

const Banner = () => {
  const title = ' A Vocabulary Learning Application';
  const subtitle = 'Expand Your Vocabulary with Interactive Lessons, Daily Challenges, and Engaging Word Games.';
  const btn = "Let's Learn";
  return (
    <div className="carousel w-full mt-7">
      <div id="slide1" className="carousel-item relative w-full h-96">
        <img
          src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center text-center ">
          <div>
            <h2 className="text-4xl font-bold"> {title}</h2>
            <p className="text-lg mt-2 ">{subtitle}</p>
            <button className='border-2 px-9 py-2 hover:bg-purple-200 border-purple-400 rounded-xl mt-3 font-semibold'>{btn}</button>
          </div>
        </div>
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide4" className="btn btn-circle">❮</a>
          <a href="#slide2" className="btn btn-circle">❯</a>
        </div>
      </div>

      <div id="slide2" className="carousel-item relative w-full h-96">
        <img
          src="https://images.unsplash.com/photo-1494599948593-3dafe8338d71"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center text-center ">
          <div>
            <h2 className="text-4xl font-bold"> {title}</h2>
            <p className="text-lg mt-2">{subtitle}</p>
            <button className='border-2 px-9 py-2 hover:bg-purple-200 border-purple-400 rounded-xl mt-3 font-semibold'>{btn}</button>
          </div>
        </div>
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide1" className="btn btn-circle">❮</a>
          <a href="#slide3" className="btn btn-circle">❯</a>
        </div>
      </div>

      <div id="slide3" className="carousel-item relative w-full h-96">
        <img
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
          className="w-full h-full object-cover"
        />
        {/* Centered Text content for Slide 3 */}
        <div className="absolute inset-0 flex items-center justify-center text-center text-white">
          <div>
            <h2 className="text-4xl font-bold"> {title}</h2>
            <p className="text-lg mt-2">{subtitle}</p>
            <button className='border-2 px-9 py-2 hover:bg-purple-200 border-purple-400 rounded-xl mt-3 font-semibold hover:text-black'>{btn}</button>
          </div>
        </div>
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide2" className="btn btn-circle">❮</a>
          <a href="#slide4" className="btn btn-circle">❯</a>
        </div>
      </div>

      <div id="slide4" className="carousel-item relative w-full h-96">
        <img
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center text-center text-white">
          <div>
            <h2 className="text-4xl font-bold">{title}</h2>
            <p className="text-lg mt-2">{subtitle}</p>
            <button className='border-2 px-9 py-2 hover:bg-purple-200 border-purple-400 rounded-xl mt-3 font-semibold'>{btn}</button>
          </div>
        </div>
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide3" className="btn btn-circle">❮</a>
          <a href="#slide1" className="btn btn-circle">❯</a>
        </div>
      </div>
    </div>




  );
};

export default Banner;