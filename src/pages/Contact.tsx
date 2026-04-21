import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="pt-40 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          
          <div className="flex flex-col gap-12">
            <div>
              <h1 className="text-fluid-h2 mb-6">Patient <span className="italic text-medical-teal">Portal</span></h1>
              <p className="text-gray-500 text-lg font-light leading-relaxed max-w-md">
                Securely schedule your next consultation or get in touch with our specialist team.
              </p>
            </div>

            <div className="flex flex-col gap-8">
              {[
                { icon: <MapPin size={20} />, label: "Location", val: "123 Clinical Drive, Metropolis, 90210" },
                { icon: <Phone size={20} />, label: "Urgent Care", val: "+1 (555) 000-HEALTH" },
                { icon: <Mail size={20} />, label: "General Admin", val: "care@nexus-clinical.com" }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="p-3 bg-white rounded-2xl shadow-sm text-medical-teal">
                    {item.icon}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{item.label}</span>
                    <span className="text-gray-900 font-medium">{item.val}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-gray-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-medical-teal/5 rounded-full -mr-16 -mt-16 blur-3xl" />
            
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-teal-600 ml-4">Full Name</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="Dr. Alistair Thorne"
                      className="bg-white/50 border border-gray-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-teal-600/20 focus:bg-white transition-all outline-none text-gray-900 placeholder:text-gray-300" 
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-teal-600 ml-4">Email Address</label>
                    <input 
                      required 
                      type="email" 
                      placeholder=" Thorne@clinical.com"
                      className="bg-white/50 border border-gray-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-teal-600/20 focus:bg-white transition-all outline-none text-gray-900 placeholder:text-gray-300" 
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-teal-600 ml-4">Reason for Visit</label>
                  <select className="bg-white/50 border border-gray-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-teal-600/20 focus:bg-white transition-all outline-none text-gray-900 appearance-none">
                    <option>General Consultation</option>
                    <option>Diagnostics & Lab Work</option>
                    <option>Specialist Referral</option>
                    <option>Concierge Wellness Plan</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-teal-600 ml-4">Your Message</label>
                  <textarea 
                    rows={4} 
                    placeholder="How can we help optimize your health today?"
                    className="bg-white/50 border border-gray-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-teal-600/20 focus:bg-white transition-all outline-none text-gray-900 placeholder:text-gray-300 resize-none" 
                  />
                </div>

                <button 
                  type="submit"
                  className="clinical-gradient text-white rounded-lg py-5 flex items-center justify-center gap-3 font-bold uppercase text-xs tracking-[0.2em] shadow-xl shadow-teal-500/20 hover:scale-[1.02] transition-all group"
                >
                  Confirm Request
                  <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
                
                <p className="text-center text-[10px] text-gray-400">
                  Your data is protected by industry-standard encryption and medical privacy laws.
                </p>
              </form>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center py-20 gap-6"
              >
                <div className="w-20 h-20 bg-medical-teal/10 rounded-full flex items-center justify-center text-medical-teal">
                  <CheckCircle2 size={40} />
                </div>
                <h2 className="text-3xl font-serif">Request Received</h2>
                <p className="text-gray-500 max-w-xs mx-auto">Thank you for choosing Nexus Clinical. A member of our concierge team will contact you within 2 hours.</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-medical-teal text-sm font-bold uppercase tracking-widest mt-4"
                >
                  Send another request
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
