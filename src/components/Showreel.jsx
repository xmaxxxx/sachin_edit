import { motion } from 'framer-motion';

const Showreel = () => {
  return (
    <section className="py-20 px-4 bg-dark-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            Showreel 2025
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            A curated selection of my best work showcasing versatility across different formats, 
            styles, and storytelling techniques.
          </p>

          {/* Video Player */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl"
          >
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Showreel 2025"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Showreel;
