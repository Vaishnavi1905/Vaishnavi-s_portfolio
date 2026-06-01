import { motion } from 'framer-motion';
import { Mail, Phone, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass border border-white/10 rounded-[40px] p-8 md:p-16 text-center"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
            <Mail size={32} />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold font-outfit text-white mb-6">Get In Touch</h2>
          
          <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
            I'm currently looking for new opportunities as a Software Engineer. 
            Whether you have a question or just want to say hi, my inbox is always open. 
            I'll try my best to get back to you!
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12">
            <a href="mailto:vaishnavideshmane2003@gmail.com" className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-4 rounded-full transition-all text-gray-300 hover:text-white group">
              <Mail className="text-primary group-hover:scale-110 transition-transform" />
              vaishnavideshmane2003@gmail.com
            </a>
            
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-4 rounded-full text-gray-300">
              <Phone className="text-primary" />
              +91 89991 06225
            </div>
          </div>

          <a href="mailto:vaishnavideshmane2003@gmail.com" className="inline-flex items-center gap-2 bg-primary hover:bg-emerald-600 text-white font-medium px-8 py-4 rounded-full transition-transform hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(16,185,129,0.3)]">
            Say Hello <Send size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
