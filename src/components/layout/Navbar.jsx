import { useState } from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50 bg-dark/90 backdrop-blur-md"
    >
      <div className="container h-20 flex items-center justify-between">
        <div className="text-white font-heading text-2xl font-bold">
          Simba<span className="text-gold">Frans</span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-10 font-body text-white">
          <a href="#home" className="hover:text-gold transition">Home</a>
          <a href="#about" className="hover:text-gold transition">About</a>
          <a href="#projects" className="hover:text-gold transition">Projects</a>
          <a href="#contact" className="hover:text-gold transition">Contact</a>
        </nav>

        {/* CTA */}
        <a
          href="mailto:contact@buildpro.com"
          className="hidden md:inline-block bg-gold text-dark px-6 py-3 font-semibold rounded-md hover:scale-105 transition"
        >
          Get a Quote
        </a>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setOpen(!open)}
            className="text-white focus:outline-none"
          >
            <span className="text-3xl">&#9776;</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="md:hidden bg-dark/95 backdrop-blur-md px-6 py-4 flex flex-col gap-4"
        >
          <a href="#home" className="hover:text-gold transition">Home</a>
          <a href="#about" className="hover:text-gold transition">About</a>
          <a href="#projects" className="hover:text-gold transition">Projects</a>
          <a href="#contact" className="hover:text-gold transition">Contact</a>
          <a
            href="mailto:contact@buildpro.com"
            className="bg-gold text-dark px-4 py-2 font-semibold rounded-md text-center"
          >
            Get a Quote
          </a>
        </motion.nav>
      )}
    </motion.header>
  );
};

export default Navbar;