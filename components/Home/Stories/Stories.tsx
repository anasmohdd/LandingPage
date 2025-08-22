"use client";
import React, { useState } from "react";
import { RiArrowLeftSLine, RiArrowRightSLine } from "react-icons/ri";

const stories = [
  { date: "2024 March 20", title: "Efficient Supply Chain Assessment: Overcoming Technical Hurdles for Web Application Development" },
  { date: "2024 March 17", title: "Streamlined Integration: Interactive Brokers API with Python for Desktop Trading Application" },
  { date: "2024 May 12", title: "AI-Powered Analytics: Predicting Trends in Retail with ML" },
  { date: "2024 April 05", title: "Automated E-commerce Inventory: Real-Time Updates with Node.js" },
  { date: "2024 June 01", title: "Mobile-first Design: Building Highly Adaptive Interfaces for Fintech" },
];

export default function StoriesCarousel() {
  const [start, setStart] = useState(0);
  const storiesPerPage = 2;
  const end = start + storiesPerPage;
  const maxStart = stories.length - storiesPerPage;
  const next = () => setStart(s => Math.min(s + storiesPerPage, maxStart));
  const prev = () => setStart(s => Math.max(s - storiesPerPage, 0));

  return (
    <section className="bg-black text-white py-12">
      {/* Container with max-width and side padding */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-4xl font-bold leading-tight">Success Stories</h2>
          <button className="flex items-center gap-2 text-lg text-white hover:underline">
            Read all stories <span className="inline-block  text-white ml-2">
                          <RiArrowRightSLine className='bg-blue-700 text-2xl'/>
                        </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {stories.slice(start, end).map((story, i) => (
            <article key={i} className="mb-6">
              <time className="block text-lg font-semibold mb-3">{story.date}</time>
              <h3 className="text-2xl font-bold leading-snug">{story.title}</h3>
            </article>
          ))}
        </div>

        <div className="flex gap-4 justify-end mt-12">
          <button
            onClick={prev}
            disabled={start === 0}
            className={`flex justify-center items-center  transition-colors ${
              start === 0 ? "" : ""
            }`}
          >
            <span className="inline-block  text-white ml-2">
                          <RiArrowLeftSLine className='bg-blue-700 text-2xl'/>
                        </span>
          </button>
          <button
            onClick={next}
            disabled={start >= maxStart}
            className={`flex justify-center items-cente transition-colors ${
              start >= maxStart ? "" : ""
            }`}
          >
            <span className="inline-block  text-white ml-2">
                          <RiArrowRightSLine className='bg-blue-700 text-2xl'/>
                        </span>
          </button>
        </div>
      </div>
    </section>
  );
}

