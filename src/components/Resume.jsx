import React from 'react';
import { FaGraduationCap, FaBriefcase } from 'react-icons/fa';

const Resume = () => {
  return (
    <section id="resume" className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Resume</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <div>
            <h3 className="text-2xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
              <FaGraduationCap /> Education
            </h3>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded shadow">
                <h4 className="text-lg font-bold">Computer Science - Cairo University</h4>
                <p className="text-sm text-gray-600">2018 - 2022</p>
                <p className="mt-1 text-gray-700">Studied software engineering, algorithms, and web development basics.</p>
              </div>
              <div className="bg-white p-4 rounded shadow">
                <h4 className="text-lg font-bold">ITI Scholarship - Web Development</h4>
                <p className="text-sm text-gray-600">2024 - Present</p>
                <p className="mt-1 text-gray-700">Focused on React, CMS, APIs, and full-stack fundamentals.</p>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div>
            <h3 className="text-2xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
              <FaBriefcase /> Experience
            </h3>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded shadow">
                <h4 className="text-lg font-bold">Frontend Intern - XYZ Company</h4>
                <p className="text-sm text-gray-600">Summer 2023</p>
                <p className="mt-1 text-gray-700">Built UI components using React and integrated APIs.</p>
              </div>
              <div className="bg-white p-4 rounded shadow">
                <h4 className="text-lg font-bold">Freelance Developer</h4>
                <p className="text-sm text-gray-600">2023 - Present</p>
                <p className="mt-1 text-gray-700">Developed portfolio and small business websites using modern frontend tools.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
