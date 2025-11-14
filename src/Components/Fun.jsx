import React from 'react';

const Fun = () => {
    return (
        <div className='mb-16'>
            <h2 className='text-3xl font-bold mb-10 text-center'>Fun  Vocabularies </h2>
            <div className='border-2 p-5 rounded-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 border-green-700'>
                <div className='border p-3 rounded-xl border-green-500 pl-5'>
                <li className=''><span className='font-bold'>Scrumptious</span>: Delicious; extremely appetizing.</li>
                <li><span className='font-bold'>Sizzle</span>: The sound of food frying or grilling.</li>
                <li><span className='font-bold'>Nosh</span>: To snack or eat lightly.</li>
                <li><span className='font-bold'>Gallop</span>: The fastest pace of a horse.</li>
                <li><span className='font-bold'>Pounce</span>: To suddenly jump or spring.</li>
                <li><span className='font-bold'>Gust</span>: A sudden, strong rush of wind.</li>
                </div>
                {/* -- */}
                <div className='border p-3 rounded-xl border-green-500 pl-5'>
                    <li><span className='font-bold'>Amber</span>: A warm, golden-yellow color.</li>
                    <li><span className='font-bold'>Verdant</span>: Green with vegetation.</li>
                    <li><span className='font-bold'>Whimsical</span>: Playfully quaint or fancifu</li>
                    <li><span className='font-bold'>Chipper</span>: Cheerful and lively</li>
                    <li><span className='font-bold'>Sprightly</span>: Full of energy and vitality</li>
                    <li><span className='font-bold'>Ahoy</span>: A greeting, like "Hello!"</li>
                </div>
                {/* --- */}
                <div className='border p-3 rounded-xl border-green-500 pl-5'>
                    <li><span className='font-bold'>Spellbound</span> : Enchanted or fascinated.</li>
                    <li><span className='font-bold'>Charisma</span>: A magnetic charm or appeal.</li>
                    <li><span className='font-bold'>Illusion</span>: A deceptive appearance or impression.</li>
                    <li><span className='font-bold'>Hunky-dory</span>: Fine or okay.</li>
                    <li><span className='font-bold'>Chuckle</span>: A quiet or suppressed laugh.</li>
                    <li><span className='font-bold'>Cackle</span>: A loud and shrill laugh.</li>
                </div>
            </div>
        </div>
    );
};

export default Fun;