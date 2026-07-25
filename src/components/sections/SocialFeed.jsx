// CommunityFeed (SocialFeed.jsx) — 3-card community posts section
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Share2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const posts = [
  {
    id: 1, initials: 'SM', name: 'Sarah & Mittens', time: '2h ago',
    text: 'Just tried the new salmon recipe from The Whisker Café! Mittens is in love 🐱 Highly recommend for picky eaters.',
    likes: 124, comments: 18,
  },
  {
    id: 2, initials: 'DE', name: 'Dr. Evans (Vet)', time: '5h ago',
    text: 'Friendly reminder: hydration is key! Consider investing in a cat water fountain to encourage your feline friends to drink more. 💧',
    likes: 892, comments: 45,
  },
  {
    id: 3, initials: 'LD', name: "Luna's Dad", time: '1d ago',
    text: "First time at the Purrfect Paws Hostel. The daily video updates are saving my life while I'm on this business trip. 😊",
    likes: 342, comments: 12,
  },
];

function FeedCard({ post, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-base p-5 flex flex-col gap-4"
    >
      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="avatar w-10 h-10 text-sm flex-shrink-0">{post.initials}</div>
        <div>
          <p className="text-sm font-semibold text-on-surface">{post.name}</p>
          <p className="text-xs text-outline">{post.time}</p>
        </div>
      </div>

      {/* Content */}
      <p className="text-base text-on-surface-variant leading-relaxed flex-1">{post.text}</p>

      {/* Actions */}
      <div className="flex items-center gap-5 pt-3 border-t border-surface-highest">
        <button className="flex items-center gap-1.5 text-xs text-on-surface-variant hover:text-secondary transition-colors" aria-label={`${post.likes} likes`}>
          <Heart size={14} /> <span>{post.likes}</span>
        </button>
        <button className="flex items-center gap-1.5 text-xs text-on-surface-variant hover:text-primary transition-colors" aria-label={`${post.comments} comments`}>
          <MessageCircle size={14} /> <span>{post.comments}</span>
        </button>
        <button className="flex items-center gap-1.5 text-xs text-on-surface-variant hover:text-on-surface transition-colors ml-auto" aria-label="Share post">
          <Share2 size={14} /> Share
        </button>
      </div>
    </motion.article>
  );
}

// Named export to match App.jsx import { CommunityFeed }
export function CommunityFeed() {
  return (
    <section className="section-padding bg-surface" aria-labelledby="feed-heading">
      <div className="container-kindred">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-10">
          <div>
            <h2 id="feed-heading" className="font-display font-bold text-3xl text-on-surface mb-2">
              From the community feed
            </h2>
            <p className="text-base text-on-surface-variant">
              Real stories, daily moments, and tips from parents who care.
            </p>
          </div>
          <Link
            to="/feed"
            className="btn btn-outline-primary text-sm px-4 py-2 flex-shrink-0 hidden sm:flex items-center gap-1.5"
          >
            View All Posts <ArrowRight size={15} />
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <FeedCard key={post.id} post={post} index={i} />
          ))}
        </div>

        {/* Mobile View All */}
        <div className="mt-8 text-center sm:hidden">
          <Link to="/feed" className="btn btn-outline-primary text-sm px-6 py-2.5 inline-flex items-center gap-1.5">
            View All Posts <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CommunityFeed;