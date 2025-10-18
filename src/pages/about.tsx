import React from "react";
import Layout from "../components/Layout";

export default function About() {
  return (
    <Layout>
      <section className="max-w-4xl mx-auto px-4 py-12">
        {/* Profile */}
        <h2 className="text-4xl font-bold mb-4 text-center">About Me</h2>
        <p className="text-lg text-gray-700 mb-6">
          Aspiring Computer Science student seeking an entry-level role to build on academic and project experience, with a focus on learning and contributing effectively to real-world software development tasks.
        </p>

        {/* Skills */}
        <h3 className="text-2xl font-semibold mb-2">Skills</h3>
        <div className="flex flex-wrap gap-2 mb-6">
          <span className="px-3 py-1 bg-blue-200 text-blue-800 rounded-full">Python</span>
          <span className="px-3 py-1 bg-green-200 text-green-800 rounded-full">Java</span>
          <span className="px-3 py-1 bg-purple-200 text-purple-800 rounded-full">Django</span>
          <span className="px-3 py-1 bg-yellow-200 text-yellow-800 rounded-full">Android</span>
          <span className="px-3 py-1 bg-pink-200 text-pink-800 rounded-full">HTML</span>
          <span className="px-3 py-1 bg-indigo-200 text-indigo-800 rounded-full">CSS</span>
          <span className="px-3 py-1 bg-teal-200 text-teal-800 rounded-full">JavaScript</span>
          <span className="px-3 py-1 bg-gray-200 text-gray-800 rounded-full">PostgreSQL</span>
          <span className="px-3 py-1 bg-orange-200 text-orange-800 rounded-full">SQLite</span>
        </div>

        {/* Education */}
        <h3 className="text-2xl font-semibold mb-2">Education</h3>
        <ul className="mb-6 list-disc list-inside text-gray-700">
          <li>M.C.A (Master’s in Computer Application) | 2023 - Pursuing | J.N.N.C.E - Shivamogga</li>
          <li>B.Sc | Sept 2023 | 7 CGPA | SAC - Nagamangala</li>
          <li>P.U.C | P.C.M.B | March 2019 | 59.16% | Rotary High School</li>
          <li>S.S.L.C | April 2017 | 64.54% | Rotary High School</li>
        </ul>

        {/* Experience / Internships */}
        <h3 className="text-2xl font-semibold mb-2">Experience / Internships</h3>
        <ul className="list-disc list-inside text-gray-700">
          <li>
            <b>Software Developer Intern</b> - TechCiti Software Consulting Pvt. Ltd (Nov 2024 - Jan 2025)<br/>
            Worked on full-stack Banking Transaction project using Python & Django. Contributed to back-end development, API integration, and database management. Recognized for quick learning, self-motivation, and delivering high-quality work.
          </li>
        </ul>
      </section>
    </Layout>
  );
}
