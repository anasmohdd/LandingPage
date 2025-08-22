"use client"
import { FaBullseye } from "react-icons/fa";         // Consistency
import { MdBarChart } from "react-icons/md";         // Improvement
import { FaGlobe } from "react-icons/fa";            // Branching
import { FaUsers } from "react-icons/fa";            // Expertise
import { FiShield } from "react-icons/fi";           // Security
import { GiPlantRoots } from "react-icons/gi";       // Transparency

const features = [
  { icon: FaBullseye, label: "Consistency" },
  { icon: MdBarChart, label: "Improvement" },
  { icon: FaGlobe, label: "Branching" },
  { icon: FaUsers, label: "Expertise" },
  { icon: FiShield, label: "Security" },
  { icon: GiPlantRoots, label: "Transparency" },
];

export default function WhatMakesUsDifferent() {
  return (
    <section className="bg-black py-16">
      <style jsx>{`
        @keyframes pulseScale {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.05);
            opacity: 0.85;
          }
        }

        @keyframes glowBorder {
          0%, 100% {
            box-shadow: 0 0 6px 2px rgba(99, 102, 241, 0.6);
            border-color: rgba(99, 102, 241, 0.8);
          }
          50% {
            box-shadow: 0 0 12px 4px rgba(99, 102, 241, 1);
            border-color: rgba(99, 102, 241, 1);
          }
        }
      `}</style>
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
          What Makes Us Different
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8">
          {features.map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center">
              <div
                className="bg-gray-900/50 rounded-lg p-6 flex items-center justify-center mb-4 transition duration-300 hover:bg-gray-800"
                style={{
                  border: "2px solid rgba(147, 197, 253, 0.8)",
                  animation: "glowBorder 3s ease-in-out infinite alternate",
                }}
              >
                <Icon
                  className="text-gray-200"
                  size={48}
                  style={{
                    animation: "pulseScale 4s ease-in-out infinite",
                    transition: "transform 0.3s ease, color 0.3s ease",
                    willChange: "transform",
                  }}
                />
              </div>
              <span className="text-gray-200 text-base font-medium text-center">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}




