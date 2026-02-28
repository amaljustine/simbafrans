import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center">
      <div className="container flex flex-col md:flex-row items-center gap-10">
        {/* Text */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <h1 className="text-5xl md:text-6xl font-heading text-gold mb-6">
            Premium Construction Solutions
          </h1>
          <p className="text-lg md:text-xl text-light mb-6">
            We build your dreams with precision, speed, and style. High-end construction services for modern projects.
          </p>
          <a
            href="mailto:contact@buildpro.com"
            className="bg-gold text-dark px-8 py-3 font-semibold rounded-md hover:scale-105 transition"
          >
            Get a Quote
          </a>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <img
            src="https://images.unsplash.com/photo-1581091215363-2e1c5fc1e2c2?auto=format&fit=crop&w=800&q=80"
            alt="Construction"
            className="rounded-2xl shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;