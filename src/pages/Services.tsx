import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Stethoscope, Activity, Heart, Brain, Droplets, FlaskConical } from 'lucide-react';

const SERVICES = [
  { 
    title: 'Precision Diagnostics', 
    icon: <FlaskConical className="text-medical-teal" />, 
    img: 'https://picsum.photos/seed/medical1/800/600',
    desc: 'Advanced lab work and imaging interpreted with AI-assisted precision.'
  },
  { 
    title: 'Holistic Checkups', 
    icon: <Stethoscope className="text-medical-teal" />, 
    img: 'https://picsum.photos/seed/medical2/800/600',
    desc: 'Comprehensive wellness assessments that look at the whole person, not just symptoms.'
  },
  { 
    title: 'Cardiovascular Care', 
    icon: <Heart className="text-medical-teal" />, 
    img: 'https://picsum.photos/seed/medical3/800/600',
    desc: 'High-end heart health monitoring and preventative management.'
  },
  { 
    title: 'Neural Wellness', 
    icon: <Brain className="text-medical-teal" />, 
    img: 'https://picsum.photos/seed/medical4/800/600',
    desc: 'Cutting-edge approaches to mental health and cognitive longevity.'
  },
  { 
    title: 'Metabolic Optimization', 
    icon: <Droplets className="text-medical-teal" />, 
    img: 'https://picsum.photos/seed/medical5/800/600',
    desc: 'Data-driven nutritional and lifestyle plans to unlock peak metabolic performance.'
  },
  { 
    title: 'Immune Resilience', 
    icon: <Activity className="text-medical-teal" />, 
    img: 'https://picsum.photos/seed/medical6/800/600',
    desc: 'Advanced protocols to strengthen and protect your biological defenses.'
  }
];

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power2.out'
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-40 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h1 className="text-fluid-h2 mb-6">World-class <span className="italic text-medical-teal">expertise</span> for your most vital asset.</h1>
            <p className="text-gray-500 text-lg font-light leading-relaxed">
              We provide a curated selection of medical services designed for individuals who demand precision, privacy, and performance.
            </p>
          </div>
          <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm">
            <span className="text-medical-teal font-bold text-3xl">99.8%</span>
            <p className="text-xs uppercase tracking-widest text-gray-400 mt-1">Diagnostic Accuracy</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {SERVICES.map((item, i) => (
            <motion.div 
              key={i} 
              className="service-card group cursor-pointer glass-panel p-4 rounded-[2.5rem] hover:border-teal-600 transition-colors"
              whileHover={{ y: -10 }}
            >
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden mb-8 shadow-sm">
                <img 
                  src={`${item.img}?auto=compress&cs=tinysrgb&w=800&lazy=load`} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex flex-col gap-3 px-4 pb-4">
                <div className="text-[10px] text-teal-600 font-bold mb-2 uppercase tracking-widest">0{i + 1}</div>
                <h3 className="text-2xl font-serif text-gray-900 mb-1">{item.title}</h3>
                <p className="text-gray-500 font-sans text-sm leading-relaxed">
                  {item.desc}
                </p>
                <div className="mt-4 flex items-center gap-2 text-teal-600 text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More <span>&rarr;</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
