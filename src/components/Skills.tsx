import { motion } from 'framer-motion';
import { Code2, Database, Layout, Terminal } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Terminal className="text-primary mb-4" size={32} />,
      skills: ['Java', 'JavaScript (ES6+)', 'SQL', 'Python'],
    },
    {
      title: 'Frontend Development',
      icon: <Layout className="text-primary mb-4" size={32} />,
      skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Framer Motion'],
    },
    {
      title: 'Backend Frameworks',
      icon: <Code2 className="text-primary mb-4" size={32} />,
      skills: ['Spring Boot', 'Hibernate', 'JDBC', 'MVC Architecture'],
    },
    {
      title: 'Databases & Tools',
      icon: <Database className="text-primary mb-4" size={32} />,
      skills: ['MySQL', 'MongoDB', 'Supabase', 'Git / GitHub', 'Postman'],
    },
  ];

  return (
    <section id="skills" className="py-20 relative bg-white/[0.02]">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center md:text-left"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-outfit text-white mb-4">Technical Arsenal</h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto md:mx-0"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass p-8 rounded-2xl hover:bg-white/[0.08] transition-colors group"
            >
              <div className="transform transition-transform group-hover:-translate-y-2">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{category.title}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center text-gray-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mr-3"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
