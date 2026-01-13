import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      company: "Company Name Here",
      role: "Senior Video Editor",
      duration: "2023 - Present",
      responsibilities: [
        "Lead video production from concept to final delivery for major brand campaigns",
        "Collaborate with creative teams to develop compelling visual narratives",
        "Manage multiple projects simultaneously while maintaining high quality standards",
        "Mentor junior editors and establish post-production workflows"
      ]
    },
    {
      id: 2,
      company: "Another Company",
      role: "Video Editor",
      duration: "2021 - 2023",
      responsibilities: [
        "Edited promotional content for social media platforms achieving 2M+ views",
        "Developed motion graphics and visual effects for client projects",
        "Optimized editing workflows reducing production time by 30%",
        "Coordinated with directors and producers on creative vision"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 bg-dark-900">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            Experience
          </h2>
          <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            Crafting visual stories across diverse industries and platforms.
          </p>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative pl-8 border-l-2 border-purple-500/30"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-purple-500"></div>

                <div className="bg-dark-800 p-8 rounded-xl hover:bg-dark-700 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">
                        {exp.role}
                      </h3>
                      <p className="text-purple-400 font-medium">
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-gray-400 mt-2 md:mt-0">
                      {exp.duration}
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start text-gray-300">
                        <svg className="w-5 h-5 text-purple-400 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
