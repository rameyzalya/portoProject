"use client";
import React, { useEffect, useState } from "react";
import Hero from "../app/components/Hero";
import About from "../app/components/About";
import Portofolio from "../app/components/Portofolio";
import Contact from "../app/components/Contact";
import Footer from "../app/components/Footer";
import Link from "next/link";

function Page() {
  const [menu, setMenu] = useState(false);
  const [header, setHeader] = useState(false);

  const toggleMenu = () => {
    setMenu(!menu);
  };

  const scrollHeader = () => {
    if (window.scrollY >= 50) {
      setHeader(true);
    } else {
      setHeader(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", scrollHeader);
    return () => {
      window.removeEventListener("scroll", scrollHeader);
    };
  }, []);

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setMenu(false); // Close mobile menu after clicking
    }
  };

  return (
    <>
      {/* Enhanced Sticky Header */}
      <header
        className={`fixed top-0 left-0 w-full flex items-center z-50 transition-all duration-300 ${
          header
            ? "bg-white/95 backdrop-blur-md shadow-md py-2"
            : "bg-white/80 backdrop-blur-sm py-4"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-4">
          {/* Logo */}
          <div>
            <Link
              className={`font-bold text-xl ${
                header ? "text-slate-800" : "text-slate-800"
              } hover:text-slate-600 transition-colors`}
              href="/"
            >
              Alya
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("hero")}
              className={`${
                header
                  ? "text-slate-700 hover:text-slate-900"
                  : "text-slate-700 hover:text-slate-900"
              } font-medium transition-colors cursor-pointer`}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className={`${
                header
                  ? "text-slate-700 hover:text-slate-900"
                  : "text-slate-700 hover:text-slate-900"
              } font-medium transition-colors cursor-pointer`}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("porto")}
              className={`${
                header
                  ? "text-slate-700 hover:text-slate-900"
                  : "text-slate-700 hover:text-slate-900"
              } font-medium transition-colors cursor-pointer`}
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection("blog")}
              className={`${
                header
                  ? "text-slate-700 hover:text-slate-900"
                  : "text-slate-700 hover:text-slate-900"
              } font-medium transition-colors cursor-pointer`}
            >
              Blog
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className={`${
                header
                  ? "text-slate-700 hover:text-slate-900"
                  : "text-slate-700 hover:text-slate-900"
              } font-medium transition-colors cursor-pointer`}
            >
              Contact
            </button>

            {/* Login Button */}
            <Link
              href="/login"
              className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300"
            >
              Login
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`block lg:hidden p-2 ${
              header ? "text-slate-800" : "text-slate-800"
            }`}
            onClick={toggleMenu}
          >
            <span
              className={`bg-slate-800 block transition-all duration-300 ease-in-out h-0.5 w-6 rounded-sm ${
                menu ? "rotate-45 translate-y-1" : "-translate-y-0.5"
              }`}
            ></span>
            <span
              className={`bg-slate-800 block transition-all duration-300 ease-in-out h-0.5 w-6 rounded-sm my-0.5 ${
                menu ? "opacity-0" : "opacity-100"
              }`}
            ></span>
            <span
              className={`bg-slate-800 block transition-all duration-300 ease-in-out h-0.5 w-6 rounded-sm ${
                menu ? "-rotate-45 -translate-y-1" : "translate-y-0.5"
              }`}
            ></span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav
          className={`${
            !menu ? "hidden" : "block"
          } lg:hidden fixed top-full left-0 w-full bg-white/95 backdrop-blur-md shadow-lg transition-all duration-300`}
        >
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col space-y-3">
              <button
                onClick={() => scrollToSection("hero")}
                className="text-slate-700 hover:text-slate-900 font-medium text-left py-2 transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-slate-700 hover:text-slate-900 font-medium text-left py-2 transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("porto")}
                className="text-slate-700 hover:text-slate-900 font-medium text-left py-2 transition-colors"
              >
                Portfolio
              </button>
              <button
                onClick={() => scrollToSection("blog")}
                className="text-slate-700 hover:text-slate-900 font-medium text-left py-2 transition-colors"
              >
                Blog
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-slate-700 hover:text-slate-900 font-medium text-left py-2 transition-colors"
              >
                Contact
              </button>
              <Link
                href="/login"
                className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-2 rounded-lg font-medium text-center mt-2 transition-all duration-300"
              >
                Login
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Sections with padding to account for fixed header */}
      <section id="hero" className="pt-16">
        <Hero />
      </section>
      <section id="about" className="pt-20 pb-20">
        <About />
      </section>
      <section id="porto" className="pt-20 pb-20 bg-slate-100">
        <Portofolio />
      </section>
      <section id="contact" className="pt-20 pb-20">
        <Contact />
      </section>
      <section className="bg-slate-800 pt-20 pb-10">
        <Footer />
      </section>
    </>
  );
}

export default Page;
