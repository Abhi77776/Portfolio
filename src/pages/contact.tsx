import React from "react";
import Layout from "../components/Layout";

export default function Contact() {
  return (
    <Layout>
      <section className="max-w-2xl mx-auto px-4 py-12">
        <h2 className="text-4xl font-bold mb-8 text-center">Contact Me</h2>

        {/* Contact Info */}
        <div className="mb-8 text-center">
          <p className="text-lg mb-2"><b>Phone:</b> 8073027375</p>
          <p className="text-lg mb-2"><b>Email:</b> <a href="mailto:abhishek79692@gmail.com" className="text-blue-600 hover:underline">abhishek79692@gmail.com</a></p>
          <p className="text-lg mb-2"><b>Location:</b> 571432, Nagamangala, India</p>
        </div>

        {/* Optional Contact Form */}
        <form className="bg-white shadow-lg rounded-lg p-6">
          <div className="mb-4">
            <label className="block mb-1 font-semibold">Name</label>
            <input type="text" className="w-full border border-gray-300 rounded px-3 py-2" placeholder="Your Name" />
          </div>
          <div className="mb-4">
            <label className="block mb-1 font-semibold">Email</label>
            <input type="email" className="w-full border border-gray-300 rounded px-3 py-2" placeholder="Your Email" />
          </div>
          <div className="mb-4">
            <label className="block mb-1 font-semibold">Message</label>
            <textarea className="w-full border border-gray-300 rounded px-3 py-2" rows={5} placeholder="Your Message"></textarea>
          </div>
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded font-semibold hover:bg-blue-700 transition">
            Send Message
          </button>
        </form>
      </section>
    </Layout>
  );
}
