import { MapPin, Star, Map } from 'lucide-react'
import { motion } from 'framer-motion'
const restaurants = [
  {
    id: 1, name: 'The Whisker Café', rating: 4.9, location: 'Downtown',
    tags: ['Bistro & Café', 'Cat Café', 'Vet-Approved Menu'],
  },
  {
    id: 2, name: 'Purrfect Bites', rating: 4.8, location: 'Westside',
    tags: ['Fine Dining', 'Outdoor Seating', 'Organic'],
  },
  {
    id: 3, name: 'Meow & Munch', rating: 4.7, location: 'East Village',
    tags: ['Brunch', 'Cat Play Area', 'Gourmet Treats'],
  },
]
export function CataurantSection() {
  return (
    <section className="section-padding bg-surface" aria-labelledby="cataurant-heading">
      <div className="container-kindred">
        {/* Header row */}
        <div className="flex items-start justify-between gap-4 mb-10">
          <div>
            <span className="chip-mustard text-xs mb-3 inline-flex">Unique Experience</span>
            <h2 id="cataurant-heading" className="font-display font-bold text-headline-lg text-on-surface mb-2">
              Cataurants near you
            </h2>
            <p className="text-body-md text-on-surface-variant max-w-lg">
              Dine where cats are welcome. Discover pet-friendly restaurants, cat cafés,
              and pawsome eateries offering specialised vet-approved menus.
            </p>
          </div>
          <button
            id="map-view-btn"
            className="btn btn-ghost text-sm px-4 py-2 flex-shrink-0 hidden sm:flex items-center gap-2"
          >
            <Map size={16} /> Map View
          </button>
        </div>
        {/* Restaurant cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {restaurants.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-base p-5 flex flex-col gap-4"
            >
              {/* Name + rating */}
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display font-semibold text-base text-on-surface">{r.name}</h3>
                <div className="flex items-center gap-1 flex-shrink-0 bg-tertiary-fixed/40 text-on-tertiary-fixed px-2 py-0.5 rounded-full text-xs font-bold">
                  <Star size={11} fill="currentColor" />
                  {r.rating}
                </div>
              </div>{/* Location */}
              <div className="flex items-center gap-1 text-sm text-on-surface-variant">
                <MapPin size={13} className="text-outline" />
                {r.location}
              </div>
              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {r.tags.map(tag => (
                  <span key={tag} className="chip-outline text-xs">{tag}</span>
                ))}
              </div>
              {/* Actions */}
              <div className="flex gap-2 mt-1">
                <button className="btn btn-ghost text-xs px-3 py-2 flex-1" id={`directions-${r.id}`}>
                  Get Directions
                </button>
                <button className="btn btn-secondary text-xs px-3 py-2 flex-1" id={`reserve-${r.id}`}>
                  Reserve Table
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}