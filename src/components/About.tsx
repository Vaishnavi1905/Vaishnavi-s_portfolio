import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-outfit text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="prose prose-invert max-w-none text-gray-400 text-lg leading-relaxed"
          >
            <p className="mb-6">
              I am a driven and passionate Software Engineer specializing in Full Stack Java development. 
              My journey started with a fascination for algorithmic problem-solving which naturally evolved into building comprehensive end-to-end applications.
            </p>
            <p>
              I thrive on architecting solid database structures with SQL and MongoDB, implementing secure REST APIs using core Java and Spring Boot, and creating seamless user overlays using React and modern CSS frameworks like Tailwind.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <GraduationCap className="text-primary" /> Education
            </h3>

            <div className="glass p-6 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-bold text-white">Bachelor of Engineering in Computer Science</h4>
                <span className="text-primary text-sm font-medium px-3 py-1 bg-primary/10 rounded-full">2021 - 2025</span>
              </div>
              <p className="text-gray-400 mb-2">Savitribai Phule Pune University, Pune, India</p>
              <div className="inline-block px-3 py-1 bg-white/5 rounded text-sm text-gray-300 border border-white/10">
                CGPA: 8.6
              </div>
            </div>

            <div className="glass p-6 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-gray-600"></div>
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-bold text-white">12th Maharashtra State Board</h4>
                <span className="text-gray-500 text-sm font-medium px-3 py-1 bg-white/5 rounded-full">2019 - 2021</span>
              </div>
              <p className="text-gray-400 mb-2">Shri. Narayandas Ramdas High School and Jr. College, Indapur</p>
              <div className="inline-block px-3 py-1 bg-white/5 rounded text-sm text-gray-300 border border-white/10">
                Percentage: 91.67%
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
