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
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Simplified Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl top-10 -left-20"></div>
        <div className="absolute w-80 h-80 bg-gradient-to-r from-pink-500/10 to-yellow-500/10 rounded-full blur-3xl bottom-10 -right-20"></div>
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
            <span className="inline-block px-4 py-2 bg-blue-500/20 backdrop-blur-sm rounded-full text-sm text-blue-200 border border-blue-500/30">
              Available for new projects
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="block text-white mb-2">Welcome to</span>
            <span className="block bg-gradient-to-r from-yellow-400 to-purple-500 bg-clip-text text-transparent">
              Alya's Portfolio
            </span>
          </h1>

          <h2 className="text-xl md:text-2xl font-medium text-gray-300 mb-6">
            Frontend Developer & Designer
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
            Creating beautiful and responsive websites with exceptional user
            experience.
          </p>

          {/* Call-to-Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <Link
              href="#about"
              className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-300 hover:to-orange-400 text-black font-semibold px-8 py-3 rounded-lg transform hover:scale-105 transition-all duration-300"
            >
              Learn More
            </Link>
            <Link
              href="#contact"
              className="border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white px-8 py-3 rounded-lg font-semibold transform hover:scale-105 transition-all duration-300"
            >
              Contact Me
            </Link>
          </div>
        </div>

        {/* Right Content */}
        <div
          className={`w-full lg:w-1/2 p-4 flex justify-center lg:justify-end transition-all duration-700 delay-200 ${
            isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
          }`}
        >
          <div className="relative">
            {/* Simple Glowing Border */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400 via-purple-500 to-blue-500 p-1">
              <div className="w-full h-full bg-slate-900 rounded-full"></div>
            </div>

            {/* Profile Image */}
            <div className="relative z-10 p-4">
              <Image
                src={Foto}
                width={320}
                height={320}
                alt="Alya"
                className="rounded-full shadow-2xl hover:shadow-purple-500/20 transition-all duration-300"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Simple Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <svg
          className="w-6 h-6"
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
    </section>
  );
}

export default Hero;
