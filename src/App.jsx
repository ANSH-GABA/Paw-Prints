import { useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Navbar }         from './components/sections/Navbar';
import { HeroSection }    from './components/sections/HeroSection';
import { StatsBar }       from './components/sections/StatsBar';
import { CommunityFeed }  from './components/sections/SocialFeed';    // file is SocialFeed.jsx
import { BlogSection }    from './components/sections/BlogSection';
import { CataurantSection } from './components/sections/CataurantSection';
import { ClinicsSection } from './components/sections/ClinicsSection';
import { CTASection }     from './components/sections/CTASection';
import { Footer }         from './components/sections/Footer';

function App() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans bg-surface text-on-surface">
        <Navbar />

        <main className="flex-grow">
          <HeroSection />
          <StatsBar />
          <ClinicsSection />
          <CataurantSection />
          <CommunityFeed />
          <BlogSection />
          <CTASection />
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
