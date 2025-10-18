import React from "react";
import Layout from "../components/Layout";

export default function Projects() {
  const projects = [
    {
      title: "IoT-based Smart Ambulance Traffic Management System",
      role: "IoT & Android Developer",
      timeline: "Jan 2025 – Mar 2025",
      description: "Developed an IoT system with RFID to detect ambulances and control traffic lights. Created an Android app to share patient data and provide optimized routes. Improved hospital readiness, reduced delays, and boosted emergency response.",
      link: "#"
    },
    {
      title: "Complaint Raiser for Municipality",
      role: "Full-Stack & Android Developer",
      timeline: "Aug 2024 – Oct 2024",
      description: "Developed a Django-based web portal for municipalities to manage citizen complaints. Built an Android app for users to capture and submit images with place details. Enabled real-time reporting and faster resolution by connecting users with local authorities.",
      link: "#"
    }
  ];

  return (
    <Layout>
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-4xl font-bold mb-8 text-center">Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
              <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-1"><b>Role:</b> {project.role}</p>
              <p className="text-gray-600 mb-3"><b>Timeline:</b> {project.timeline}</p>
              <p className="text-gray-700 mb-4">{project.description}</p>
              <a href={project.link} className="text-blue-600 font-semibold hover:underline">View Project</a>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
