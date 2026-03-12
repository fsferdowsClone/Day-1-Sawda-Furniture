import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  ArrowRight, 
  ChevronRight, 
  Instagram, 
  Twitter, 
  MapPin, 
  Calendar,
  Maximize2
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Home', 'Collections', 'Materials', 'Bespoke', 'Book'];

  return (
    <>
      <nav className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 py-4 flex justify-between items-center",
        scrolled ? "bg-bg-primary/80 backdrop-blur-md py-3" : "bg-transparent"
      )}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-bg-primary font-bold text-xs">S</div>
          <span className="font-serif text-xl tracking-widest uppercase">Sawda</span>
        </div>

        <div className="hidden md:flex gap-8 items-center">
          {links.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`} 
              className="text-[10px] uppercase tracking-[0.2em] text-ink-secondary hover:text-accent transition-colors"
            >
              {link}
            </a>
          ))}
          <button className="px-5 py-2 bg-accent text-bg-primary text-[10px] uppercase tracking-widest font-bold rounded-full hover:scale-105 transition-transform">
            Consultation
          </button>
        </div>

        <button onClick={() => setIsOpen(true)} className="md:hidden text-ink-primary">
          <Menu size={24} />
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-bg-primary flex flex-col p-12"
          >
            <button onClick={() => setIsOpen(false)} className="self-end text-ink-primary mb-12">
              <X size={32} />
            </button>
            <div className="flex flex-col gap-8">
              {links.map((link, i) => (
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="font-serif text-5xl hover:text-accent transition-colors"
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Portal = ({ scrollYProgress }: { scrollYProgress: any }) => {
  const scale1 = useTransform(scrollYProgress, [0, 0.2], [1, 5]);
  const opacity1 = useTransform(scrollYProgress, [0.1, 0.2], [1, 0]);
  
  const scale2 = useTransform(scrollYProgress, [0.2, 0.4], [0.8, 5]);
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4], [0, 1, 0]);

  const scale3 = useTransform(scrollYProgress, [0.4, 0.6], [0.8, 5]);
  const opacity3 = useTransform(scrollYProgress, [0.4, 0.5, 0.6], [0, 1, 0]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden">
      {/* Frame 1 */}
      <motion.div 
        style={{ scale: scale1, opacity: opacity1 }}
        className="absolute w-[80vw] h-[80vh] border-[1px] border-white/10 rounded-[10vw] flex items-center justify-center"
      >
        <div className="w-[90%] h-[90%] border-[1px] border-white/5 rounded-[9vw]" />
      </motion.div>

      {/* Frame 2 */}
      <motion.div 
        style={{ scale: scale2, opacity: opacity2 }}
        className="absolute w-[80vw] h-[80vh] border-[1px] border-accent/20 rounded-[10vw] flex items-center justify-center"
      >
        <div className="w-[90%] h-[90%] border-[1px] border-accent/10 rounded-[9vw]" />
      </motion.div>

      {/* Frame 3 */}
      <motion.div 
        style={{ scale: scale3, opacity: opacity3 }}
        className="absolute w-[80vw] h-[80vh] border-[1px] border-white/10 rounded-full flex items-center justify-center"
      >
        <div className="w-[95%] h-[95%] border-[1px] border-white/5 rounded-full" />
      </motion.div>
    </div>
  );
};

const Section = ({ 
  id, 
  children, 
  className,
  title,
  subtitle
}: { 
  id: string; 
  children: React.ReactNode; 
  className?: string;
  title?: string;
  subtitle?: string;
}) => {
  return (
    <section id={id} className={cn("min-h-screen relative z-10 flex flex-col items-center justify-center px-6 py-24", className)}>
      <div className="max-w-7xl w-full">
        {(title || subtitle) && (
          <div className="mb-16">
            {subtitle && (
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-[10px] uppercase tracking-[0.4em] text-accent block mb-4"
              >
                {subtitle}
              </motion.span>
            )}
            {title && (
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="font-serif text-5xl md:text-7xl leading-tight"
              >
                {title}
              </motion.h2>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

const ProductCard = ({ name, category, image, price }: { name: string, category: string, image: string, price: string }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="group relative aspect-[3/4] bg-bg-secondary rounded-2xl overflow-hidden"
  >
    <img 
      src={image} 
      alt={name} 
      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 group-hover:scale-110 transition-transform"
      referrerPolicy="no-referrer"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent opacity-60" />
    <div className="absolute bottom-0 left-0 w-full p-8">
      <span className="text-[10px] uppercase tracking-widest text-accent mb-2 block">{category}</span>
      <h3 className="font-serif text-2xl mb-1">{name}</h3>
      <p className="text-ink-secondary text-sm">{price}</p>
    </div>
    <motion.button 
      className="absolute top-6 right-6 w-12 h-12 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
    >
      <Maximize2 size={18} />
    </motion.button>
  </motion.div>
);

// --- Main App ---

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div ref={containerRef} className="bg-bg-primary selection:bg-accent selection:text-bg-primary">
      <Nav />
      <Portal scrollYProgress={smoothProgress} />

      {/* Hero Section */}
      <section id="home" className="h-screen flex flex-col items-center justify-center relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-center z-10"
        >
          <span className="text-[10px] uppercase tracking-[0.6em] text-accent mb-6 block">Est. 1984</span>
          <h1 className="font-serif text-[15vw] leading-[0.8] uppercase mb-8">
            Quiet<br />
            <span className="italic ml-[2vw]">Luxury</span>
          </h1>
          <p className="max-w-md mx-auto text-ink-secondary text-sm leading-relaxed px-6">
            Curating architectural furniture that speaks through silence. 
            Honest materials, precise geometry, timeless presence.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] uppercase tracking-widest text-ink-secondary">Scroll to Explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
        </motion.div>
      </section>

      {/* Collections Section */}
      <Section 
        id="collections" 
        subtitle="The 2024 Series" 
        title="Signature Forms"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProductCard 
            category="Seating"
            name="Arca Lounge"
            price="$4,200"
            image="https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=800"
          />
          <ProductCard 
            category="Tables"
            name="Mono Monolith"
            price="$6,800"
            image="https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800"
          />
          <ProductCard 
            category="Lighting"
            name="Halo Pendant"
            price="$2,100"
            image="https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=800"
          />
        </div>
        <div className="mt-16 flex justify-center">
          <button className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-bold hover:text-accent transition-colors">
            View All Collections <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </Section>

      {/* Materials Section */}
      <Section id="materials" className="bg-bg-secondary/30">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-accent block mb-4">Materiality</span>
            <h2 className="font-serif text-5xl md:text-7xl leading-tight mb-8">Honest<br />Substance</h2>
            <p className="text-ink-secondary leading-relaxed mb-12 max-w-md">
              We source only the finest raw materials. Italian marble, sustainably harvested walnut, 
              and hand-finished brass that develops a unique patina over time.
            </p>
            <div className="space-y-6">
              {['Carrara Marble', 'American Walnut', 'Brushed Brass', 'Belgian Linen'].map((mat, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={mat} 
                  className="flex items-center justify-between py-4 border-b border-white/5 group cursor-pointer"
                >
                  <span className="font-serif text-xl group-hover:text-accent transition-colors">{mat}</span>
                  <ChevronRight size={16} className="text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative aspect-square">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="w-full h-full rounded-full overflow-hidden border-[1px] border-accent/20 p-4"
            >
              <img 
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200" 
                alt="Materials" 
                className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -bottom-8 -left-8 glass p-8 rounded-2xl max-w-[200px]">
              <p className="text-[10px] leading-relaxed text-ink-secondary uppercase tracking-widest">
                "Texture is the silent language of luxury."
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Bespoke Section */}
      <Section id="bespoke" title="The Atelier" subtitle="Custom Craft">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { step: '01', title: 'Consultation', desc: 'Understanding your spatial requirements and aesthetic vision.' },
            { step: '02', title: 'Curation', desc: 'Selecting materials and finishes that harmonize with your environment.' },
            { step: '03', title: 'Creation', desc: 'Hand-crafting each piece in our local artisan workshops.' }
          ].map((item) => (
            <div key={item.step} className="p-8 glass rounded-3xl group hover:bg-accent transition-colors duration-500">
              <span className="font-serif text-4xl mb-6 block group-hover:text-bg-primary transition-colors">{item.step}</span>
              <h3 className="text-lg font-bold uppercase tracking-widest mb-4 group-hover:text-bg-primary transition-colors">{item.title}</h3>
              <p className="text-sm text-ink-secondary leading-relaxed group-hover:text-bg-primary/80 transition-colors">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Booking Section */}
      <Section id="book" className="bg-accent text-bg-primary">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-5xl md:text-7xl mb-8">Begin Your<br />Journey</h2>
          <p className="mb-12 text-bg-primary/70 uppercase tracking-widest text-xs font-bold">
            Private viewings available by appointment only.
          </p>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input 
                type="text" 
                placeholder="Name" 
                className="w-full bg-transparent border-b-2 border-bg-primary/20 p-4 focus:border-bg-primary outline-none transition-colors placeholder:text-bg-primary/40"
              />
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full bg-transparent border-b-2 border-bg-primary/20 p-4 focus:border-bg-primary outline-none transition-colors placeholder:text-bg-primary/40"
              />
            </div>
            <button className="w-full py-6 bg-bg-primary text-accent uppercase tracking-[0.4em] font-bold hover:scale-[1.02] transition-transform">
              Request Appointment
            </button>
          </form>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-bg-primary font-bold text-xs">S</div>
              <span className="font-serif text-xl tracking-widest uppercase">Sawda</span>
            </div>
            <p className="text-ink-secondary text-sm max-w-xs leading-relaxed">
              Redefining the boundaries of contemporary furniture design through architectural precision and material honesty.
            </p>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-widest text-accent mb-6 font-bold">Contact</h4>
            <ul className="space-y-4 text-sm text-ink-secondary">
              <li className="flex items-center gap-2"><MapPin size={14} /> Milan, Italy</li>
              <li className="flex items-center gap-2"><Calendar size={14} /> Mon - Fri, 10am - 6pm</li>
              <li>info@sawda.furniture</li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-widest text-accent mb-6 font-bold">Follow</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-accent transition-colors"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-accent transition-colors"><Twitter size={18} /></a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center gap-4">
          <p className="text-[10px] uppercase tracking-widest text-ink-secondary">© 2026 Sawda Furniture. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] uppercase tracking-widest text-ink-secondary hover:text-accent">Privacy</a>
            <a href="#" className="text-[10px] uppercase tracking-widest text-ink-secondary hover:text-accent">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
