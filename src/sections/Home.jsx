import { motion } from 'framer-motion';
import { AnimatedBackground, FloatingParticles } from '../components/AnimatedBackground';

const Home = () => {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <AnimatedBackground />
      <FloatingParticles />
      
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 md:space-y-8"
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-8 md:mb-10 px-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <span className="text-gradient">Blockchain & AI Developer</span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-700 mb-6 md:mb-8 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Building the future of decentralized technology
          </motion.p>

          <motion.p
            className="text-lg md:text-xl text-gray-600 mb-10 md:mb-12 max-w-2xl mx-auto px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Crafting smart contracts, AI models, and innovative DApps that push the boundaries of what's possible.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="px-4 flex justify-center"
          >
            <button
              onClick={scrollToProjects}
              className="relative bg-gradient-primary text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
            >
              <span>View Projects</span>
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="flex items-center justify-center"
              >
                <svg
                  className="w-5 h-5 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/>
                </svg>
              </motion.div>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;

