import React from "react";
import { FaCode, FaPaintBrush, FaMobileAlt } from "react-icons/fa";

const Services = () => {
  const services = [
    {
      id: 1,
      icon: <FaCode size={30} />,
      title: "Web Development",
      desc: "Building responsive and high-quality websites with React and modern tools.",
    },
    {
      id: 2,
      icon: <FaPaintBrush size={30} />,
      title: "UI/UX Design",
      desc: "Designing clean and user-friendly interfaces that engage users.",
    },
    {
      id: 3,
      icon: <FaMobileAlt size={30} />,
      title: "Mobile-Friendly",
      desc: "Creating mobile-first layouts that look great on all screen sizes.",
    },
  ];

  return (
    <div name="services" className="w-full bg-black text-white py-20">
      <div className="max-w-screen-lg mx-auto px-4">
        <div className="pb-8">
          <p className="text-4xl font-bold border-b-4 border-primary inline">
            Services
          </p>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map(({ id, icon, title, desc }) => (
            <div
              key={id}
              className="bg-gray-800 rounded-lg shadow-md p-6 text-center hover:scale-105 duration-300"
            >
              <div className="text-primary mb-4">{icon}</div>
              <h3 className="text-2xl font-bold mb-2">{title}</h3>
              <p className="text-gray-300">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;

