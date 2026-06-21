import React from "react";
import CountUp from "react-countup";

const statsData = [
  {
    number: 5000,
    suffix: "+",
    title: "Active Members",
  },
  {
    number: 50,
    suffix: "+",
    title: "Professional Trainers",
  },
  {
    number: 15,
    suffix: "+",
    title: "Years Experience",
  },
  {
    number: 24,
    suffix: "/7",
    title: "Gym Access",
  },
];

const Stats = () => {
  return (
    <section className="bg-secondary py-16">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid md:grid-cols-4 gap-6">
          {statsData.map((item, index) => (
            <div
              key={index}
              className="bg-black border border-accent/30 rounded-2xl p-8 text-center hover:scale-105 transition duration-300 shadow-lg"
            >
              <h2 className="text-4xl font-bold text-primary">
                <CountUp end={item.number} duration={3} />
                {item.suffix}
              </h2>

              <p className="text-white mt-3">
                {item.title}
              </p>

              <div className="w-12 h-1 bg-accent mx-auto mt-4"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;