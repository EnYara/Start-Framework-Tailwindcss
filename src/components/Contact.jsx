import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-black-100 bg-black text-white">
      <div className="text-center mb-12 ">
        <h2 className="text-4xl font-bold mb-2 bg-black text-white">Contact Me</h2>
        <p className=" bg-black text-white">Get in touch for work or just to say hi!</p>
      </div>

      <form
        className="max-w-xl mx-auto border p-8 rounded shadow"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="mb-4 bg-gray text-black">
          <label className="block text-left mb-1 font-medium bg-gray text-white">Name</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
            placeholder="Your name"
          />
        </div>

        <div className="mb-4 bg-black text-white">
          <label className=" bg-black text-white block text-left mb-1 font-medium">Email</label>
          <input
            type="email"
            className=" bg-gray text-white w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
            placeholder="Your email"
          />
        </div>

        <div className="mb-4">
          <label className="block text-left mb-1 font-medium bg-black text-white">Message</label>
          <textarea
            rows="4"
            className=" bg-gray text-white w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-graY-500"
            placeholder="Your message"
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
