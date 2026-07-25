// HomePage.jsx — Assembles all landing page sections
import HeroSection from '../components/sections/HeroSection'
import StatsBar from '../components/sections/StatsBar'
import CommunityFeed from '../components/sections/CommunityFeed'
import BlogSection from '../components/sections/BlogSection'
import CataurantSection from '../components/sections/CataurantSection'
import ClinicsSection from '../components/sections/ClinicsSection'
import CTASection from '../components/sections/CTASection'
export default function HomePage() {
    return (
        <>
            <HeroSection />
            <StatsBar />
            <CommunityFeed />
            <BlogSection />
            <CataurantSection />
            <ClinicsSection />
            <CTASection />
        </>
    )
}