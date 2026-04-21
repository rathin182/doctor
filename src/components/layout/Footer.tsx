import { Link } from 'react-router-dom';
import { Activity, Instagram, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="bg-medical-teal p-2 rounded-lg text-white">
                <Activity size={24} />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-gray-900">
                NEXUS <span className="text-medical-teal font-normal italic">Clinical</span>
              </span>
            </Link>
            <p className="text-gray-400 font-light leading-relaxed max-w-sm mb-8">
              A premium general practice dedicated to the art and science of proactive health. Combining elite clinical expertise with next-generation technology.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-clinical-gray rounded-full flex items-center justify-center text-gray-400 hover:bg-medical-teal hover:text-white transition-all transform hover:-translate-y-1">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Practice</h4>
            <ul className="flex flex-col gap-4">
              {['Home', 'About', 'Services', 'Patient Portal', 'Diagnostics'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-gray-400 hover:text-medical-teal text-sm transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Legal</h4>
            <ul className="flex flex-col gap-4">
              {['Privacy Policy', 'TOS', 'Medical Disclaimer', 'HIPAA Compliance', 'Cookie Policy'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-gray-400 hover:text-medical-teal text-sm transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-[10px] uppercase tracking-widest">
            © 2026 Nexus Clinical. All Healthcare Rights Reserved.
          </p>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-medical-teal font-bold">
            <div className="w-2 h-2 bg-medical-teal rounded-full animate-pulse" />
            System Status: Optimal
          </div>
        </div>
      </div>
    </footer>
  );
}
