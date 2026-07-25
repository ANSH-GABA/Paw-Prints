// HeroSection.jsx — Split layout hero
import { Link } from 'react-router-dom';
import { ArrowRight, Star, MapPin, Stethoscope } from 'lucide-react';
import { motion } from 'framer-motion';

const fadeLeft = {
  hidden:  { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};
const fadeRight = {
  hidden:  { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut', delay: 0.15 } },
};
const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center bg-surface pt-20 overflow-hidden"
      aria-label="Hero section"
    >
      {/* Subtle background blobs */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-kindred py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* ── Left: Text Content ── */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          animate="visible"
          className="max-w-xl"
        >
          {/* Trust Badge */}
          <motion.div variants={fadeUp} className="mb-6">
            <span className="chip-sage text-xs">
              🌿 Trusted by 12,000+ Pet Families
            </span>
          </motion.div>

          {/* H1 */}
          <h1 className="font-display font-bold text-5xl md:text-6xl text-on-surface mb-5 leading-tight">
            Expert care for every{' '}
            <span className="text-gradient-sage">paw, whisker</span>{' '}
            &amp; wing.
          </h1>

          {/* Body */}
          <p className="text-lg text-on-surface-variant mb-8 leading-relaxed">
            Connect with certified veterinarians, book appointments, discover
            pet‑friendly cataurants, hostels, and expert guides — all in one
            calm, trusted hub.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-10">
            <Link to="/clinics" id="hero-find-vet-cta" className="btn btn-primary text-base px-6 py-3.5 inline-flex items-center gap-2">
              Find a Vet <ArrowRight size={17} />
            </Link>
            <Link to="/feed" id="hero-explore-cta" className="btn btn-ghost text-base px-6 py-3.5">
              Explore Services
            </Link>
          </div>

          {/* Mini Stats Row */}
          <div className="flex flex-wrap gap-6 pt-6 border-t border-outline-variant/40">
            {[
              { icon: <Star size={15} className="text-tertiary" />,       text: '4.9 Rating' },
              { icon: <Stethoscope size={15} className="text-primary" />, text: '200+ Clinics' },
              { icon: <MapPin size={15} className="text-secondary" />,    text: 'Cataurants Nearby' },
            ].map(stat => (
              <div key={stat.text} className="flex items-center gap-1.5 text-sm text-on-surface-variant font-medium">
                {stat.icon}
                {stat.text}
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Right: Photo Card ── */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          animate="visible"
          className="relative"
        >
          <div className="relative w-full aspect-[4/5] max-w-md mx-auto rounded-2xl overflow-hidden shadow-lift bg-surface-container">
            {/*
              Replace with real image:
              <img
                src="/src/assests/vet-hero.jpg"
                alt="Friendly veterinarian holding a white persian cat"
                className="w-full h-full object-cover"
              />
            */}
            <div className="w-full h-full flex items-center justify-center text-8xl" style={{ background: '#bdeddd33' }}>
              🐾
            </div>

            {/* Floating card */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-6 left-6 card-base px-4 py-3 flex items-center gap-3"
            >
              <div className="w-10 h-10 avatar text-sm flex-shrink-0">DR</div>
              <div>
                <p className="text-sm font-semibold text-on-surface">Dr. Jain PetCentre</p>
                <p className="text-xs text-primary flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-primary inline-block animate-pulse" />
                  Available Now
                </p>
              </div>
            </motion.div>

            {/* Verified badge */}
            <div className="absolute top-5 right-5 chip-sage shadow-natural">
              🐾 Verified Vet
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default HeroSection;
