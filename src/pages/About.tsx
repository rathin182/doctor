import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MILESTONES = [
  { year: '2012', title: 'Foundations', desc: 'Dr. Evelyn Nexus begins her journey in cardiothoracic research at Stanford.' },
  { year: '2016', title: 'Innovative Practice', desc: 'Opening the first digital-first clinic in London, focused on preventative care.' },
  { year: '2020', title: 'Global Impact', desc: 'Spearheading telehealth initiatives during the global crisis.' },
  { year: 'Today', title: 'Nexus Clinical', desc: 'Combining a decade of clinical excellence with next-gen medical technology.' }
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      MILESTONES.forEach((_, i) => {
        gsap.from(`.milestone-${i}`, {
          scrollTrigger: {
            trigger: `.milestone-${i}`,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          },
          opacity: 0,
          y: 50,
          duration: 1,
          ease: 'power3.out'
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-40 pb-32">
      <section className="px-6 mb-32">
        <div className="max-w-4xl mx-auto text-center md:text-left">
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-fluid-h2 mb-12"
          >
            A legacy of <span className="italic text-medical-teal">care</span> & <span className="font-sans font-medium">precision.</span>
          </motion.h1>
          
          <div className="prose prose-xl prose-gray font-light leading-relaxed">
            <p className="mb-6">
              Our story is not about machines or data. It's about the people behind them. Dr. Evelyn Nexus founded this practice with a singular vision: to restore the sanctity of the patient-doctor relationship through the lens of modern innovation.
            </p>
            <p>
              We believe that the best healthcare happens when expertise meets authoritativeness, and trust is built through consistent, reliable performance. Our tactile clinical environment is designed to be a sanctuary of health.
            </p>
          </div>
        </div>
      </section>

      {/* Storytelling Timeline */}
      <section className="px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
            <div className="sticky top-40 h-fit">
              <h2 className="text-4xl md:text-6xl font-serif mb-6">Our Journey</h2>
              <p className="text-gray-500 max-w-sm">Tracing the steps that led to the creation of Nexus Clinical, a sanctuary of modern medicine.</p>
              <div className="w-16 h-1 mt-10 bg-medical-teal rounded-full" />
            </div>

            <div className="flex flex-col gap-32">
              {MILESTONES.map((item, i) => (
                <div key={i} className={`milestone-${i} flex flex-col gap-6`}>
                  <span className="text-8xl font-serif text-gray-100 italic select-none">{item.year}</span>
                  <div className="pl-6 border-l-2 border-medical-teal/30">
                    <h3 className="text-2xl font-serif text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-500 font-light leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SEO Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Physician",
          "name": "Dr. Evelyn Nexus",
          "medicalSpecialty": "Internal Medicine",
          "description": "Founder of Nexus Clinical, expert in preventative care and high-tech diagnostics.",
          "memberOf": {
            "@type": "MedicalOrganization",
            "name": "Nexus Clinical"
          }
        })}
      </script>
    </div>
  );
}
