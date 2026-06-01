import { GitBranch, Users, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-background/50 py-12">
      <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold font-outfit tracking-tight text-white mb-2">Vaishnavi Deshmane</h3>
          <p className="text-gray-400 text-sm">
            Building robust Full Stack applications with Java & React.
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <a href="https://github.com/VaishnaviDeshmane" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary transition-all">
            <GitBranch size={18} />
          </a>
          <a href="https://linkedin.com/in/vaishnavi-deshmane" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#0077b5] transition-all">
            <Users size={18} />
          </a>
          <a href="mailto:vaishnavideshmane2003@gmail.com" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-red-500 transition-all">
            <Mail size={18} />
          </a>
        </div>
      </div>
      <div className="text-center mt-12 text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Vaishnavi Deshmane. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
