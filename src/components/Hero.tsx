import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 min-h-screen flex items-center relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] opacity-60"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[100px] opacity-60"></div>
      </div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-8">
          
          {/* Text Content */}
          <div className="flex-1 max-w-2xl text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary mb-8 text-sm font-medium"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_#10b981]"></span>
              Available for new opportunities
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl lg:text-7xl font-bold font-outfit tracking-tighter text-white mb-6 leading-tight"
            >
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-300">Vaishnavi</span>
              <br />
              Full Stack Java Developer.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg lg:text-xl text-gray-400 mb-10 leading-relaxed"
            >
              I build robust, scalable backends using Java and Spring Boot, and 
              craft dynamic, beautiful frontends with React. Bridging the gap between 
              server logic and user experience.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center md:justify-start gap-4"
            >
              <a href="#projects" className="bg-primary hover:bg-emerald-600 text-white px-8 py-4 rounded-full font-medium transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-[0_10px_30px_-10px_rgba(16,185,129,0.5)]">
                View My Work <ArrowRight size={18} />
              </a>
              <a href="#contact" className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-full font-medium transition-all hover:scale-105 active:scale-95 flex items-center gap-2 backdrop-blur-sm">
                Contact Me
              </a>
            </motion.div>
          </div>

          {/* Profile Photo */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex-1 w-full max-w-md mx-auto relative group"
          >
            {/* Glow / Backdrop for photo */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 transform scale-95"></div>
            
            {/* Image Container */}
            <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] mx-auto rounded-full overflow-hidden border-4 border-white/10 shadow-2xl">
              <img 
                src="/profile.jpg" 
                alt="Vaishnavi Deshmane" 
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Floating Badges */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="absolute top-1/4 -left-6 md:-left-12 glass px-4 py-3 rounded-2xl flex items-center gap-3 border border-white/10 shadow-xl"
            >
              <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                <span className="text-blue-400 font-bold text-sm">J</span>
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-400 font-medium tracking-wider uppercase">Backend</p>
                <p className="font-bold text-white text-sm">Java</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="absolute bottom-1/4 -right-6 md:-right-12 glass px-4 py-3 rounded-2xl flex items-center gap-3 border border-white/10 shadow-xl"
            >
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <span className="text-emerald-400 font-bold text-sm">R</span>
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-400 font-medium tracking-wider uppercase">Frontend</p>
                <p className="font-bold text-white text-sm">React</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
