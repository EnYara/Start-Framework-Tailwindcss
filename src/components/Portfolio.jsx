import React, { useState } from "react";
import img1 from "../assets/port1.png";
import img2 from "../assets/port2.png";
import img3 from "../assets/port3.png";
import img4 from "../assets/port1.png";
import img5 from "../assets/port2.png";
import img6 from "../assets/port3.png";

const allProjects = [
  { id: 1, image: img1, category: "App" },
  { id: 2, image: img2, category: "Web" },
  { id: 3, image: img3, category: "Card" },
  { id: 4, image: img4, category: "App" },
  { id: 5, image: img5, category: "Web" },
  { id: 6, image: img6, category: "Card" },
];

const categories = ["All", "App", "Card", "Web"];

const Portfolio = () => {
  const [selected, setSelected] = useState("All");

  const filteredProjects =
    selected === "All"
      ? allProjects
      : allProjects.filter((item) => item.category === selected);

  return (
    <section id="portfolio" className="py-20 border bg-black text-white">
      <div className="text-center mb-12 bg-black text-white">
        <h2 className="text-4xl font-bold mb-2 bg-black text-white">My Portfolio</h2>
        <p className="text-gray-500 bg-black text-white">Check out some of my work</p>
      </div>

      <div className="flex justify-center space-x-4 mb-8 bg-black text-white">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`px-4 py-2 rounded-full border bg-black text-white ${
              selected === cat
                ? "bg-gray-600 text-white"
                : "bg-black text-gray-700"
            } transition`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4 md:px-20 bg-black text-white">
        {filteredProjects.map((item) => (
          <div key={item.id} className="rounded overflow-hidden shadow-lg bg-black text-white">
            <img src={item.image} alt={`Project ${item.id}`} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;