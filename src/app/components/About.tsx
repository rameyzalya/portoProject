import React from "react";
import {
  FaInstagram,
  FaTiktok,
  FaLinkedin,
  FaTelegramPlane,
} from "react-icons/fa";
import Link from "next/link";

function About() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center">
          {/* Left Content */}
          <div className="w-full px-4 mb-12 lg:mb-0 lg:w-1/2">
            <div className="max-w-lg mx-auto lg:mx-0">
              <span className="inline-block px-4 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full mb-4">
                About Me
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Crafting Digital Experiences with Code & Creativity
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                I'm a passionate frontend developer specializing in creating
                modern, responsive websites using Next.js and React. With a keen
                eye for design and attention to detail, I build digital
                solutions that not only look great but also provide exceptional
                user experiences.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                My approach combines technical expertise with creative
                problem-solving to deliver websites that are both functional and
                visually appealing.
              </p>
            </div>
          </div>

          {/* Right Content */}
          <div className="w-full px-4 lg:w-1/2">
            <div className="max-w-lg mx-auto lg:mx-0 bg-gray-50 p-8 rounded-xl shadow-sm">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                Let's Connect
              </h3>
              <p className="text-gray-600 mb-6">
                Follow me on social media to stay updated with my latest
                projects, web development tips, and creative insights.
              </p>

              <div className="flex items-center space-x-4">
                <Link
                  href="#"
                  className="w-12 h-12 rounded-full flex justify-center items-center border border-gray-300 text-gray-700 hover:border-blue-500 hover:bg-blue-500 hover:text-white transition-all duration-300 transform hover:scale-110"
                  aria-label="Instagram"
                >
                  <FaInstagram className="text-lg" />
                </Link>
                <Link
                  href="#"
                  className="w-12 h-12 rounded-full flex justify-center items-center border border-gray-300 text-gray-700 hover:border-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="text-lg" />
                </Link>
                <Link
                  href="#"
                  className="w-12 h-12 rounded-full flex justify-center items-center border border-gray-300 text-gray-700 hover:border-black hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-110"
                  aria-label="TikTok"
                >
                  <FaTiktok className="text-lg" />
                </Link>
                <Link
                  href="#"
                  className="w-12 h-12 rounded-full flex justify-center items-center border border-gray-300 text-gray-700 hover:border-blue-400 hover:bg-blue-400 hover:text-white transition-all duration-300 transform hover:scale-110"
                  aria-label="Telegram"
                >
                  <FaTelegramPlane className="text-lg" />
                </Link>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-gray-600 mb-4">
                  Prefer email? Reach out directly:
                </p>
                <Link
                  href="mailto:hello@alya.dev"
                  className="inline-block text-blue-600 font-medium hover:text-blue-700 transition-colors"
                >
                  hello@alya.dev
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Skills/Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 px-4">
          <div className="text-center p-6 bg-gray-50 rounded-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
            <div className="text-gray-600">Projects Completed</div>
          </div>
          <div className="text-center p-6 bg-gray-50 rounded-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">3+</div>
            <div className="text-gray-600">Years Experience</div>
          </div>
          <div className="text-center p-6 bg-gray-50 rounded-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">25+</div>
            <div className="text-gray-600">Happy Clients</div>
          </div>
          <div className="text-center p-6 bg-gray-50 rounded-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">10+</div>
            <div className="text-gray-600">Technologies</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
