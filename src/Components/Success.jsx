import React from "react";
import CountUp from "react-countup";

const Success = () => {
  const userCount = 754;
  const lessonCount = 200;
  const vocabularyCount = 6000;
  const tutorialCount = 50;

  return (
    <div className="mb-16 ">
      <h2 className="text-3xl font-bold text-center mb-10">Dummy Information </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="p-6 bg-white rounded-lg shadow-xl text-center border-t">
          <h3 className="text-xl font-semibold">Users</h3>
          <CountUp end={userCount} duration={4.5} className="text-2xl font-bold  text-emerald-500" />
        </div>
        <div className="p-6 bg-white rounded-lg shadow-xl text-center border-t">
          <h3 className="text-xl font-semibold">Lessons</h3>
          <CountUp end={lessonCount} duration={4.5} className="text-2xl font-bold text-emerald-500" />
        </div>
        <div className="p-6 bg-white rounded-lg shadow-xl text-center border-t">
          <h3 className="text-xl font-semibold">Vocabulary</h3>
          <CountUp end={vocabularyCount} duration={4.5} className="text-2xl font-bold text-emerald-500" />
        </div>
        <div className="p-6 bg-white rounded-lg shadow-xl text-center border-t">
          <h3 className="text-xl font-semibold">Tutorials</h3>
          <CountUp end={tutorialCount} duration={4.5} className="text-2xl font-bold text-emerald-500" />
        </div>
      </div>
    </div>
  );
};

export default Success;
