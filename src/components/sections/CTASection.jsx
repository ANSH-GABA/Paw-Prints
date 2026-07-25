import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function CTASection() {
  return (
    <section className="section-padding" style={{ backgroundColor: 'rgba(189, 237, 221, 0.25)' }} aria-labelledby="cta-heading">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="container-kindred text-center max-w-2xl mx-auto"
      >
        <h2 id="cta-heading" className="font-display font-bold text-4xl md:text-5xl text-on-surface mb-4 leading-tight">
          Ready to join the ultimate society for pet parents?
        </h2>
        <p className="text-lg text-on-surface-variant mb-10 max-w-xl mx-auto">
          Connect with experts, discover premium services, and share the joy of pet parenthood today.
        </p>
        <Link
          to="/clinics"
          id="cta-create-account"
          className="btn btn-secondary text-base px-10 py-4 inline-flex items-center gap-2 rounded-xl"
        >
          Create your free account <ArrowRight size={18} />
        </Link>
      </motion.div>
    </section>
  );
}

export default CTASection;
