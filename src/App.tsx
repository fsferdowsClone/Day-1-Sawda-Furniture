import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'motion/react';
import { loadStripe } from '@stripe/stripe-js';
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

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('button, a, .cursor-pointer')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div 
        className="cursor-dot"
        animate={{ x: position.x - 4, y: position.y - 4 }}
        transition={{ type: 'spring', damping: 30, stiffness: 250, mass: 0.5 }}
      />
      <motion.div 
        className="cursor-outline"
        animate={{ 
          x: position.x - 20, 
          y: position.y - 20,
          scale: isHovering ? 1.5 : 1,
          borderColor: isHovering ? 'var(--color-accent)' : 'rgba(197, 160, 89, 0.3)'
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 150, mass: 0.8 }}
      />
    </>
  );
};

const RevealText = ({ text, className }: { text: string, className?: string }) => {
  const words = text.split(' ');
  
  return (
    <div className={cn("flex flex-wrap gap-x-[0.3em]", className)}>
      {words.map((word, i) => (
        <div key={i} className="overflow-hidden">
          <motion.span
            initial={{ y: '100%' }}
            whileInView={{ y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.05, ease: [0.215, 0.61, 0.355, 1] }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </div>
      ))}
    </div>
  );
};

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Home', 'Heritage', 'Collections', 'Philosophy', 'Atelier', 'Materials', 'Bespoke'];

  return (
    <>
      <nav className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-4 md:px-6 py-3 md:py-4 flex justify-between items-center",
        scrolled ? "bg-bg-primary/80 backdrop-blur-md py-2 md:py-3" : "bg-transparent"
      )}>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 md:w-8 md:h-8 bg-accent rounded-full flex items-center justify-center text-bg-primary font-bold text-[10px] md:text-xs">S</div>
          <span className="font-serif text-lg md:text-xl tracking-widest uppercase">Sawda</span>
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
  const scale1 = useTransform(scrollYProgress, [0, 0.2], [1, 3]);
  const opacity1 = useTransform(scrollYProgress, [0.05, 0.15], [0.3, 0]);
  
  const scale2 = useTransform(scrollYProgress, [0.2, 0.4], [0.8, 3]);
  const opacity2 = useTransform(scrollYProgress, [0.15, 0.25, 0.35], [0, 0.2, 0]);

  const scale3 = useTransform(scrollYProgress, [0.4, 0.6], [0.8, 3]);
  const opacity3 = useTransform(scrollYProgress, [0.35, 0.45, 0.55], [0, 0.2, 0]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden">
      {/* Frame 1 */}
      <motion.div 
        style={{ scale: scale1, opacity: opacity1 }}
        className="absolute w-[90vw] h-[90vh] border-[0.5px] border-white/20 rounded-[5vw] flex items-center justify-center"
      >
        <div className="w-[95%] h-[95%] border-[0.5px] border-white/10 rounded-[4.5vw]" />
      </motion.div>

      {/* Frame 2 */}
      <motion.div 
        style={{ scale: scale2, opacity: opacity2 }}
        className="absolute w-[90vw] h-[90vh] border-[0.5px] border-accent/30 rounded-[5vw] flex items-center justify-center"
      >
        <div className="w-[95%] h-[95%] border-[0.5px] border-accent/10 rounded-[4.5vw]" />
      </motion.div>

      {/* Frame 3 */}
      <motion.div 
        style={{ scale: scale3, opacity: opacity3 }}
        className="absolute w-[90vw] h-[90vh] border-[0.5px] border-white/20 rounded-full flex items-center justify-center"
      >
        <div className="w-[98%] h-[98%] border-[0.5px] border-white/10 rounded-full" />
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
    <section id={id} className={cn("min-h-[80vh] relative z-10 flex flex-col items-center justify-center px-4 md:px-8 py-16 md:py-24", className)}>
      <div className="max-w-6xl w-full">
        {(title || subtitle) && (
          <div className="mb-10 md:mb-16">
            {subtitle && (
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="text-[10px] md:text-[12px] uppercase tracking-[0.5em] text-accent mb-4 block"
              >
                {subtitle}
              </motion.span>
            )}
            {title && (
              <RevealText 
                text={title} 
                className="font-serif text-4xl md:text-6xl lg:text-7xl leading-tight" 
              />
            )}
          </div>
        )}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.215, 0.61, 0.355, 1] }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
};

import { FurnitureViewer } from './components/FurnitureViewer';

const TopicModal = ({ topic, onClose }: { topic: any, onClose: () => void }) => {
  if (!topic) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-bg-primary/95 backdrop-blur-xl"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="relative w-full max-w-2xl bg-bg-secondary rounded-3xl p-8 md:p-12 shadow-2xl"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent hover:text-bg-primary transition-colors"
        >
          <X size={20} />
        </button>

        <span className="text-[10px] uppercase tracking-[0.4em] text-accent mb-4 block">{topic.category}</span>
        <h2 className="font-serif text-4xl md:text-5xl mb-6 leading-tight">{topic.title}</h2>
        <div className="w-20 h-[1px] bg-accent mb-8" />
        <p className="text-ink-secondary text-sm md:text-base leading-relaxed mb-8">
          {topic.content}
        </p>
        
        {topic.image && (
          <div className="aspect-video rounded-xl overflow-hidden mb-8">
            <img src={topic.image} alt={topic.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        )}

        <button 
          onClick={onClose}
          className="w-full py-4 bg-accent text-bg-primary text-[10px] uppercase tracking-[0.3em] font-bold rounded-full"
        >
          Close Detail
        </button>
      </motion.div>
    </motion.div>
  );
};

const ProductModal = ({ product, onClose }: { product: any, onClose: () => void }) => {
  if (!product) return null;

  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = async () => {
    setIsProcessing(true);
    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ product }),
      });

      const session = await response.json();
      
      if (session.error) {
        alert(session.error);
        setIsProcessing(false);
        return;
      }

      const stripe = await loadStripe((import.meta as any).env.VITE_STRIPE_PUBLISHABLE_KEY || '');
      if (stripe) {
        await (stripe as any).redirectToCheckout({
          sessionId: session.id,
        });
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong. Please try again.');
      setIsProcessing(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-bg-primary/95 backdrop-blur-xl"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="relative w-full max-w-5xl bg-bg-secondary rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent hover:text-bg-primary transition-colors"
        >
          <X size={20} />
        </button>

        <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-bg-primary/50">
          {product.is3D ? (
            <FurnitureViewer type={product.type} />
          ) : (
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          )}
        </div>

        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center overflow-y-auto">
          <span className="text-[10px] uppercase tracking-[0.4em] text-accent mb-4 block">{product.category}</span>
          <h2 className="font-serif text-4xl md:text-5xl mb-6 leading-tight">{product.name}</h2>
          <p className="text-ink-secondary text-sm md:text-base leading-relaxed mb-8">
            {product.description || "A masterclass in architectural furniture design. Each piece is meticulously crafted using traditional techniques and modern precision to ensure a lifetime of presence in your space."}
          </p>
          
          <div className="grid grid-cols-2 gap-8 mb-10">
            <div>
              <span className="text-[9px] uppercase tracking-widest text-ink-secondary block mb-2">Price</span>
              <span className="text-xl font-bold text-accent">{product.price}</span>
            </div>
            <div>
              <span className="text-[9px] uppercase tracking-widest text-ink-secondary block mb-2">Material</span>
              <span className="text-sm">Solid Walnut & Brass</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={handleCheckout}
              disabled={isProcessing}
              className="flex-1 py-4 bg-accent text-bg-primary text-[10px] uppercase tracking-[0.3em] font-bold rounded-full hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'Processing...' : 'Acquire Now'}
            </button>
            <button className="flex-1 py-4 border border-white/10 text-ink-primary text-[10px] uppercase tracking-[0.3em] font-bold rounded-full hover:bg-white/5 transition-colors">
              Download Specs
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProductCard = ({ product, onClick }: { product: any, onClick: () => void }) => (
  <motion.div 
    whileHover={{ y: -12 }}
    onClick={onClick}
    className="group relative aspect-[4/5] bg-bg-secondary rounded-2xl overflow-hidden flex flex-col cursor-pointer border border-white/5 hover:border-accent/20 transition-colors duration-500"
  >
    <div className="flex-1 relative overflow-hidden">
      {product.is3D ? (
        <FurnitureViewer type={product.type} />
      ) : (
        <motion.img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-1000 group-hover:scale-110 transition-transform"
          referrerPolicy="no-referrer"
        />
      )}
      {product.is3D && (
        <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full pointer-events-none">
          <span className="text-[8px] uppercase tracking-widest text-accent font-bold">3D View</span>
        </div>
      )}
    </div>
    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg-primary via-bg-primary/20 to-transparent opacity-90 h-2/3 pointer-events-none" />
    <div className="p-8 relative z-10">
      <span className="text-[10px] uppercase tracking-[0.4em] text-accent mb-3 block">{product.category}</span>
      <h3 className="font-serif text-2xl md:text-3xl mb-1 leading-tight">{product.name}</h3>
      <p className="text-ink-secondary text-sm md:text-base font-light tracking-wide">{product.price}</p>
    </div>
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      whileHover={{ opacity: 1, scale: 1 }}
      className="absolute top-6 right-6 w-12 h-12 rounded-full glass flex items-center justify-center z-20"
    >
      <Maximize2 size={18} className="text-accent" />
    </motion.div>
  </motion.div>
);

// --- Main App ---

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [selectedTopic, setSelectedTopic] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial load for premium feel
    const timer = setTimeout(() => setIsLoading(false), 1500);
    
    // Handle Stripe redirect messages
    const query = new URLSearchParams(window.location.search);
    if (query.get('success')) {
      alert('Order placed successfully! Our atelier will contact you shortly for shipping details.');
      window.history.replaceState({}, '', window.location.pathname);
    }
    if (query.get('canceled')) {
      alert('Order canceled. Feel free to continue exploring our collection.');
      window.history.replaceState({}, '', window.location.pathname);
    }

    return () => clearTimeout(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const products = [
    {
      id: 1,
      category: "Seating",
      name: "Arca Lounge",
      price: "$4,200",
      is3D: true,
      type: "chair",
      description: "The Arca Lounge is a sculptural masterpiece, blending ergonomic comfort with architectural precision. Hand-finished walnut frame with premium leather upholstery."
    },
    {
      id: 2,
      category: "Tables",
      name: "Mono Monolith",
      price: "$6,800",
      is3D: true,
      type: "table",
      description: "A singular statement of form. The Mono Monolith table is carved from solid Carrara marble, celebrating the raw beauty of natural stone."
    },
    {
      id: 3,
      category: "Seating",
      name: "Velvet Sofa",
      price: "$8,500",
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1200",
      description: "Deep-seated luxury. Our signature sofa features high-density foam and hand-tufted velvet for an unparalleled lounging experience."
    },
    {
      id: 4,
      category: "Storage",
      name: "Zenith Cabinet",
      price: "$5,400",
      image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=1200",
      description: "Minimalist storage with maximum impact. The Zenith Cabinet features push-to-open doors and a floating brass base."
    },
    {
      id: 5,
      category: "Seating",
      name: "Nordic Armchair",
      price: "$2,800",
      image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=1200",
      description: "Clean lines and organic warmth. Inspired by Scandinavian minimalism, crafted for modern living."
    },
    {
      id: 6,
      category: "Lighting",
      name: "Halo Pendant",
      price: "$2,100",
      image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=800",
      description: "A celestial glow for your interior. The Halo Pendant uses diffused LED technology within a hand-brushed brass ring."
    }
  ];

  return (
    <div ref={containerRef} className="bg-bg-primary selection:bg-accent selection:text-bg-primary">
      <CustomCursor />
      <Nav />
      
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[200] bg-bg-primary flex items-center justify-center"
          >
            <div className="flex flex-col items-center gap-6">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-12 h-12 border border-accent/30 rounded-full flex items-center justify-center"
              >
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-8 h-8 border-t-2 border-accent rounded-full"
                />
              </motion.div>
              <span className="text-[10px] uppercase tracking-[0.8em] text-accent animate-pulse">Sawda</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Portal scrollYProgress={smoothProgress} />
      
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
          />
        )}
        {selectedTopic && (
          <TopicModal 
            topic={selectedTopic} 
            onClose={() => setSelectedTopic(null)} 
          />
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="h-screen flex flex-col items-center justify-center relative overflow-hidden px-6">
        <div className="absolute inset-0 z-0">
          <motion.img 
            style={{ 
              scale: useTransform(smoothProgress, [0, 0.3], [1.1, 1.4]),
              opacity: useTransform(smoothProgress, [0, 0.2], [0.5, 0])
            }}
            src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Furniture" 
            className="w-full h-full object-cover grayscale brightness-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/10 via-bg-primary/30 to-bg-primary" />
        </div>

        <div className="text-center z-10 max-w-5xl px-6">
          <motion.span 
            initial={{ opacity: 0, letterSpacing: '1.5em' }}
            animate={{ opacity: 1, letterSpacing: '0.8em' }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="text-[10px] md:text-[12px] uppercase text-accent mb-10 block"
          >
            Milan — Since 1984
          </motion.span>
          
          <div className="mb-10 md:mb-16">
            <RevealText 
              text="THE ART OF" 
              className="font-serif text-[12vw] md:text-[8vw] leading-[0.8] uppercase justify-center mb-4" 
            />
            <RevealText 
              text="SILENT LIVING" 
              className="font-serif text-[12vw] md:text-[8vw] leading-[0.8] uppercase italic justify-center" 
            />
          </div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1.2 }}
            className="max-w-md md:max-w-2xl mx-auto text-ink-secondary text-sm md:text-xl font-light leading-relaxed mb-16 tracking-wide"
          >
            We do not build furniture. We curate the atmosphere of your sanctuary. 
            Architectural heirlooms crafted with precision and material honesty.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            <button 
              onClick={() => document.getElementById('heritage')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-12 py-5 bg-accent text-bg-primary text-[11px] uppercase tracking-[0.5em] font-bold rounded-full hover:scale-105 transition-transform shadow-2xl shadow-accent/20"
            >
              Begin The Journey
            </button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 md:gap-4"
        >
          <span className="text-[8px] md:text-[9px] uppercase tracking-widest text-ink-secondary">Scroll</span>
          <div className="w-[1px] h-8 md:h-12 bg-gradient-to-b from-accent to-transparent" />
        </motion.div>
      </section>

      {/* Heritage Section */}
      <Section id="heritage" subtitle="The Legacy" title="A Story of Silence">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <p className="text-xl md:text-2xl font-serif italic text-accent leading-relaxed">
              "We do not build furniture. We curate the silence between the walls."
            </p>
            <p className="text-ink-secondary text-sm md:text-base leading-relaxed font-light">
              Founded in 1984 in a small atelier in Milan, Sawda began as a rebellion against the disposable. 
              Our founder, Alessandro Sawda, believed that a chair should not just be a seat, but a witness to a lifetime. 
              He spent years perfecting the 'Invisible Joinery'—a technique where the structure is as beautiful as the surface.
            </p>
            <p className="text-ink-secondary text-sm md:text-base leading-relaxed font-light">
              Today, we continue that tradition. Every piece is born from a single block of material, 
              honoring the organic flaws and architectural strengths of the earth.
            </p>
            <div className="pt-8">
              <button className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-bold hover:text-accent transition-colors">
                Read Our Full Story <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
          <div className="relative aspect-[3/4] rounded-3xl overflow-hidden">
            <motion.img 
              initial={{ scale: 1.2 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 2 }}
              src="https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&q=80&w=1200" 
              alt="Artisan at work" 
              className="w-full h-full object-cover grayscale brightness-75"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/60 to-transparent" />
          </div>
        </div>
      </Section>

      {/* Collections Section */}
      <Section 
        id="collections" 
        subtitle="The 2024 Series" 
        title="Signature Forms"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard 
              key={product.id}
              product={product}
              onClick={() => setSelectedProduct(product)}
            />
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <button className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-bold hover:text-accent transition-colors">
            View All Collections <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </Section>

      {/* Philosophy Section */}
      <Section id="philosophy" subtitle="The Ethos" title="Architectural Honesty">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {[
            {
              title: "Material Sourcing",
              desc: "We only use timber from certified sustainable forests in Northern Italy and the Black Forest. Each slab is hand-selected for its grain character.",
              icon: "01"
            },
            {
              title: "Time as a Tool",
              desc: "Our wood is air-dried for a minimum of 24 months. We do not rush nature; we wait for the material to reach its perfect equilibrium.",
              icon: "02"
            },
            {
              title: "Human Precision",
              desc: "While we use modern tools for structural integrity, every finishing touch is done by hand, ensuring no two pieces are ever identical.",
              icon: "03"
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="p-10 bg-bg-secondary/50 rounded-3xl border border-white/5 hover:border-accent/30 transition-colors group"
            >
              <span className="text-4xl font-serif text-accent/20 group-hover:text-accent transition-colors block mb-6">{item.icon}</span>
              <h3 className="text-xl font-serif mb-4">{item.title}</h3>
              <p className="text-ink-secondary text-sm leading-relaxed font-light">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Materials Section */}
      <Section id="materials" className="bg-bg-secondary/20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="order-2 lg:order-1">
            <span className="text-[9px] md:text-[10px] uppercase tracking-[0.4em] text-accent block mb-3">Materiality</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 md:mb-8">Honest<br />Substance</h2>
            <p className="text-ink-secondary text-xs md:text-sm leading-relaxed mb-8 md:mb-10 max-w-sm">
              We source only the finest raw materials. Italian marble, sustainably harvested walnut, 
              and hand-finished brass that develops a unique patina over time.
            </p>
            <div className="space-y-4 md:space-y-5">
              {[
                { title: 'Carrara Marble', content: 'Sourced from the heart of Tuscany, our marble is selected for its unique veining and timeless durability. Each slab is hand-picked to ensure it meets our rigorous standards for architectural quality.', category: 'Material' },
                { title: 'American Walnut', content: 'Sustainably harvested and hand-finished to reveal the deep, warm tones of the natural grain. We use traditional oiling techniques that protect the wood while allowing it to breathe.', category: 'Material' },
                { title: 'Brushed Brass', content: 'Solid brass components that are hand-brushed to create a soft, architectural glow. Over time, it develops a rich patina that tells the story of its use.', category: 'Material' },
                { title: 'Belgian Linen', content: 'The finest linen weaves from Flanders, offering both tactile comfort and structural elegance. Naturally breathable and exceptionally durable.', category: 'Material' }
              ].map((mat, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={mat.title} 
                  onClick={() => setSelectedTopic(mat)}
                  className="flex items-center justify-between py-3 border-b border-white/5 group cursor-pointer"
                >
                  <span className="font-serif text-lg md:text-xl group-hover:text-accent transition-colors">{mat.title}</span>
                  <ChevronRight size={14} className="text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative aspect-square order-1 lg:order-2 max-w-md mx-auto lg:max-w-none w-full">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="w-full h-full rounded-2xl overflow-hidden border-[0.5px] border-accent/20 p-3"
            >
              <img 
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200" 
                alt="Materials" 
                className="w-full h-full object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 glass p-4 md:p-6 rounded-xl max-w-[160px] md:max-w-[200px]">
              <p className="text-[8px] md:text-[9px] leading-relaxed text-ink-secondary uppercase tracking-widest italic">
                "Texture is the silent language of luxury."
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Bespoke Section */}
      <Section id="bespoke" title="The Atelier" subtitle="Custom Craft">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {[
            { 
              step: '01', 
              title: 'Consultation', 
              content: 'Understanding your spatial requirements and aesthetic vision. We begin with a deep dive into how you live and interact with your environment.',
              category: 'Process' 
            },
            { 
              step: '02', 
              title: 'Curation', 
              content: 'Selecting materials and finishes that harmonize with your environment. We provide samples and 3D visualizations to ensure perfect alignment.',
              category: 'Process' 
            },
            { 
              step: '03', 
              title: 'Creation', 
              content: 'Hand-crafting each piece in our local artisan workshops. Every joint is hand-fitted and every surface is hand-finished to perfection.',
              category: 'Process' 
            }
          ].map((item) => (
            <div 
              key={item.step} 
              onClick={() => setSelectedTopic(item)}
              className="p-6 md:p-8 glass rounded-2xl group hover:bg-accent transition-colors duration-500 border-[0.5px] border-white/5 cursor-pointer"
            >
              <span className="font-serif text-3xl md:text-4xl mb-4 md:mb-6 block group-hover:text-bg-primary transition-colors">{item.step}</span>
              <h3 className="text-base md:text-lg font-bold uppercase tracking-widest mb-3 md:mb-4 group-hover:text-bg-primary transition-colors">{item.title}</h3>
              <p className="text-xs md:text-sm text-ink-secondary leading-relaxed group-hover:text-bg-primary/80 transition-colors">{item.content.substring(0, 80)}...</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Booking Section */}
      <Section id="book" className="bg-accent text-bg-primary py-20 md:py-32">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="font-serif text-4xl md:text-6xl mb-6 md:mb-8">Begin Your<br />Journey</h2>
          <p className="mb-10 md:mb-12 text-bg-primary/70 uppercase tracking-[0.2em] text-[9px] md:text-[10px] font-bold">
            Private viewings available by appointment only.
          </p>
          <form className="space-y-4 md:space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <input 
                type="text" 
                placeholder="Name" 
                className="w-full bg-transparent border-b border-bg-primary/20 py-3 md:py-4 focus:border-bg-primary outline-none transition-colors placeholder:text-bg-primary/40 text-sm"
              />
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full bg-transparent border-b border-bg-primary/20 py-3 md:py-4 focus:border-bg-primary outline-none transition-colors placeholder:text-bg-primary/40 text-sm"
              />
            </div>
            <button className="w-full py-4 md:py-5 bg-bg-primary text-accent uppercase tracking-[0.3em] text-[10px] md:text-[11px] font-bold hover:scale-[1.01] transition-transform rounded-sm">
              Request Appointment
            </button>
          </form>
        </div>
      </Section>

      {/* Atelier Section */}
      <Section id="atelier" subtitle="The Space" title="Where Time Stands Still">
        <div className="relative h-[80vh] rounded-3xl overflow-hidden group">
          <motion.img 
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 3 }}
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
            alt="The Sawda Atelier" 
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center text-center p-6">
            <div className="max-w-2xl space-y-8">
              <p className="text-xl md:text-3xl font-serif italic leading-relaxed">
                Located in the heart of Milan's design district, our atelier is more than a showroom. 
                It is a sanctuary where the past and future of design converge.
              </p>
              <div className="pt-6">
                <button className="px-8 py-4 border border-white/30 rounded-full text-[10px] uppercase tracking-[0.4em] hover:bg-white hover:text-bg-primary transition-all duration-500">
                  Book A Private Viewing
                </button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-24 px-6 border-t border-white/5 bg-bg-secondary/30">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-bg-primary font-bold text-sm shadow-lg shadow-accent/20">S</div>
              <span className="font-serif text-2xl tracking-[0.2em] uppercase">Sawda</span>
            </div>
            <p className="text-ink-secondary text-base max-w-sm leading-relaxed font-light">
              Redefining the boundaries of contemporary furniture design through architectural precision, material honesty, and a commitment to timeless elegance.
            </p>
            <div className="flex gap-6 mt-10">
              {[Instagram, Twitter].map((Icon, i) => (
                <motion.a 
                  key={i}
                  href="#" 
                  whileHover={{ y: -5, color: 'var(--color-accent)' }}
                  className="text-ink-secondary transition-colors"
                >
                  <Icon size={22} />
                </motion.a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.3em] text-accent mb-8 font-bold">Navigation</h4>
            <ul className="space-y-4">
              {['Collections', 'Materials', 'Bespoke', 'Atelier', 'Journal'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-ink-secondary hover:text-accent transition-colors duration-300 font-light tracking-wide">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.3em] text-accent mb-8 font-bold">Atelier</h4>
            <ul className="space-y-4 text-sm text-ink-secondary font-light leading-relaxed">
              <li className="flex items-start gap-3"><MapPin size={16} className="text-accent shrink-0 mt-1" /> <span>Via della Spiga, 15<br />20121 Milano MI, Italy</span></li>
              <li className="flex items-center gap-3"><Calendar size={16} className="text-accent shrink-0" /> <span>By Appointment Only</span></li>
              <li className="pt-4"><a href="mailto:atelier@sawda.furniture" className="text-accent hover:underline underline-offset-4">atelier@sawda.furniture</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="text-[10px] uppercase tracking-widest text-ink-secondary/50">© 2026 Sawda Furniture. All Rights Reserved.</span>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] uppercase tracking-widest text-ink-secondary/50 hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="text-[10px] uppercase tracking-widest text-ink-secondary/50 hover:text-accent transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
