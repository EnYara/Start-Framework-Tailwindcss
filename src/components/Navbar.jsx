import React from "react";
import { Link } from "react-scroll";
// import { Link } from 'react-router-dom';

const Navbar = () => {
  const links = [
    { id: 1, to: "home", label: "Home" },
    { id: 2, to: "about", label: "About" },
    { id: 3, to: "services", label: "Services" },
    { id: 4, to: "portfolio", label: "Portfolio" },
    { id: 5, to: "contact", label: "Contact" },
  ];

  return (
    // <nav>
    //   <Link to="/">Home</Link> | 
    //   <Link to="/about">About</Link> | 
    //   <Link to="/services">Services</Link>
    // </nav>
    <nav className="fixed w-full bg-black text-white shadow-md z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold">My Website</h1>
        <ul className="flex space-x-6">
          {links.map(({ id, to, label }) => (
            <li key={id}>
              <Link
                to={to}
                smooth={true}
                duration={500}
                offset={-80}
                className="cursor-pointer hover:text-blue-600"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
