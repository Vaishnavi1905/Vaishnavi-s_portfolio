import { motion } from 'framer-motion';
import { ExternalLink, GitBranch, Folder } from 'lucide-react';

const Projects = () => {
  const featuredProject = {
    title: 'JobFusion: AI-Powered Job Platform',
    description: 'An intelligent AI-driven job matching ecosystem with automated resume analysis, skill extraction, and real-time analytics. Features live structured data using Supabase, high-performance fuzzy matching search, and a dynamic user dashboard for career insights.',
    tech: ['React', 'Node.js', 'Supabase', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/Vaishnavi1905/JobFusion_the_multiplejobplatform.git',
    demo: 'https://job-fusion-a-unified-job-discovery.vercel.app/',
  };

  const otherProjects = [
    {
      title: 'Golegaon Digital Gram Panchayat',
      description: 'A modern, full-stack, bilingual (Marathi / English) governance web platform built to bring digital transparency and accessibility to Golegaon Village. Features a responsive UI and dynamic Gram Sabha records.',
      tech: ['React 18', 'TypeScript', 'Supabase'],
      github: 'https://github.com/Vaishnavi1905/liveproject_grampanchayt',
      demo: 'https://www.aplegolegaon.in/',
    },
    {
      title: 'Crop Disease Detection & Recovery',
      description: 'Built a CNN-based tomato leaf disease detection system using Python and a dataset of 32,000+ images. Integrated a pesticide recommendation module supporting farmers in early diagnosis.',
      tech: ['Python', 'TensorFlow', 'Matplotlib', 'CNN'],
      github: '#',
    },
    {
      title: 'E-Commerce Website',
      description: 'Responsive single-page application with product listings, dynamic shopping cart, and smooth page transitions. Built with a focus on modern, mobile-friendly design principles.',
      tech: ['React.js', 'React Router', 'HTML5/CSS3'],
      github: '#',
    },
    {
      title: 'Car Rental System',
      description: 'Designed core OOP classes with polymorphism to support multiple rental pricing strategies. Managed sensitive data securely using encapsulation and the Collection Framework.',
      tech: ['Java', 'OOPs', 'Collection Framework'],
      github: '#',
    }
  ];

  return (
    <section id="projects" className="py-20 relative bg-[#0d1117] border-y border-white/5">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-outfit text-white mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </motion.div>

        {/* Featured Project */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 glass rounded-3xl overflow-hidden border border-primary/20 relative group"
        >
          <div className="absolute top-0 right-0 p-8 text-primary opacity-10 group-hover:opacity-20 transition-opacity">
            <Folder size={200} />
          </div>
          
          <div className="p-8 md:p-12 relative z-10 md:w-2/3">
            <div className="text-primary font-medium tracking-wider text-sm mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              STAR PROJECT
            </div>
            <h3 className="text-3xl font-bold text-white mb-6 font-outfit">{featuredProject.title}</h3>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-8 bg-black/20 p-6 rounded-xl border border-white/5 backdrop-blur-sm">
              {featuredProject.description}
            </p>
            
            <div className="flex flex-wrap gap-3 mb-8">
              {featuredProject.tech.map(t => (
                <span key={t} className="px-4 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm font-medium">
                  {t}
                </span>
              ))}
            </div>
            
            <div className="flex items-center gap-6">
              <a href={featuredProject.demo} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-white hover:text-primary transition-colors font-medium">
                <ExternalLink size={20} /> Live Demo
              </a>
              <a href={featuredProject.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                <GitBranch size={20} /> Source Code
              </a>
            </div>
          </div>
        </motion.div>

        {/* Other Projects Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {otherProjects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass p-8 rounded-2xl flex flex-col h-full hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="flex justify-between items-start mb-6">
                <Folder className="text-primary" size={40} strokeWidth={1.5} />
                <div className="flex gap-4">
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-primary transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  )}
                  {project.github && project.github !== '#' && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors">
                      <GitBranch size={20} />
                    </a>
                  )}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map(t => (
                  <span key={t} className="text-xs text-gray-500 font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
