"use client";
import React, { useEffect, useState } from "react";
import Foto from "../assets/fotoalya.png";
import Image from "next/image";
import Link from "next/link";

function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+CiAgPGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMyYTJhMmEiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMiI+CiAgICA8cGF0aCBkPSJNIDAgMCBMIDYwIDAgNjAgNjAgMCA2MHoiLz4KICA8L2c+Cjwvc3ZnPg==')]"></div>
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full opacity-20 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${15 + Math.random() * 10}s`,
              }}
            />
          ))}
        </div>

        {/* Animated Gradient Orbs */}
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div
          className="absolute -bottom-20 -right-20 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse-slow"
          style={{ animationDelay: "4s" }}
        ></div>

        {/* Animated Lines */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-line"
              style={{
                top: `${20 + i * 15}%`,
                width: "100%",
                animationDelay: `${i * 0.5}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16 flex flex-wrap items-center min-h-screen">
        {/* Left Content */}
        <div
          className={`w-full lg:w-1/2 p-4 text-center lg:text-left transition-all duration-700 ${
            isVisible
              ? "translate-x-0 opacity-100"
              : "-translate-x-10 opacity-0"
          }`}
        >
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-blue-100 border border-white/10 animate-pulse">
              ✨ Available for new projects
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="block text-white">Hello, I'm</span>
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mt-2 animate-gradient">
              Alya
            </span>
          </h1>

          <h2 className="text-xl md:text-2xl font-medium text-gray-200 mb-6">
            Frontend Developer & UI Designer
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed mb-10 max-w-lg mx-auto lg:mx-0">
            I create beautiful, functional websites with focus on user
            experience and modern design principles. Let's build something
            amazing together.
          </p>

          {/* Call-to-Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Link
              href="#about"
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium rounded-lg transition-all hover:from-cyan-600 hover:to-blue-600 shadow-lg hover:shadow-blue-500/30 hover:scale-105"
            >
              View My Work
            </Link>
            <Link
              href="#contact"
              className="px-6 py-3 border border-white/20 text-white font-medium rounded-lg transition-all hover:bg-white/10 backdrop-blur-sm hover:scale-105"
            >
              Contact Me
            </Link>
          </div>

          {/* Tech Stack Indicators */}
          <div className="flex items-center justify-center lg:justify-start gap-6 text-gray-400 text-sm">
            <span className="animate-bounce" style={{ animationDelay: "0.1s" }}>
              React
            </span>
            <span>•</span>
            <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>
              Next.js
            </span>
            <span>•</span>
            <span className="animate-bounce" style={{ animationDelay: "0.3s" }}>
              Tailwind CSS
            </span>
          </div>
        </div>

        {/* Right Content */}
        <div
          className={`w-full lg:w-1/2 p-4 flex justify-center lg:justify-end transition-all duration-700 delay-300 ${
            isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
          }`}
        >
          <div className="relative">
            {/* Profile Image Container */}
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full opacity-70 blur group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
              <div className="relative overflow-hidden rounded-full border-4 border-white/10 bg-slate-900 p-1">
                <Image
                  src={Foto}
                  width={380}
                  height={380}
                  alt="Alya"
                  className="rounded-full transform group-hover:scale-105 transition-transform duration-500"
                />

                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
              </div>

              {/* Animated decorative elements */}
              <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-cyan-400 rounded-full animate-ping"></div>
              <div className="absolute -top-2 -left-2 w-5 h-5 bg-blue-400 rounded-full animate-bounce"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/70">
        <div className="flex flex-col items-center">
          <span className="text-xs mb-2 tracking-wider">SCROLL DOWN</span>
          <svg
            className="w-5 h-5 animate-bounce"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(10deg);
          }
          100% {
            transform: translateY(0) rotate(0deg);
          }
        }

        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.2;
          }
          50% {
            opacity: 0.3;
          }
        }

        @keyframes line {
          0% {
            opacity: 0;
          }
          50% {
            opacity: 0.5;
          }
          100% {
            opacity: 0;
          }
        }

        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        .animate-float {
          animation: float 10s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }

        .animate-line {
          animation: line 8s ease-in-out infinite;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </section>
  );
}

export default Hero;
