import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
const articles = [
  { id: 1, category: 'Nutrition ', title: 'The complete guide to indoor cat nutrition', excerpt: 'Discover the perfect balance of proteins and hydration for cats that lounge all day.', author: 'Dr. Emily Chen', initials: 'EC', readTime: '5 min read' },
  { id: 2, category: 'Health ', title: 'Recognising early signs of dental issues', excerpt: "Don't wait until they stop eating. Learn the subtle signs of feline dental discomfort.", author: 'Dr. Marcus Thorne', initials: 'MT', readTime: '8 min read' },
  { id: 3, category: 'Behaviour ', title: 'Why does my cat stare at the wall?', excerpt: 'Unpacking the mysteries of feline vision and their quirky attention spans.', author: 'Sarah Jenkins', initials: 'SJ', readTime: '4 min read' },
  { id: 4, category: 'Grooming ', title: 'Stress-free nail trimming techniques', excerpt: 'Turn a dreaded chore into a bonding experience with these vet-approved tips.', author: 'Groomer Alex', initials: 'GA', readTime: '6 min read' },
]
export function BlogSection() {
  return (
    <section className="section-padding bg-surface-low" aria-labelledby="blog-heading">
      <div className="container-kindred">
        {/* Eyebrow + Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="section-eyebrow mb-3">Education</p>
          <h2 id="blog-heading" className="font-display font-bold text-headline-lg text-on-surface mb-3">
            Expert guides for cat parents
          </h2>
          <p className="text-body-md text-on-surface-variant">
            Vetted knowledge from top veterinarians and feline behaviourists to help your companion thrive.
          </p>
        </div>
        {/* Article Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {articles.map((article, i) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-base overflow-hidden flex flex-col group cursor-pointer"
            >
              {/* Image placeholder */}
              <div className="h-36 bg-surface-container flex items-center justify-center text-4xl
                              group-hover:bg-primary-fixed/30 transition-colors duration-300">
                {article.category.split(' ')[1]}
              </div>

              <div className="p-5 flex flex-col flex-1">
                {/* Category chip */}
                <span className="chip-mustard text-xs mb-3 self-start">
                  {article.category}
                </span>
                {/* Title */}
                <h3 className="font-display font-semibold text-base text-on-surface mb-2 leading-snug group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                {/* Excerpt */}
                <p className="text-sm text-on-surface-variant leading-relaxed mb-4 flex-1">
                  {article.excerpt}
                </p>
                {/* Author + Read time */}
                <div className="flex items-center justify-between pt-3 border-t border-surface-highest">
                  <div className="flex items-center gap-2">
                    <div className="avatar w-6 h-6 text-xs flex-shrink-0">{article.initials}</div>
                    <span className="text-xs text-on-surface-variant font-medium truncate max-w-[90px]">
                      {article.author}
                    </span>
                  </div>
                  <span className="text-xs text-outline flex-shrink-0">{article.readTime}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        {/* View All */}
        <div className="text-center mt-10">
          <Link to="/blogs" className="btn btn-outline-primary text-sm px-6 py-2.5">
            View All Guides →
          </Link>
        </div>
      </div>
    </section>
  )
}
