import React from "react";
import avatar from "../assets/avatar.png";

function Landing() {
  return (
    <section
      id="home"
      className="bg-black text-white min-h-screen flex items-center justify-center text-center"
    >
      <div>
        <img
          src={avatar}
          alt="avatar"
          className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-[#33d1cc]"
        />
        <h2 className="text-3xl md:text-4xl font-bold mb-2">Hello There!</h2>
        <h1 className="text-[#33d1cc] text-4xl md:text-5xl font-bold">I'm Yara Yasser</h1>
      </div>
    </section>
  );
}

export default Landing;

