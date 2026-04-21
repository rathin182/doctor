import { motion } from 'motion/react';
import { ArrowRight, Shield, Heart, Zap, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero text animation
      gsap.from('.hero-title span', {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: 'expo.out',
        stagger: 0.2,
      });

      // Floating elements animation
      gsap.to('.hero-badge', {
        y: 15,
        repeat: -1,
        yoyo: true,
        duration: 3,
        ease: 'sine.inOut'
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-40">
      {/* Hero Section */}
      <section className="px-6 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-8 md:w-3/5">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 mb-4 text-xs font-bold text-teal-600 uppercase tracking-widest"
            >
              <span className="w-10 h-px bg-teal-600"></span>
              Board Certified Primary Care
            </motion.div>

            <h1 className="hero-title text-fluid-h1 leading-[0.9] text-gray-900">
              <span className="block overflow-hidden relative">Modern precision in</span>
              <span className="block overflow-hidden relative italic">Evidence-based care.</span>
            </h1>

            <p className="max-w-md text-gray-500 text-lg leading-relaxed mb-8 font-sans">
              Integrating advanced diagnostic technology with a high-touch patient philosophy. We offer clinical excellence for the modern life.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link 
                to="/services" 
                className="clinical-gradient text-white px-10 py-5 rounded-lg flex items-center justify-center gap-3 group font-bold uppercase text-xs tracking-widest shadow-xl shadow-teal-500/20"
              >
                <span>View Specializations</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/portal" 
                className="bg-white border border-gray-200 text-gray-700 px-10 py-5 rounded-lg flex items-center justify-center gap-3 hover:bg-gray-50 transition-all font-bold uppercase text-xs tracking-widest"
              >
                Patient Portal
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Blocks */}
      <section className="bg-clinical-gray/80 backdrop-blur-sm py-20 px-6 border-y border-gray-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: <Activity className="text-medical-teal" />, title: "Precision Diagnostics", desc: "Utilizing AI-driven data analysis for earlier and more accurate detections." },
            { icon: <Heart className="text-medical-teal" />, title: "Concierge Wellness", desc: "Experience healthcare designed around your schedule and specific needs." },
            { icon: <Zap className="text-medical-teal" />, title: "Instant Access", desc: "Direct communication channels with your care team via our secure portal." }
          ].map((item, i) => (
            <div key={i} className="flex flex-col gap-4 p-8 bg-white rounded-[2rem] shadow-sm hover:shadow-xl transition-shadow border border-white/50">
              <div className="w-12 h-12 bg-clinical-white rounded-2xl flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="text-xl font-serif text-gray-900">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SEO Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalBusiness",
          "name": "Nexus Clinical",
          "description": "High-end medical practice blending technology and empathy.",
          "medicalSpecialty": "General Practice",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Clinical Drive",
            "addressLocality": "Metropolis",
            "postalCode": "90210"
          }
        })}
      </script>
    </div>
  );
}
