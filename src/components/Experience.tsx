import { motion } from 'framer-motion';
import { Briefcase, Award, FileText } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-outfit text-white mb-4">Experience & Achievements</h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Experience */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="text-primary" size={28} />
              <h3 className="text-2xl font-bold text-white">Professional Experience</h3>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative pl-8 border-l border-white/10"
            >
              <div className="absolute top-0 -left-[5px] w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-background"></div>
              <div className="mb-8">
                <h4 className="text-xl font-bold text-white">Software Engineer (Trainee)</h4>
                <div className="text-primary font-medium mb-4">Qspider Training Institute</div>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-start">
                    <span className="text-primary mr-2 mt-1">▸</span>
                    Developed full-stack web applications using Java, Spring Boot, JSP, Hibernate, and React for dynamic user interfaces.
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 mt-1">▸</span>
                    Built REST APIs and performed CRUD operations using SQL Server, JDBC, and followed MVC architecture.
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 mt-1">▸</span>
                    Practiced OOPs concepts and applied DSA in Java for efficient problem-solving and backend logic.
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Achievements */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Award className="text-primary" size={28} />
              <h3 className="text-2xl font-bold text-white">Achievements & Publications</h3>
            </div>

            <div className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="glass p-6 rounded-2xl flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <FileText className="text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-2">Research Paper Publication</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Published a research paper on <span className="text-gray-200 font-medium">"Crop Disease Detection and Recovery Prediction using CNN"</span> in a reputed journal as part of the final year project.
                  </p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="glass p-6 rounded-2xl flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <FileText className="text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-2">Conference Publication</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    <span className="text-gray-200 font-medium">Web Scraping for E-Commerce Website</span>, International Conference on Recent Trends in Innovation and Technology, vol.13, Issue 04, 2024, pp.216-224.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
