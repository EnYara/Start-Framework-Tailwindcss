import React from "react";
import { FaDownload } from "react-icons/fa";
import avatar from "../assets/avatar.png"; 

const Home = () => {
  return (
    <div name="home" className="h-screen w-full bg-black via-black to-gray-800">
      <div className="max-w-screen-lg mx-auto flex flex-col items-center justify-center h-full px-4 md:flex-row">
        
        <div className="flex flex-col justify-center h-full text-white">
          <h2 className="text-4xl sm:text-7xl font-bold text-white">
            I'm Yara
          </h2>
          <p className="py-4 max-w-md text-white-400">
            A creative and passionate front-end web developer.
          </p>

          <div>
            <button className="bg-gray text-white px-6 py-2 rounded hover:bg-gray-700 transition">
              Download CV
              <span className="ml-2 group-hover:rotate-180 duration-300">
                <FaDownload />
              </span>
            </button>
          </div>
        </div>

        <div>
         <img
  src={avatar}
  alt="my profile"
  className="rounded-2xl mx-auto w-30 md:w-50"
/>

        </div>
      </div>
    </div>
  );
};

export default Home;


