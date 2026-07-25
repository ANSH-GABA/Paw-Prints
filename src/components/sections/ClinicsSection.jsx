import React, { useState } from 'react';
import { MapPin, Star, Phone, Clock } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
const clinics = {
  all: [
    { id: 1, name: 'Green Paws Veterinary', rating: 4.9, location: 'Midtown', services: ['General Care', 'Surgery', 'Dental'], available: true, phone: '+91 98765 43210' },
    { id: 2, name: 'Happy Tails Clinic', rating: 4.8, location: 'Suburbs', services: ['Wellness', 'Vaccinations'], available: true, phone: '+91 98765 12345' },
    { id: 3, name: 'Purrfect Health Hub', rating: 4.7, location: 'Downtown', services: ['Diagnostics', 'Orthopaedics'], available: false, phone: '+91 87654 09876' },
  ],
  emergency: [
    { id: 4, name: '24/7 Emergency Vets', rating: 4.5, location: 'City Centre', services: ['Emergency', 'ICU', 'Surgery'], available: true, phone: '+91 1800 VET 911', emergency: true },
    { id: 5, name: 'Night Watch Animal ER', rating: 4.7, location: 'Northside', services: ['Emergency', 'Critical Care'], available: true, phone: '+91 98760 00000', emergency: true },
  ],
}
function ClinicCard({ clinic, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="card-base p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center"
    >
      {/* Icon */}
      <div className="w-12 h-12 rounded-xl bg-primary-fixed/30 flex items-center justify-center text-2xl flex-shrink-0">
      </div>
      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <h3 className="font-display font-semibold text-base text-on-surface">{clinic.name}</h3>
          {clinic.emergency && (
            <span className="text-xs font-semibold bg-error-container text-on-error-container px-2 py-0.5 rounded-full">
              Emergency
            </span>
          )}
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${clinic.available ? 'bg-primary-fixed/40 text-on-primary-fixed' : 'bg-surface-high text-outline'}`}>
            {clinic.available ? '● Open Now' : '○ Closed'}
          </span>
        </div>
        <div className="flex items-center gap-1 text-xs text-on-surface-variant mb-2">
          <MapPin size={11} /> {clinic.location}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {clinic.services.map(s => (
            <span key={s} className="chip-sage text-xs">{s}</span>
          ))}
        </div>
      </div>
      {/* Rating + Actions */}
      <div className="flex flex-row sm:flex-col items-center sm:items-end gap-3 flex-shrink-0">
        <div className="flex items-center gap-1 text-sm font-bold text-tertiary">
          <Star size={13} fill="currentColor" /> {clinic.rating}
        </div>
        <a
          href={`tel:${clinic.phone}`}
          className="btn btn-secondary text-xs px-4 py-2 flex items-center gap-1.5"
          id={`call-clinic-${clinic.id}`}
        >
          <Phone size={13} /> Book
        </a>
      </div>
    </motion.div>
  )
}
export function ClinicsSection() {
  const [activeTab, setActiveTab] = useState('all')
  return (
    <section className="section-padding bg-surface-low" aria-labelledby="clinics-heading">
      <div className="container-kindred">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
          <div>
            <h2 id="clinics-heading" className="font-display font-bold text-headline-lg text-on-surface mb-2">
              Top-rated vet clinics
            </h2>
            <p className="text-body-md text-on-surface-variant">
              Trusted healthcare professionals just a paw-step away.
            </p>
          </div>
          {/* Tab switcher */}
          <div className="flex bg-surface-container p-1 rounded-lg gap-1" role="tablist" aria-label="Clinic filters">
            {['all', 'emergency'].map(tab => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-md text-sm font-medium transition-all duration-200
                  ${activeTab === tab
                    ? 'bg-white text-primary shadow-natural font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-high'
                  }`}
                id={`tab-${tab}`}
              >
                {tab === 'all' ? 'All Clinics' : 'Emergency'}
              </button>
            ))}
          </div>
        </div>
        {/* Clinic Cards */}
        <div className="flex flex-col gap-4">
          <AnimatePresence mode="popLayout">
            {clinics[activeTab].map((clinic, i) => (
              <ClinicCard key={clinic.id} clinic={clinic} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}