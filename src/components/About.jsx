import React from "react";

const About = () => {
  return (
    <div name="about" className="w-full  border bg-black text-white py-20">
      <div className="max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full">

        <div className="pb-8">
          <p className="text-4xl font-bold inline border-b-4 border-primary">
            About
          </p>
        </div>

        <p className="text-xl mt-6 text-gray-300">
          I’m Yara, a passionate front-end developer with a strong eye for design and detail. 
          I love turning complex problems into simple, beautiful, and intuitive interfaces.
        </p>

        <br />

        <p className="text-xl text-gray-300">
          Whether I'm coding from scratch or working within a team, I enjoy the creative process of building clean and responsive websites using the latest technologies.
        </p>

      </div>
    </div>
  );
};

export default About;

