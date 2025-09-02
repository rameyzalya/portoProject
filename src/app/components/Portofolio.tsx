import React from "react";
import port1 from "../assets/portofolio/port1.png";
import port2 from "../assets/portofolio/port2.png";
import port3 from "../assets/portofolio/port3.jpg";
import port4 from "../assets/portofolio/port4.png";
import Image from "next/image";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

function Portofolio() {
  const projects = [
    {
      id: 1,
      image: port1,
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce solution built with Next.js, featuring product management, cart functionality, and secure payments.",
      tags: ["Next.js", "Tailwind", "Stripe"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      id: 2,
      image: port2,
      title: "Task Management App",
      description:
        "A productivity application for managing tasks and projects with drag-and-drop functionality and real-time updates.",
      tags: ["Next.js", "TypeScript", "Firebase"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      id: 3,
      image: port3,
      title: "Travel Blog",
      description:
        "A responsive travel blog with content management system, image galleries, and interactive maps.",
      tags: ["Next.js", "GraphQL", "Mapbox"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      id: 4,
      image: port4,
      title: "Fitness Tracker",
      description:
        "A health and fitness application that tracks workouts, nutrition, and provides personalized recommendations.",
      tags: ["Next.js", "MongoDB", "Chart.js"],
      liveUrl: "#",
      githubUrl: "#",
    },
  ];

  return (
    <section id="portofolio" className="py-16 lg:py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full mb-4">
            My Work
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Here are some of my recent projects built with Next.js and modern
            web technologies. Each project demonstrates different aspects of
            frontend development.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6 w-full">
                    <div className="flex space-x-3 mb-3">
                      {project.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-500/90 text-white text-xs font-medium rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-4">
                      <a
                        href={project.liveUrl}
                        className="flex items-center px-4 py-2 bg-white text-slate-800 rounded-lg font-medium text-sm hover:bg-slate-100 transition-colors"
                      >
                        <FaExternalLinkAlt className="mr-2" />
                        Live Demo
                      </a>
                      <a
                        href={project.githubUrl}
                        className="flex items-center px-4 py-2 bg-slate-800 text-white rounded-lg font-medium text-sm hover:bg-slate-700 transition-colors"
                      >
                        <FaGithub className="mr-2" />
                        Code
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-slate-600 mb-6">
            Interested in seeing more of my work?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Get In Touch
            <svg
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Portofolio;
